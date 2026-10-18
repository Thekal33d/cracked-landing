import { services } from "../../data/capabilities";

const WhatWeDo = () => {
    return (
        <section id="what-we-do" className="py-20 lg:py-32 bg-black relative overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(#16A349 1px, transparent 1px),
                        linear-gradient(90deg, #16A349 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    opacity: 0.08,
                    transform: "rotate(0.25deg)",
                }}
            ></div>

            <div className="container-responsive relative z-10">
                <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8">
                    <div className="space-y-6 transform -rotate-0.5 offset-left">
                        <div className="border-4 border-[#16A349] p-8 bg-black relative glitch-box overflow-hidden">
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                                WHAT WE DO
                            </p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F2F2F2] break-words relative z-10 glitch-text">
                                FROM THE FIRST IDEA TO A PRODUCT IN THE <span className="text-[#16A349] glitch-word" data-text="REAL WORLD">REAL WORLD</span>.
                            </h2>
                        </div>

                        <div className="border-2 border-[#16A349] p-6 bg-black glitch-box relative overflow-hidden">
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className="text-lg md:text-xl text-[#F2F2F2] leading-relaxed font-medium relative z-10">
                                We build our own products and work with organisations that need a capable technical partner. The work differs; the standard does not — understand the problem, make deliberate trade-offs, ship something useful, and improve it based on evidence.
                            </p>
                        </div>

                        <a
                            href="#contact"
                            className="block border-2 border-[#16A349] px-8 py-4 bg-[#16A349] text-black font-black text-lg uppercase tracking-wider glitch-button relative overflow-hidden text-center"
                        >
                            <div className="absolute inset-0 glitch-scan"></div>
                            <span className="relative z-10">TELL US WHAT YOU&apos;RE BUILDING</span>
                        </a>
                    </div>

                    <div className="grid gap-4 transform rotate-0.5 offset-right">
                        {services.map((service, index) => (
                            <div
                                key={service.name}
                                className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-6 bg-black glitch-box relative overflow-hidden`}
                            >
                                <div className="absolute inset-0 glitch-scan"></div>
                                <div className="relative z-10 flex items-start gap-4">
                                    <span className="text-[#B8B8B8] text-xs font-mono uppercase tracking-[0.2em] pt-2">
                                        0{index + 1}
                                    </span>
                                    <div>
                                        <h3 className={`text-xl md:text-2xl font-black mb-2 uppercase ${index % 2 === 0 ? "text-[#16A349]" : "text-[#00FF66]"}`}>
                                            {service.name}
                                        </h3>
                                        <p className="text-[#F2F2F2] text-sm md:text-base font-medium">
                                            {service.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhatWeDo;
