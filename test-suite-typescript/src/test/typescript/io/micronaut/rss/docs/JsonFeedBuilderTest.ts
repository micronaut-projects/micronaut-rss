// tag::imports[]
import { JsonFeed, JsonFeedItem } from "java:io.micronaut.rss.jsonfeed";
// end::imports[]
import { JsonMapper } from "java:io.micronaut.json";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";

@MicronautTest({ startApplication: false })
export class JsonFeedBuilderTest {

    @Inject
    private jsonMapper!: JsonMapper;

    @Test
    theBuilderBuildsAJsonFeed(): void {
        // tag::builder[]
        const feed = JsonFeed.builder()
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
                .build();
        // end::builder[]

        Assertions.assertEquals("https://jsonfeed.org/version/1.1", feed.getVersion());
        Assertions.assertEquals("My Example Feed", feed.getTitle());
        Assertions.assertEquals("https://example.org/", feed.getHomePageUrl());
        Assertions.assertEquals("https://example.org/feed.json", feed.getFeedUrl());

        // the JSON Feed keys are serialized in snake case
        const json = JSON.parse(this.jsonMapper.writeValueAsString(feed));
        Assertions.assertEquals("https://jsonfeed.org/version/1.1", json.version);
        Assertions.assertEquals("My Example Feed", json.title);
        Assertions.assertEquals("https://example.org/", json.home_page_url);
        Assertions.assertEquals("https://example.org/feed.json", json.feed_url);
        Assertions.assertFalse("homePageUrl" in json);
        Assertions.assertEquals(2, json.items.length);
        Assertions.assertEquals("2", json.items[0].id);
        Assertions.assertEquals("This is a second item.", json.items[0].content_text);
        Assertions.assertEquals("https://example.org/second-item", json.items[0].url);
        Assertions.assertEquals("1", json.items[1].id);
        Assertions.assertEquals("<p>Hello, world!</p>", json.items[1].content_html);
        Assertions.assertEquals("https://example.org/initial-post", json.items[1].url);
    }
}
