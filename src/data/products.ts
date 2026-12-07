export type ProductStage = "LIVE" | "IN DEVELOPMENT" | "PAUSED" | "ARCHIVED";

/** The four categories the studio builds across. */
export type ProductTrack = "consumer" | "financial" | "business" | "ai";

export interface Product {
    name: string;
    stage: ProductStage;
    /** Badge copy — the honest, specific state of the build. */
    status: string;
    /** Secondary projects are available in the collapsed portfolio list. */
    prominence?: "secondary";
    track: ProductTrack;
    chain: string | null;
    category: string | null;
    url: string | null;
    /** One-line italic positioning statement. */
    tagline: string;
    description: string;
    /** Verifiable figures or shipping details, rendered in mono. */
    metrics: string | null;
}

export const products: Product[] = [
    {
        name: "Event Payments",
        stage: "IN DEVELOPMENT",
        status: "IN PILOT",
        track: "financial",
        chain: null,
        category: "Financial Software · Event Payments",
        url: "/event-payments",
        tagline: "Cashless payments for events in Nigeria: tap cards for attendees, phone payments for vendors.",
        description:
            "Attendees pay naira into a wallet by bank transfer and load it onto a reusable NFC card. Vendors take payment on an Android phone, even offline, and every payment is signed by the card. After the event we pay each vendor to their bank account, minus commission, and return leftover card balances to attendees' wallets.",
        metrics: "In pilot with selected events · Naira · Offline card payments",
    },
    {
        name: "Terreno",
        stage: "LIVE",
        status: "LIVE",
        prominence: "secondary",
        track: "consumer",
        chain: "Base Mainnet",
        category: "Consumer · Games",
        url: "https://terreno.world",
        tagline: "A competitive, map-based land grab played on a model of the real world.",
        description:
            "5,622 plots on one shared world map. Every plot is owned by someone, priced by the market, and always for sale — including yours. Prices double on every sale and idle land decays, so the map never settles. Seven more continent maps are built and open on a schedule.",
        metrics: "Live since August 2026 · USDC · Nimiq Pay mini app",
    },
    {
        name: "Blokaz",
        stage: "LIVE",
        status: "LIVE",
        track: "consumer",
        chain: "Celo Mainnet",
        category: "Consumer · Games",
        url: "https://blokaz.xyz",
        tagline: "A competitive block puzzle built for fast, accessible play.",
        description:
            "Every session is committed on-chain before play begins, so no server can change the outcome. Distributed as a mini app inside MiniPay, which removes install and funding from the first run.",
        metrics: "17,002 players · 70,864 transactions",
    },
    {
        name: "Nukko",
        stage: "LIVE",
        status: "LIVE",
        track: "consumer",
        chain: "Celo Mainnet",
        category: "Consumer · Games",
        url: "https://nukko.xyz",
        tagline: "An arcade-style experience built around scores, competition and leaderboards.",
        description:
            "Our second MiniPay title, built to test whether the distribution approach behind Blokaz would repeat on a different game. It did.",
        metrics: "7,413 players · 30,248 transactions · 13,960 games played",
    },
    {
        name: "LootGrid / Hide Hunt",
        stage: "IN DEVELOPMENT",
        status: "IN DEVELOPMENT",
        track: "consumer",
        chain: null,
        category: "Consumer · Interactive Experiences",
        url: null,
        tagline: "A browser-first search-and-deduce experience set in a detailed Nigerian family home.",
        description:
            "You search a room the way you would search a real one — open drawers, read notes, move objects. Every task you solve yields a clue, and clues collect in your notebook until you can work out where the day's hidden item is. A new item, new clues, every day.",
        metrics: "Prototype in progress",
    },
    {
        name: "Remesso",
        stage: "LIVE",
        status: "LIVE",
        track: "financial",
        chain: null,
        category: "Financial Software · Payments",
        url: "https://remesso.xyz",
        tagline: "Send money home, on a schedule.",
        description:
            "Set up a recurring payment in your wallet and let it run weekly or monthly. Only the payments you authorise can move, and you can pause or cancel at any time.",
        metrics: "Weekly or monthly payments · MiniPay",
    },
    {
        name: "Bitdrum",
        stage: "LIVE",
        status: "LIVE",
        track: "financial",
        chain: "Bitcoin · Lightning",
        category: "Financial Software · AI Tools",
        url: "https://bitdrum.xyz",
        tagline: "Bitcoin payments for your AI assistant, with you in control.",
        description:
            "Connect a Bitcoin wallet to Claude over MCP to pay people through Lightning in sats or Bitcoin USD. Approve with your passkey, or set limits for automatic payments to trusted payees.",
        metrics: "MCP connector · Passkey approvals · Open source",
    },
    {
        name: "ASAPCelo",
        stage: "IN DEVELOPMENT",
        status: "IN TESTING",
        track: "financial",
        chain: null,
        category: "Financial Infrastructure · Developer Tools",
        url: null,
        tagline: "A payment SDK for simpler onboarding and seedless wallet experiences.",
        description:
            "The onboarding work behind our own products, pulled out into something other applications can use. Built to cut the distance between opening an app and making a first payment.",
        metrics: "In development · testing with internal flows",
    },
    {
        name: "Terreno maps 2–8",
        stage: "IN DEVELOPMENT",
        status: "BUILT",
        prominence: "secondary",
        track: "consumer",
        chain: "Base Mainnet",
        category: "Consumer · Games",
        url: null,
        tagline: "Seven continent maps, gated behind a runtime switch.",
        description: "Each opens as its own land rush with a clean leaderboard.",
        metrics: null,
    },
    {
        name: "Neon Sentinel",
        stage: "PAUSED",
        status: "PAUSED",
        track: "consumer",
        chain: null,
        category: "Consumer · Games",
        url: "/neon-sentinel",
        tagline: "Second 3D title. Designed and scoped, paused.",
        description: "Resuming when production capacity allows. We would rather say paused than call it active.",
        metrics: null,
    },
    {
        name: "Tweetle",
        stage: "ARCHIVED",
        status: "ARCHIVED",
        track: "consumer",
        chain: null,
        category: "Consumer · On-chain prediction game",
        url: null,
        tagline: "Exceptional engagement, no distribution.",
        description:
            "16,595 contract interactions and 2,811 games created from a small user base — roughly 98 interactions per account. The lesson behind every launch since: engagement without distribution does not compound.",
        metrics: null,
    },
    {
        name: "Uzoza",
        stage: "ARCHIVED",
        status: "ARCHIVED",
        track: "consumer",
        chain: "Base Mainnet",
        category: "Consumer · AI application",
        url: "https://uzoza.xyz",
        tagline: "AI facial analysis with on-chain score minting.",
        description: "Shipped and working. Not on the path we chose, so we stopped developing it.",
        metrics: null,
    },
    {
        name: "Otterpay",
        stage: "ARCHIVED",
        status: "ARCHIVED",
        track: "financial",
        chain: "Starknet Mainnet",
        category: "Financial Software",
        url: "https://otterpay.xyz",
        tagline: "Yield-bearing payments app.",
        description:
            "Idle balances auto-earn through Vesu, fully gasless, social login. Shipped and reachable, no longer under active development — the payment work continues in Remesso and ASAPCelo.",
        metrics: null,
    },
    {
        name: "Noah Protocol",
        stage: "ARCHIVED",
        status: "ARCHIVED",
        track: "business",
        chain: "Starknet + Avalanche testnet",
        category: "Infrastructure",
        url: "https://noahprotocol.xyz",
        tagline: "ZK identity: verify once, use everywhere, no PII stored.",
        description:
            "7th place, Starknet Re{define} Privacy Track 2025. Top 100, Avalanche Build Game for Founders.",
        metrics: null,
    },
];
