import { Property } from "java:io.micronaut.context.annotation";
import { HttpRequest, HttpStatus } from "java:io.micronaut.http";
import { HttpClient } from "java:io.micronaut.http.client";
import { Client } from "java:io.micronaut.http.client.annotation";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { String as JavaString } from "java:java.lang";
import { Assertions, Test } from "java:org.junit.jupiter.api";

@Property({ name: "spec.name", value: "ExampleJsonFeedProviderTest" })
@MicronautTest
export class ExampleJsonFeedProviderTest {

    @Inject
    @Client("/")
    private client!: HttpClient;

    @Test
    async theJsonFeedControllerServesTheFeedOfTheProvider(): Promise<void> {
        const response = (await this.client.exchange(HttpRequest.GET("/feeds/json"), JavaString))!;

        Assertions.assertEquals(HttpStatus.OK, response.status());
        Assertions.assertEquals("application/json+feed", response.header("Content-Type"));
        const feed = JSON.parse(response.body()!);
        Assertions.assertEquals("https://jsonfeed.org/version/1.1", feed.version);
        Assertions.assertEquals("My Example Feed", feed.title);
        Assertions.assertEquals("https://example.org/", feed.home_page_url);
        Assertions.assertEquals("https://example.org/feed.json", feed.feed_url);
        Assertions.assertEquals("Feed Author", feed.authors[0].name);
        Assertions.assertEquals("mailto:feed@example.org", feed.authors[0].url);
        Assertions.assertEquals(2, feed.items.length);
        Assertions.assertEquals("2", feed.items[0].id);
        Assertions.assertEquals("This is a second item.", feed.items[0].content_text);
        Assertions.assertEquals("https://example.org/second-item", feed.items[0].url);
        Assertions.assertEquals("Item Author", feed.items[0].authors[0].name);
        Assertions.assertEquals("1", feed.items[1].id);
        Assertions.assertEquals("<p>Hello, world!</p>", feed.items[1].content_html);
        Assertions.assertEquals("https://example.org/initial-post", feed.items[1].url);
        Assertions.assertFalse("content_text" in feed.items[1]);
    }
}
