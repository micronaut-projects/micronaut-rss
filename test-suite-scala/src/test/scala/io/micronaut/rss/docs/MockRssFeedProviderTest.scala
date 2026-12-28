package io.micronaut.rss.docs

import io.micronaut.context.annotation.Property
import io.micronaut.http.client.HttpClient
import io.micronaut.http.client.annotation.Client
import io.micronaut.http.client.exceptions.HttpClientResponseException
import io.micronaut.http.{HttpRequest, HttpStatus, MediaType}
import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.{assertEquals, assertThrows, assertTrue}
import org.junit.jupiter.api.Test

@Property(name = "spec.name", value = "MockRssFeedProviderTest")
@MicronautTest
class MockRssFeedProviderTest(@Client("/") client: HttpClient):

  private val expectedGuids = Seq(
    "http://liftoff.msfc.nasa.gov/2003/06/03.html#item573",
    "http://liftoff.msfc.nasa.gov/2003/05/30.html#item572",
    "http://liftoff.msfc.nasa.gov/2003/05/27.html#item571",
    "http://liftoff.msfc.nasa.gov/2003/05/20.html#item570"
  )

  @Test
  def theFeedControllerRendersTheChannelOfTheProvider(): Unit =
    val response = client.toBlocking.exchange(HttpRequest.GET[Any]("/feed"), classOf[String])

    assertEquals(HttpStatus.OK, response.status)
    assertEquals(MediaType.APPLICATION_XML, response.getContentType.map(_.toString).orElse(null))
    assertRendersChannel(response.body)

  @Test
  def theFeedControllerRendersTheChannelById(): Unit =
    assertRendersChannel(client.toBlocking.retrieve(HttpRequest.GET[Any]("/feed/1")))

  @Test
  def anUnknownIdIsNotFound(): Unit =
    val e = assertThrows(
      classOf[HttpClientResponseException],
      () => client.toBlocking.retrieve(HttpRequest.GET[Any]("/feed/4"))
    )

    assertEquals(HttpStatus.NOT_FOUND, e.getStatus)

  private def assertRendersChannel(rss: String): Unit =
    assertTrue(rss.contains("<title>Liftoff News</title>"))
    for guid <- expectedGuids do assertTrue(rss.contains(s"<guid>$guid</guid>"), guid)
