import { valueStreams } from "../../data/capabilities";

const ValueModel = () => {
    return (
        <section id="value" className="py-20 lg:py-32 bg-black relative overflow-hidden">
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
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        TWO WAYS WE BUILD VALUE
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 text-[#F2F2F2] break-words relative z-10 glitch-text">
                        COMMERCIAL WORK AND PRODUCTS <span className="text-[#16A349] glitch-word" data-text="WE OWN">WE OWN</span>.
                    </h2>
                    <p className="text-[#F2F2F2] text-lg font-medium max-w-2xl mx-auto relative z-10">
                        Two complementary ways to build a durable company.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {valueStreams.map((stream, index) => (
                        <div
                            key={stream.name}
                            className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-8 bg-black glitch-box relative overflow-hidden flex flex-col`}
                        >
                            <div className="absolute inset-0 glitch-scan"></div>
                            <h3 className={`text-xl sm:text-2xl md:text-3xl font-black mb-3 uppercase break-words relative z-10 ${index % 2 === 0 ? "text-[#16A349]" : "text-[#00FF66]"}`}>
                                {stream.name}
                            </h3>
                            <p className="text-[#F2F2F2] text-base font-medium italic mb-5 relative z-10">
                                {stream.tagline}
                            </p>
                            <div className="relative z-10 space-y-4 mb-6">
                                {stream.body.map((paragraph) => (
                                    <p key={paragraph} className="text-[#B8B8B8] text-sm md:text-base font-medium">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                            <div className="mt-auto relative z-10">
                                <a
                                    href={stream.cta.href}
                                    className={`inline-block border-2 border-[#16A349] px-6 py-3 font-black text-sm uppercase tracking-wider glitch-button relative overflow-hidden ${index % 2 === 0 ? "bg-[#16A349] text-black" : "bg-black text-[#00FF66]"}`}
                                >
                                    <div className="absolute inset-0 glitch-scan"></div>
                                    <span className="relative z-10">{stream.cta.label}</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ValueModel;
