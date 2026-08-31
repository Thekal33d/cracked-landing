export interface TeamMember {
    name: string;
    title: string;
    bio: string;
    chains: string[];
    initials: string;
    link?: { label: string; href: string };
}

export const team: TeamMember[] = [
    {
        name: "Abdulsamad Sadiq",
        title: "Founder · Product, Engineering & Strategy",
        bio: "Shipped Blokaz, Nukko, Tweetle and Terreno. Ranked in the top 0.1% globally on OnlyDust. Grand Prize at the ConsenSys NAVH hackathon, runner-up at the JP Morgan × Onyx Digital Identity hackathon, two prize tracks at ETHGlobal 2025. Mentor to 100+ developers across Africa through bootcamps, YouTube and live workshops.",
        chains: ["Celo", "Base", "Starknet"],
        initials: "AS",
        link: { label: "otaiki.xyz", href: "https://otaiki.xyz" },
    },
    {
        name: "Onanike Samuel Chisom",
        title: "Co-Founder · Smart Contracts & Security",
        bio: "Smart contract developer and security researcher with live mainnet deployments on Starknet (Otterpay), Celo (Blokaz) and Avalanche (Noah). Led Noah to 7th place at Starknet Re{define} 2025 and Top 100 on Avalanche Build Game for Founders. Started in data analytics, sharpened through manual audit and ZK development.",
        chains: ["Starknet", "Celo", "Avalanche", "Somnia"],
        initials: "OS",
    },
];
