import { buildCategories } from "../../data/capabilities";

const WhatWeBuild = () => {
    return (
        <section id="what-we-build" className="py-20 lg:py-32 bg-black relative overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(#16A349 1px, transparent 1px),
                        linear-gradient(90deg, #16A349 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    opacity: 0.08,
                    transform: "rotate(-0.3deg)",
                }}
            ></div>

            <div className="container-responsive relative z-10">
                <div className="border-2 border-[#16A349] p-8 mb-12 bg-black relative glitch-box overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <div className="absolute top-4 right-4 opacity-10 watermark-flicker">
                        <img src="/assets/svg/watermark-black-white.svg" alt="" className="w-20 h-20" />
                    </div>
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        WHAT WE BUILD
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 text-[#F2F2F2] break-words relative z-10 glitch-text">
                        SOFTWARE FOR <span className="text-[#16A349] glitch-word" data-text="REAL-WORLD USE">REAL-WORLD USE</span>.
                    </h2>
                    <p className="text-[#F2F2F2] text-lg font-medium max-w-3xl relative z-10">
                        Good problems don&apos;t fit neatly into one industry. We work across categories, looking for places where thoughtful software makes a meaningful difference.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {buildCategories.map((category, index) => {
                        const accent = index % 2 === 0 ? "#16A349" : "#00FF66";

                        return (
                            <article
                                key={category.track}
                                className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-6 bg-black glitch-box relative overflow-hidden flex flex-col`}
                            >
                                <div className="absolute inset-0 glitch-scan"></div>
                                <p className="text-[#B8B8B8] text-xs font-mono uppercase tracking-[0.2em] mb-3 relative z-10">
                                    0{index + 1}
                                </p>
                                <h3
                                    className="text-xl sm:text-2xl md:text-3xl font-black mb-3 uppercase break-words relative z-10"
                                    style={{ color: accent }}
                                >
                                    {category.name}
                                </h3>
                                <p className="text-[#F2F2F2] text-base font-medium italic mb-3 relative z-10">
                                    {category.tagline}
                                </p>
                                <p className="text-[#B8B8B8] text-sm md:text-base font-medium mb-6 relative z-10">
                                    {category.description}
                                </p>

                                <div className="mt-auto relative z-10 space-y-4">
                                    <p className="text-[#F2F2F2] text-xs font-mono uppercase tracking-wider border-l-2 border-[#16A349] pl-3">
                                        Selected work · {category.selectedWork}
                                    </p>
                                    <a
                                        href={category.cta.href}
                                        className="inline-block border-2 border-[#16A349] px-4 py-3 bg-black text-[#00FF66] font-black text-sm uppercase tracking-wider glitch-button-outline relative overflow-hidden"
                                    >
                                        <span className="relative z-10">{category.cta.label}</span>
                                    </a>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhatWeBuild;
