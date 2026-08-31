import { products, type Product, type ProductStage } from "../../data/products";

const statusStyles: Record<string, string> = {
    LIVE: "border-[#00FF66] bg-[#00FF66] text-black",
    PROTOTYPE: "border-[#16A349] bg-[#16A349] text-black",
    PAUSED: "border-[#16A349] bg-black text-[#16A349]",
    BUILT: "border-[#16A349] bg-black text-[#16A349]",
    SHELVED: "border-[#B8B8B8] bg-black text-[#B8B8B8]",
};

const groups: { stage: ProductStage; heading: string; intro: string | null }[] = [
    { stage: "LIVE", heading: "LIVE", intro: null },
    { stage: "IN PRODUCTION", heading: "IN PRODUCTION", intro: null },
    {
        stage: "SHELVED",
        heading: "SHIPPED, NOW SHELVED",
        intro: "These are finished builds we are no longer developing. We are listing them because what they taught us is visible in everything above.",
    },
];

const ProductCard = ({ product, index }: { product: Product; index: number }) => {
    const accent = index % 2 === 0 ? "#16A349" : "#00FF66";
    const isShelved = product.stage === "SHELVED";

    return (
        <article
            className={`border-2 p-5 bg-black glitch-box relative overflow-hidden min-h-full flex flex-col ${isShelved ? "border-[#2B2B2B]" : index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"}`}
        >
            <div className="absolute inset-0 glitch-scan"></div>
            <div className="relative z-10 flex items-start justify-between gap-3 mb-4 flex-wrap">
                <div className={`border-2 px-3 py-1 text-xs font-black uppercase tracking-wider ${statusStyles[product.status]}`}>
                    {product.status}
                </div>
                {product.chain ? (
                    <div className="border border-[#16A349] px-3 py-1 text-[#F2F2F2] text-xs font-mono uppercase tracking-wider">
                        {product.chain}
                    </div>
                ) : null}
            </div>

            {product.category ? (
                <p className="text-[#16A349] text-xs font-black uppercase tracking-[0.18em] mb-3 relative z-10">
                    {product.category}
                </p>
            ) : null}
            <h3
                className="text-3xl font-black mb-3 uppercase relative z-10"
                style={{ color: isShelved ? "#B8B8B8" : accent }}
            >
                {product.name}
            </h3>
            <p className="text-[#F2F2F2] text-base font-medium italic mb-3 relative z-10">
                {product.tagline}
            </p>
            <p className="text-[#B8B8B8] text-sm font-medium mb-5 relative z-10">
                {product.description}
            </p>

            <div className="mt-auto relative z-10 space-y-4">
                {product.metrics ? (
                    <p className="text-[#F2F2F2] text-xs font-mono uppercase tracking-wider border-l-2 border-[#16A349] pl-3">
                        {product.metrics}
                    </p>
                ) : null}

                {product.url ? (
                    <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-block border-2 border-[#16A349] px-4 py-3 font-black text-sm uppercase tracking-wider glitch-button relative overflow-hidden ${isShelved ? "bg-black text-[#16A349]" : "bg-[#16A349] text-black"}`}
                    >
                        <div className="absolute inset-0 glitch-scan"></div>
                        <span className="relative z-10">
                            {isShelved ? "VISIT" : `PLAY ${product.name.toUpperCase()}`}
                        </span>
                    </a>
                ) : null}
            </div>
        </article>
    );
};

const ProductsShowcase = () => {
    return (
        <section id="products" className="py-20 lg:py-32 bg-black relative overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(#16A349 1px, transparent 1px),
                        linear-gradient(90deg, #16A349 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    opacity: 0.08,
                    transform: "rotate(0.3deg)",
                }}
            ></div>

            <div className="container-responsive relative z-10">
                <div className="border-2 border-[#16A349] p-8 mb-12 bg-black text-center relative glitch-box overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <div className="absolute top-4 right-4 opacity-10 watermark-flicker">
                        <img src="/assets/svg/watermark-black-white.svg" alt="" className="w-20 h-20" />
                    </div>
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        WHAT WE&apos;VE BUILT
                    </p>
                    <h2 className="text-4xl md:text-6xl font-black mb-4 text-[#F2F2F2] relative z-10 glitch-text">
                        THREE LIVE. THREE IN PRODUCTION. FIVE SHELVED ON PURPOSE.
                    </h2>
                    <p className="text-[#F2F2F2] text-lg font-medium max-w-3xl mx-auto relative z-10">
                        We ship fast, keep what works, and stop the rest. Everything we have built is listed below, including the things we stopped.
                    </p>
                </div>

                {groups.map((group) => {
                    const items = products.filter((product) => product.stage === group.stage);

                    return (
                        <div key={group.stage} className="mb-12">
                            <div className="flex items-center gap-4 mb-6">
                                <h3 className="text-2xl md:text-3xl font-black uppercase text-[#00FF66] tracking-wider">
                                    {group.heading}
                                </h3>
                                <div className="flex-1 h-[2px] bg-[#16A349] opacity-40"></div>
                            </div>

                            {group.intro ? (
                                <p className="text-[#B8B8B8] text-base font-medium max-w-3xl mb-6">
                                    {group.intro}
                                </p>
                            ) : null}

                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                {items.map((product, index) => (
                                    <ProductCard key={product.name} product={product} index={index} />
                                ))}
                            </div>
                        </div>
                    );
                })}

                <div className="border-4 border-[#16A349] p-8 bg-black glitch-box relative overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <p className="text-center text-[#F2F2F2] text-xl md:text-2xl font-black uppercase tracking-wider relative z-10">
                        <span className="text-[#16A349]">BLOKAZ + NUKKO:</span> 101,112 ON-CHAIN TRANSACTIONS · 24,415 PLAYERS ONBOARDED
                    </p>
                </div>
            </div>
        </section>
    );
};

export default ProductsShowcase;
