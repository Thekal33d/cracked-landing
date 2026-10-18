import { processSteps } from "../../data/capabilities";
import { signals } from "../../data/signals";

const HowWeWork = () => {
    return (
        <section id="how-we-work" className="py-20 lg:py-32 bg-black relative overflow-hidden">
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
                        HOW WE WORK
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-4 text-[#F2F2F2] break-words relative z-10 glitch-text">
                        LEAN BY DESIGN. SERIOUS ABOUT THE <span className="text-[#16A349] glitch-word" data-text="OUTCOME">OUTCOME</span>.
                    </h2>
                    <p className="text-[#F2F2F2] text-lg font-medium max-w-3xl relative z-10">
                        We use AI to increase what a small team can build and maintain. It helps us research, prototype, write and review code, test ideas, document systems and support operations. It does not replace product judgment or accountability.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-12">
                    {processSteps.map((step, index) => (
                        <div
                            key={step.title}
                            className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-6 bg-black glitch-box relative overflow-hidden flex flex-col`}
                        >
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className={`text-5xl font-black mb-4 relative z-10 ${index % 2 === 0 ? "text-[#16A349]" : "text-[#00FF66]"}`}>
                                0{index + 1}
                            </p>
                            <h3 className="text-xl md:text-2xl font-black mb-3 uppercase text-[#F2F2F2] relative z-10">
                                {step.title}
                            </h3>
                            <p className="text-[#B8B8B8] text-sm md:text-base font-medium relative z-10">
                                {step.description}
                            </p>
                        </div>
                    ))}

                    <div className="border-2 border-dashed border-[#2B2B2B] p-6 bg-black relative overflow-hidden flex flex-col justify-center">
                        <p className="text-[#B8B8B8] text-sm md:text-base font-medium">
                            Evidence decides what grows. Not enthusiasm, not sunk cost, and not how much work it took to build.
                        </p>
                    </div>
                </div>

                <div id="rig" className="border-2 border-[#16A349] p-8 bg-black glitch-box relative overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <p className="text-[#16A349] text-sm font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        OUR INTERNAL SYSTEM
                    </p>
                    <div className="grid lg:grid-cols-[1fr_1fr] gap-8 relative z-10">
                        <div>
                            <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase text-[#F2F2F2]">
                                WE CALL IT <span className="text-[#16A349]">THE RIG</span>.
                            </h3>
                            <p className="text-[#F2F2F2] text-base md:text-lg font-medium mb-4">
                                An AI-assisted operating system that helps a small team coordinate research, engineering, testing, documentation and operations across several products at once. Eleven agents — we call them Signals — read from one shared knowledge base and write outputs the others consume.
                            </p>
                            <p className="text-[#B8B8B8] text-sm md:text-base font-medium">
                                It is an internal capability we keep improving. It is not a substitute for strong products or real customer value, and we do not sell it.
                            </p>
                        </div>

                        <div>
                            <p className="text-[#B8B8B8] text-xs font-mono uppercase tracking-[0.2em] mb-3">
                                Eleven Signals
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {signals.map((signal) => (
                                    <span
                                        key={signal.name}
                                        className="border border-[#16A349] px-3 py-2 text-[#F2F2F2] text-xs font-mono uppercase tracking-wider"
                                        title={signal.function}
                                    >
                                        {signal.name}
                                    </span>
                                ))}
                            </div>
                            <p className="text-[#B8B8B8] text-xs font-mono uppercase tracking-wider mt-4 border-l-2 border-[#16A349] pl-3">
                                Research · engineering · analytics · revenue · community · partnerships · editorial
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;
