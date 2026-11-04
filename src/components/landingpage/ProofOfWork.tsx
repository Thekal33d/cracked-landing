import CountUpValue from "../CountUpValue";
import { products } from "../../data/products";

// TODO: swap for the public Blokaz dashboard URL once it is published.
const DUNE_URL = "https://dune.com/samueltheanalysts";

const stats = [
    { end: 8, label: "Products shipped into the market", prefix: "", suffix: "" },
    { end: 24415, label: "Accounts onboarded across Blokaz and Nukko", prefix: "", suffix: "" },
    { end: 101112, label: "Contract interactions generated", prefix: "", suffix: "" },
    { end: 3, label: "Chains with live mainnet deployments", prefix: "", suffix: "" },
    { end: products.filter((product) => product.stage === "LIVE").length, label: "Live products you can use today", prefix: "", suffix: "" },
    { end: 100, label: "Developers mentored across Africa", prefix: "", suffix: "+" },
];

const evidence = [
    {
        label: "Product usage",
        description: "Accounts and wallets onboarded per product, with the product and the definition stated.",
    },
    {
        label: "Product activity",
        description: "Contract interactions and sessions, with the measurement period attached.",
    },
    {
        label: "Commercial outcomes",
        description: "Deployments, customer results and workflow improvements, reported once they exist.",
    },
    {
        label: "Shipping",
        description: "Live products, demos, technical write-ups and documented releases.",
    },
    {
        label: "Learning",
        description: "What changed after launch, and what we are improving next.",
    },
];

const recognition = [
    "Celo Prezenti",
    "Starknet",
    "Avalanche",
    "Chainlink",
    "Masa",
    "Filecoin",
    "BlockHeaderWeb3",
    "ConsenSys",
    "JP Morgan Onyx",
    "CoLab × DFS Kaduna",
    "OnlyDust",
];

const ProofOfWork = () => {
    return (
        <section id="proof" className="py-20 lg:py-32 bg-black relative overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(#16A349 1px, transparent 1px),
                        linear-gradient(90deg, #16A349 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    opacity: 0.08,
                    transform: "rotate(0.2deg)",
                }}
            ></div>

            <div className="container-responsive relative z-10">
                <div className="border-2 border-[#16A349] p-8 mb-12 bg-black text-center relative glitch-box overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <div className="absolute top-4 right-4 opacity-10 watermark-flicker">
                        <img src="/assets/svg/watermark-black-white.svg" alt="" className="w-20 h-20" />
                    </div>
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        PROOF OF WORK
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 text-[#F2F2F2] break-words relative z-10 glitch-text">
                        SHOW THE WORK. BE PRECISE ABOUT THE <span className="text-[#16A349] glitch-word" data-text="NUMBERS">NUMBERS</span>.
                    </h2>
                    <p className="text-[#F2F2F2] text-lg font-medium max-w-3xl mx-auto relative z-10">
                        We prefer evidence over big claims. What we have built, who uses it, what it does well, and what we learned — each with a definition attached.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={stat.label}
                            className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-6 bg-black text-center glitch-box relative overflow-hidden`}
                        >
                            <div className="absolute inset-0 glitch-scan"></div>
                            <div className={`text-4xl md:text-5xl font-black mb-3 relative z-10 ${index % 2 === 0 ? "text-[#16A349]" : "text-[#00FF66]"}`}>
                                <CountUpValue end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                            </div>
                            <p className="text-[#F2F2F2] text-sm font-medium uppercase tracking-wide relative z-10">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="border-2 border-[#16A349] p-8 bg-black glitch-box relative overflow-hidden mb-8">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <p className="text-[#16A349] text-sm font-black uppercase tracking-[0.2em] mb-6 relative z-10">
                        HOW WE COUNT
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 relative z-10 mb-6">
                        {evidence.map((item) => (
                            <div key={item.label} className="border-l-2 border-[#16A349] pl-4">
                                <p className="text-[#F2F2F2] text-sm font-black uppercase tracking-wider mb-2">
                                    {item.label}
                                </p>
                                <p className="text-[#B8B8B8] text-sm font-medium">{item.description}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-[#B8B8B8] text-sm md:text-base font-medium max-w-4xl relative z-10">
                        We distinguish people from accounts and wallets. We do not combine users across products without de-duplicating them, we do not present historical activity as current activity, and we do not present a grant, prize or ecosystem allocation as recurring revenue. Player and account figures are per-title unique wallets and are public on Dune.
                    </p>
                </div>

                <div className="text-center mb-16">
                    <a
                        href={DUNE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block border-2 border-[#16A349] px-8 py-4 bg-[#16A349] text-black font-black text-base uppercase tracking-wider glitch-button relative overflow-hidden"
                    >
                        <div className="absolute inset-0 glitch-scan"></div>
                        <span className="relative z-10">VIEW OUR PUBLIC DASHBOARDS ON DUNE →</span>
                    </a>
                </div>

                <div className="border-2 border-[#16A349] p-8 bg-black glitch-box relative overflow-hidden mb-6">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        RECOGNITION
                    </p>
                    <h3 className="text-2xl md:text-3xl font-black mb-4 text-[#F2F2F2] uppercase relative z-10">
                        Where our work has been recognised
                    </h3>
                    <p className="text-[#F2F2F2] text-base md:text-lg font-medium max-w-4xl relative z-10">
                        Grant funding from Celo Prezenti. Hackathon wins and placements with Starknet, Avalanche, Chainlink, Masa, Filecoin via BlockHeaderWeb3, ConsenSys, JP Morgan Onyx, and CoLab × DFS Kaduna (Gates Foundation-sponsored). Ranked top 0.1% globally on OnlyDust. These are recognition and grant funding — not revenue, and not investment.
                    </p>
                </div>

                <div className="border-2 border-[#16A349] p-4 bg-black glitch-box relative overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <div className="marquee-track whitespace-nowrap relative z-10 text-[#F2F2F2] font-black uppercase tracking-[0.2em]">
                        {recognition.concat(recognition).map((item, index) => (
                            <span key={`${item}-${index}`} className="inline-block mr-10">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProofOfWork;
