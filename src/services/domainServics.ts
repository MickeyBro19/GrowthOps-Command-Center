import type {Domain} from "../features/domains/domainTypes";

const HEALTH: Domain["health"][] = ["good", "warning", "bad"];
const SEQUENCERS: Domain["sequencer"][] = ["instantly", "smartlead"];

function randomBetween(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateDomains(count = 250): Domain[] {
    return Array.from({ length: count }).map((_, i) => {
        const replyRate = Number((Math.random() * 10).toFixed(2));
        const bounceRate = Number((Math.random() * 3).toFixed(2));

        return {
            id: `domain-${i}`,
            name: `domain${i}.com`,
            inboxCount: randomBetween(5, 80),
            emailsSent: randomBetween(1000, 50000),
            replyRate,
            bounceRate,
            health:
                replyRate > 6
                    ? "good"
                    : replyRate > 3
                        ? "warning"
                        : "bad",
            sequencer: SEQUENCERS[i % 2],
            lastUpdated: new Date(
                Date.now() - randomBetween(1, 120) * 1000 * 60
            ).toISOString(),
        };
    });
}
