package io.micronaut.rss.docs

import io.micronaut.context.annotation.Property
import io.micronaut.core.`type`.Argument
import io.micronaut.http.client.HttpClient
import io.micronaut.http.client.annotation.Client
import io.micronaut.http.{HttpRequest, HttpStatus}
import io.micronaut.json.JsonMapper
import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

import java.util

@Property(name = "spec.name", value = "ExampleJsonFeedProviderTest")
@MicronautTest
class ExampleJsonFeedProviderTest(@Client("/") client: HttpClient, jsonMapper: JsonMapper):

  @Test
  def theJsonFeedControllerServesTheFeedOfTheProvider(): Unit =
    val response = client.toBlocking.exchange(HttpRequest.GET[Any]("/feeds/json"), classOf[String])

    assertEquals(HttpStatus.OK, response.status)
    assertEquals("application/json+feed", response.header("Content-Type"))
    val feed = jsonMapper.readValue(response.body, Argument.mapOf(classOf[String], classOf[Object]))
    assertEquals("https://jsonfeed.org/version/1.1", feed.get("version"))
    assertEquals("My Example Feed", feed.get("title"))
    assertEquals("https://example.org/", feed.get("home_page_url"))
    assertEquals("https://example.org/feed.json", feed.get("feed_url"))
    assertEquals(
      util.List.of(util.Map.of("name", "Feed Author", "url", "mailto:feed@example.org")),
      feed.get("authors")
    )
    assertEquals(
      util.List.of(
        util.Map.of(
          "id", "2",
          "content_text", "This is a second item.",
          "url", "https://example.org/second-item",
          "authors", util.List.of(util.Map.of("name", "Item Author"))
        ),
        util.Map.of("id", "1", "content_html", "<p>Hello, world!</p>", "url", "https://example.org/initial-post")
      ),
      feed.get("items")
    )
