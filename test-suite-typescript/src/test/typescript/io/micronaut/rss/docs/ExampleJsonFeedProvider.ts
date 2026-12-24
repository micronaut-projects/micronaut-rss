import { Requires } from "java:io.micronaut.context.annotation";
// tag::imports[]
import { JsonFeed, JsonFeedAuthor, JsonFeedItem } from "java:io.micronaut.rss.jsonfeed";
import { JsonFeedProvider } from "java:io.micronaut.rss.jsonfeed.http";
import { Singleton } from "java:jakarta.inject";
import type { int } from "micronaut";
// end::imports[]

@Requires({ property: "spec.name", value: "ExampleJsonFeedProviderTest" })
// tag::class[]
@Singleton
export class ExampleJsonFeedProvider implements JsonFeedProvider.Required {

    async feed(maxNumberOfItems: int | null, pageNumber: int | null): Promise<JsonFeed> {
        return JsonFeed.builder()
            .version("https://jsonfeed.org/version/1.1")
            .title("My Example Feed")
            .homePageUrl("https://example.org/")
            .feedUrl("https://example.org/feed.json")
            .author(JsonFeedAuthor.builder()
                    .name("Feed Author")
                    .url("mailto:feed@example.org")
                    .build())
            .item(JsonFeedItem.builder()
                    .id("2")
                    .contentText("This is a second item.")
                    .author(JsonFeedAuthor.builder()
                            .name("Item Author")
                            .build())
                    .url("https://example.org/second-item")
                    .build())
            .item(JsonFeedItem.builder()
                    .id("1")
                    .contentHtml("<p>Hello, world!</p>")
                    .url("https://example.org/initial-post")
                    .build())
            .build();
    }
}
// end::class[]
