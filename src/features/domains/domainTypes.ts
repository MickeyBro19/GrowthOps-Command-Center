export type DomainHealth = "good" | "warning" | "bad";

export interface Domain {
    id: string;
    name: string;
    inboxCount: number;
    emailsSent: number;
    replyRate: number;
    bounceRate: number;
    health: DomainHealth;
    sequencer: "instantly" | "smartlead";
    lastUpdated: string;
}
