import type { ProductTrack } from "./products";

export interface BuildCategory {
    track: ProductTrack;
    name: string;
    tagline: string;
    description: string;
    selectedWork: string;
    cta: { label: string; href: string };
}

/** The four categories we build across — the "What We Build" section. */
export const buildCategories: BuildCategory[] = [
    {
        track: "consumer",
        name: "Consumer Products",
        tagline: "Digital experiences people return to.",
        description:
            "Games and interactive products, plus useful everyday applications. We build around a clear user experience, engaging interactions, and a reason to come back.",
        selectedWork: "Terreno · Blokaz · Nukko · LootGrid / Hide Hunt",
        cta: { label: "Explore consumer products", href: "#products" },
    },
    {
        track: "financial",
        name: "Financial Software & Infrastructure",
        tagline: "Tools that help applications move value.",
        description:
            "Payment flows, wallet experiences, integrations and infrastructure that make payments, digital assets and financial workflows more useful, accessible and programmable.",
        selectedWork: "Remesso · ASAPCelo",
        cta: { label: "Explore financial software", href: "#products" },
    },
    {
        track: "business",
        name: "Business Software & Integrations",
        tagline: "Software that removes friction from real work.",
        description:
            "Internal tools, workflow applications and customer-facing systems that help organisations connect what they already run and get important work done with less friction.",
        selectedWork: "PAYE · selected integration projects",
        cta: { label: "Discuss a project", href: "#contact" },
    },
    {
        track: "ai",
        name: "AI & Automation",
        tagline: "Practical AI, where it earns its place.",
        description:
            "We use AI throughout our own development process and build AI-powered features when they solve a real problem — not because the technology is available.",
        selectedWork: "The Rig · AI-enabled product features",
        cta: { label: "See how we work", href: "#how-we-work" },
    },
];

export interface Service {
    name: string;
    description: string;
}

/** The "What We Do" section — the commercial offer. */
export const services: Service[] = [
    {
        name: "Product Development",
        description:
            "Turning an opportunity into a working software product — discovery, product definition, design, engineering, launch and iteration.",
    },
    {
        name: "Commercial Software",
        description:
            "Focused software for teams with a clear business need: internal tools, workflow applications, dashboards and customer-facing experiences.",
    },
    {
        name: "Integrations & Infrastructure",
        description:
            "Connecting products, payment systems, APIs, wallets and business workflows so separate systems work together reliably.",
    },
    {
        name: "AI-Enabled Workflows",
        description:
            "Finding where AI makes a measurable difference, then building it into a product or process where it provides practical value.",
    },
    {
        name: "Product Partnerships",
        description:
            "Working alongside teams that need a technical partner to design, build, launch or improve a product.",
    },
];

export interface ProcessStep {
    title: string;
    description: string;
}

/** The "How We Work" section — five steps. */
export const processSteps: ProcessStep[] = [
    {
        title: "Find a real problem",
        description: "Understand who has it, how they solve it today, and why a better solution matters.",
    },
    {
        title: "Build the smallest useful product",
        description: "Focus on the core job rather than an oversized feature list.",
    },
    {
        title: "Ship into reality",
        description: "Put the product in front of users or customers as early as is responsible.",
    },
    {
        title: "Measure what matters",
        description: "Repeat usage, customer value, revenue, reliability, and the cost of delivering the product.",
    },
    {
        title: "Invest based on evidence",
        description:
            "Improve what shows promise, change direction when the evidence calls for it, and stop work that no longer earns its place.",
    },
];

export interface ValueStream {
    name: string;
    tagline: string;
    body: string[];
    cta: { label: string; href: string };
}

/** The "Two Ways We Build Value" section. */
export const valueStreams: ValueStream[] = [
    {
        name: "Commercial Software & Integration Work",
        tagline: "Revenue, relationships, and capability we reuse.",
        body: [
            "We work with clients and partners on clearly scoped software projects, integrations and technical problem-solving.",
            "This work generates revenue, builds relationships, and strengthens capabilities we carry into our own products.",
            "We prioritise engagements with clear outcomes, fair economics, and a useful fit with our long-term technical direction.",
        ],
        cta: { label: "Work with Cracked", href: "#contact" },
    },
    {
        name: "Owned Products & Intellectual Property",
        tagline: "Products that can support their own operations.",
        body: [
            "We build and operate products we own.",
            "Depending on the product, these earn through subscriptions, usage fees, licensing, transaction fees, publishing arrangements or revenue share — whatever fits the product and its users.",
            "The goal is a portfolio where successful products fund their own operations and create the capacity to explore what comes next.",
        ],
        cta: { label: "Explore our products", href: "#products" },
    },
];
