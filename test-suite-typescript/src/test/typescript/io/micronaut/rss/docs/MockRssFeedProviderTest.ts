import { Property } from "java:io.micronaut.context.annotation";
import { HttpRequest, HttpStatus, MediaType } from "java:io.micronaut.http";
import { HttpClient } from "java:io.micronaut.http.client";
import { Client } from "java:io.micronaut.http.client.annotation";
import { HttpClientResponseException } from "java:io.micronaut.http.client.exceptions";
import { MicronautTest } from "java:io.micronaut.test.extensions.junit5.annotation";
import { Inject } from "java:jakarta.inject";
import { String as JavaString } from "java:java.lang";
import { Assertions, Test } from "java:org.junit.jupiter.api";

const EXPECTED_GUIDS = [
    "http://liftoff.msfc.nasa.gov/2003/06/03.html#item573",
    "http://liftoff.msfc.nasa.gov/2003/05/30.html#item572",
    "http://liftoff.msfc.nasa.gov/2003/05/27.html#item571",
    "http://liftoff.msfc.nasa.gov/2003/05/20.html#item570"
];

@Property({ name: "spec.name", value: "MockRssFeedProviderTest" })
@MicronautTest
export class MockRssFeedProviderTest {

    @Inject
    @Client("/")
    private client!: HttpClient;

    @Test
    async theFeedControllerRendersTheChannelOfTheProvider(): Promise<void> {
        const response = (await this.client.exchange(HttpRequest.GET("/feed"), JavaString))!;

        Assertions.assertEquals(HttpStatus.OK, response.status());
        Assertions.assertEquals(MediaType.APPLICATION_XML, response.getContentType().get().toString());
        this.assertChannel(response.body()!);
    }

    @Test
    async theFeedControllerRendersTheChannelById(): Promise<void> {
        this.assertChannel((await this.client.retrieve("/feed/1"))!);
    }

    @Test
    async anUnknownIdIsNotFound(): Promise<void> {
        try {
            await this.client.retrieve("/feed/4");
        } catch (e) {
            Assertions.assertTrue(e instanceof HttpClientResponseException);
            Assertions.assertEquals(HttpStatus.NOT_FOUND, (e as HttpClientResponseException).getStatus());
            return;
        }
        Assertions.fail("The feed should not have been found");
    }

    private assertChannel(rss: string): void {
        Assertions.assertTrue(rss.includes("<title>Liftoff News</title>"), rss);
        for (const guid of EXPECTED_GUIDS) {
            Assertions.assertTrue(rss.includes(`<guid>${guid}</guid>`), guid);
        }
    }
}
