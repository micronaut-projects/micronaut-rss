import { Property } from "java:io.micronaut.context.annotation";
import { HttpClient } from "java:io.micronaut.http.client";
import { Client } from "java:io.micronaut.http.client.annotation";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { Assertions, Test } from "java:org.junit.jupiter.api";

const EXPECTED = [
    "<title>Hiking Treks</title>",
    "<link>https://www.apple.com/itunes/podcasts/</link>",
    "<language>en-us</language>",
    "<itunes:author>The Sunset Explorers</itunes:author>",
    "<itunes:type>serial</itunes:type>",
    "<itunes:name>Sunset Explorers</itunes:name>",
    "<itunes:email>mountainscape@icloud.com</itunes:email>",
    '<itunes:category text="Outdoor"',
    "<itunes:episodeType>trailer</itunes:episodeType>",
    "<title>S02 EP04 Mt. Hood, Oregon</title>",
    "<itunes:duration>17:04</itunes:duration>",
    "<content:encoded>We check out this powerfully scenic hike"
];

@Property({ name: "spec.name", value: "ItunesPodcastFeedProviderTest" })
@MicronautTest
export class ItunesPodcastFeedProviderTest {

    @Inject
    @Client("/")
    private client!: HttpClient;

    @Test
    async theFeedControllerRendersThePodcastWithTheItunesTags(): Promise<void> {
        const rss = (await this.client.retrieve("/feed"))!;

        for (const element of EXPECTED) {
            Assertions.assertTrue(rss.includes(element), element);
        }
        Assertions.assertEquals(9, rss.match(/<item>/g)?.length);
    }
}
