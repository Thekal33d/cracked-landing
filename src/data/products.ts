export type ProductStage = "LIVE" | "IN PRODUCTION" | "SHELVED";

export interface Product {
    name: string;
    stage: ProductStage;
    /** Badge copy — the honest, specific state of the build. */
    status: string;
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
        name: "Terreno",
        stage: "LIVE",
        status: "LIVE",
        chain: "Base Mainnet",
        category: "Game",
        url: "https://terreno.world",
        tagline: "A competitive land grab played on a map of the real world.",
        description:
            "5,622 plots on one shared world map. Every plot is owned by someone, priced by the market, and always for sale — including yours. Prices double on every sale and idle land decays, so the map never settles. Seven more continent maps are built and open on a schedule.",
        metrics: "Live since August 2026 · USDC · Nimiq Pay mini app",
    },
    {
        name: "Blokaz",
        stage: "LIVE",
        status: "LIVE",
        chain: "Celo Mainnet",
        category: "Game",
        url: "https://blokaz.xyz",
        tagline: "Provably fair on-chain block puzzle with USDC prize pools.",
        description:
            "Every session is committed on-chain before play begins, so no server can change the outcome. Distributed through MiniPay.",
        metrics: "17,002 players · 70,864 transactions",
    },
    {
        name: "Nukko",
        stage: "LIVE",
        status: "LIVE",
        chain: "Celo Mainnet",
        category: "Game",
        url: "https://nukko.xyz",
        tagline: "Arcade scoring with on-chain leaderboards.",
        description:
            "Our second MiniPay title, built to test whether the distribution engine behind Blokaz would repeat. It did.",
        metrics: "7,413 players · 30,248 transactions · 13,960 games played",
    },
    {
        name: "LootGrid",
        stage: "IN PRODUCTION",
        status: "PROTOTYPE",
        chain: null,
        category: "Game",
        url: null,
        tagline: "A 3D search-and-deduce game you play in your browser.",
        description:
            "You walk around a location — a house, a school, a market — and search it. Open drawers, read notes, move objects. Every task you solve yields a clue, and clues collect in your notebook until you can work out where today's hidden item is. A new item, new clues, every day.",
        metrics: "Prototype in progress",
    },
    {
        name: "Neon Sentinel",
        stage: "IN PRODUCTION",
        status: "PAUSED",
        chain: null,
        category: "Game",
        url: null,
        tagline: "Second 3D title. Paused.",
        description: "Designed and scoped. Resuming when production capacity allows.",
        metrics: null,
    },
    {
        name: "Terreno maps 2–8",
        stage: "IN PRODUCTION",
        status: "BUILT",
        chain: "Base Mainnet",
        category: "Game",
        url: null,
        tagline: "Seven continent maps, gated behind a runtime switch.",
        description:
            "Each opens as its own land rush with a clean leaderboard.",
        metrics: null,
    },
    {
        name: "Tweetle",
        stage: "SHELVED",
        status: "SHELVED",
        chain: null,
        category: "On-chain prediction mini-game",
        url: null,
        tagline: "Exceptional engagement, no distribution.",
        description:
            "16,595 contract interactions and 2,811 games created from a small user base — roughly 98 transactions per player. The lesson behind every launch since.",
        metrics: null,
    },
    {
        name: "Uzoza",
        stage: "SHELVED",
        status: "SHELVED",
        chain: "Base Mainnet",
        category: "AI consumer app",
        url: "https://uzoza.xyz",
        tagline: "AI facial analysis with on-chain score minting.",
        description: "Shipped and working; outside our focus on games.",
        metrics: null,
    },
    {
        name: "Otterpay",
        stage: "SHELVED",
        status: "SHELVED",
        chain: "Starknet Mainnet",
        category: "DeFi / Fintech",
        url: "https://otterpay.xyz",
        tagline: "Yield-bearing payments app.",
        description:
            "Idle balances auto-earn through Vesu, fully gasless, social login. Live, and non-core.",
        metrics: null,
    },
    {
        name: "BitDrum",
        stage: "SHELVED",
        status: "SHELVED",
        chain: "Somnia testnet",
        category: "DeFi",
        url: "https://bitdrum.xyz",
        tagline: "Vault-backed BTC prediction markets with one-minute resolution.",
        description:
            "A protocol-owned vault is the counterparty for every trade. Technically proven, parked.",
        metrics: null,
    },
    {
        name: "Noah Protocol",
        stage: "SHELVED",
        status: "SHELVED",
        chain: "Starknet + Avalanche testnet",
        category: "Infrastructure",
        url: "https://noahprotocol.xyz",
        tagline: "ZK identity: verify once, use everywhere, no PII stored.",
        description:
            "7th place, Starknet Re{define} Privacy Track 2025. Top 100, Avalanche Build Game for Founders.",
        metrics: null,
    },
];
