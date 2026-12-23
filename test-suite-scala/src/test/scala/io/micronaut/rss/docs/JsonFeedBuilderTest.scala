package io.micronaut.rss.docs

// tag::imports[]
import io.micronaut.rss.jsonfeed.{JsonFeed, JsonFeedItem}
// end::imports[]
import io.micronaut.core.`type`.Argument
import io.micronaut.json.JsonMapper
import io.micronaut.test.extensions.junit5.annotation.MicronautTest
import org.junit.jupiter.api.Assertions.{assertEquals, assertFalse}
import org.junit.jupiter.api.Test

import java.util

@MicronautTest(startApplication = false)
class JsonFeedBuilderTest(jsonMapper: JsonMapper):

  @Test
  def theBuilderBuildsAJsonFeed(): Unit =
    // tag::builder[]
    val feed = JsonFeed.builder()
      .version("https://jsonfeed.org/version/1.1")
      .title("My Example Feed")
      .homePageUrl("https://example.org/")
      .feedUrl("https://example.org/feed.json")
      .item(JsonFeedItem.builder()
        .id("2")
        .contentText("This is a second item.")
        .url("https://example.org/second-item")
        .build())
      .item(JsonFeedItem.builder()
        .id("1")
        .contentHtml("<p>Hello, world!</p>")
        .url("https://example.org/initial-post")
        .build())
      .build()
    // end::builder[]

    assertEquals("https://jsonfeed.org/version/1.1", feed.getVersion)
    assertEquals("My Example Feed", feed.getTitle)
    assertEquals("https://example.org/", feed.getHomePageUrl)
    assertEquals("https://example.org/feed.json", feed.getFeedUrl)
    assertEquals(2, feed.getItems.size)
    val secondItem = feed.getItems.get(0)
    assertEquals("2", secondItem.getId)
    assertEquals("This is a second item.", secondItem.getContentText)
    assertEquals("https://example.org/second-item", secondItem.getUrl)
    val firstItem = feed.getItems.get(1)
    assertEquals("1", firstItem.getId)
    assertEquals("<p>Hello, world!</p>", firstItem.getContentHtml)
    assertEquals("https://example.org/initial-post", firstItem.getUrl)

    // the JSON Feed keys are serialized in snake case
    val json = jsonMapper.readValue(jsonMapper.writeValueAsString(feed), Argument.mapOf(classOf[String], classOf[Object]))
    assertEquals("https://jsonfeed.org/version/1.1", json.get("version"))
    assertEquals("My Example Feed", json.get("title"))
    assertEquals("https://example.org/", json.get("home_page_url"))
    assertEquals("https://example.org/feed.json", json.get("feed_url"))
    assertFalse(json.containsKey("homePageUrl"))
    assertEquals(
      util.List.of(
        util.Map.of("id", "2", "content_text", "This is a second item.", "url", "https://example.org/second-item"),
        util.Map.of("id", "1", "content_html", "<p>Hello, world!</p>", "url", "https://example.org/initial-post")
      ),
      json.get("items")
    )
