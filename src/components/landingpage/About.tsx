import { team } from "../../data/team";

const About = () => {
    return (
        <section id="about" className="py-20 lg:py-32 bg-black relative overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `
                        linear-gradient(#16A349 1px, transparent 1px),
                        linear-gradient(90deg, #16A349 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                    opacity: 0.08,
                    transform: "rotate(-0.2deg)",
                }}
            ></div>

            <div className="container-responsive relative z-10">
                <div className="border-2 border-[#16A349] p-8 mb-12 bg-black relative glitch-box overflow-hidden">
                    <div className="absolute inset-0 glitch-scan"></div>
                    <div className="absolute top-4 right-4 opacity-10 watermark-flicker">
                        <img src="/assets/svg/watermark-black-white.svg" alt="" className="w-20 h-20" />
                    </div>
                    <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                        ABOUT
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black mb-6 text-[#F2F2F2] break-words relative z-10 glitch-text">
                        A SMALL TEAM WITH A <span className="text-[#16A349] glitch-word" data-text="LONG-TERM VIEW">LONG-TERM VIEW</span>.
                    </h2>
                    <div className="grid lg:grid-cols-2 gap-6 relative z-10">
                        <div className="space-y-4">
                            <p className="text-[#F2F2F2] text-base md:text-lg font-medium">
                                Cracked Studios is a software product company founded in Kaduna, Nigeria. We build software for people, businesses and emerging digital economies — and we are building the capability to do it repeatedly.
                            </p>
                            <p className="text-[#B8B8B8] text-base md:text-lg font-medium">
                                Our ambition is a profitable, self-sustaining company with a portfolio of products that grow on their own merits. We earn revenue through commercial software and integration work while investing in software and intellectual property we own.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <p className="text-[#B8B8B8] text-base md:text-lg font-medium">
                                We believe a lean team does more when it combines good product judgment, strong engineering, reusable systems and AI-assisted execution.
                            </p>
                            <p className="text-[#00FF66] text-base md:text-lg font-black">
                                But the goal is not to build the most things. It is to build the right things, make them useful, and create durable value over time.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4 mb-6">
                    <h3 id="team" className="text-2xl md:text-3xl font-black uppercase text-[#00FF66] tracking-wider">
                        THE TEAM
                    </h3>
                    <div className="flex-1 h-[2px] bg-[#16A349] opacity-40"></div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                    {team.map((member, index) => (
                        <div
                            key={member.name}
                            className={`border-2 ${index % 2 === 0 ? "border-[#16A349]" : "border-[#00FF66]"} p-6 bg-black glitch-box relative overflow-hidden`}
                        >
                            <div className="absolute inset-0 glitch-scan"></div>
                            <div className="relative z-10 flex items-start gap-4 mb-5">
                                <div className={`border-2 ${index % 2 === 0 ? "border-[#16A349] bg-[#16A349]" : "border-[#00FF66] bg-[#00FF66]"} text-black w-14 h-14 flex items-center justify-center font-black text-lg flex-shrink-0`}>
                                    {member.initials}
                                </div>
                                <div className="min-w-0">
                                    <h4 className={`text-2xl sm:text-3xl font-black uppercase break-words ${index % 2 === 0 ? "text-[#16A349]" : "text-[#00FF66]"}`}>
                                        {member.name}
                                    </h4>
                                    <p className="text-[#F2F2F2] text-sm font-mono uppercase tracking-wide mt-1">
                                        {member.title}
                                    </p>
                                </div>
                            </div>

                            <p className="text-[#F2F2F2] text-base font-medium leading-relaxed mb-5 relative z-10">
                                {member.bio}
                            </p>

                            {member.chains.length > 0 ? (
                                <div className="relative z-10 flex flex-wrap items-center gap-3">
                                    {member.chains.map((chain) => (
                                        <span
                                            key={chain}
                                            className="border border-[#16A349] px-3 py-2 text-[#F2F2F2] text-xs font-mono uppercase tracking-wider"
                                        >
                                            {chain}
                                        </span>
                                    ))}
                                    {member.link ? (
                                        <a
                                            href={member.link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="border border-[#00FF66] px-3 py-2 text-[#00FF66] text-xs font-mono uppercase tracking-wider hover:bg-[#00FF66] hover:text-black"
                                        >
                                            {member.link.label}
                                        </a>
                                    ) : null}
                                </div>
                            ) : null}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <a
                        href="#products"
                        className="border-2 border-[#16A349] px-8 py-4 bg-black text-[#00FF66] font-black text-lg uppercase tracking-wider glitch-button-outline relative overflow-hidden text-center"
                    >
                        <span className="relative z-10">GET TO KNOW OUR WORK</span>
                    </a>
                    <a
                        href="#contact"
                        className="border-2 border-[#16A349] px-8 py-4 bg-[#16A349] text-black font-black text-lg uppercase tracking-wider glitch-button relative overflow-hidden text-center"
                    >
                        <div className="absolute inset-0 glitch-scan"></div>
                        <span className="relative z-10">WORK WITH US</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default About;
