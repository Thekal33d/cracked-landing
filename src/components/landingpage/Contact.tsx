import { useState } from "react";

const CONTACT_EMAIL = "support@crackedstudios.xyz";

const fieldClass =
    "w-full border-2 border-[#16A349] bg-black px-4 py-3 text-[#F2F2F2] text-base font-medium placeholder:text-[#6B6B6B] focus:border-[#00FF66] focus:outline-none";

const labelClass = "block text-[#16A349] text-xs font-black uppercase tracking-[0.18em] mb-2";

const Contact = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [organisation, setOrganisation] = useState("");
    const [need, setNeed] = useState("");
    const [timeline, setTimeline] = useState("");

    /**
     * No backend sits behind this form, so submitting composes the message in the
     * sender's own mail client rather than pretending to deliver it.
     */
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const subject = `New enquiry${organisation ? ` — ${organisation}` : ""}`;
        const body = [
            `Name: ${name}`,
            `Work email: ${email}`,
            `Organisation: ${organisation || "—"}`,
            "",
            "What we need help with:",
            need,
            "",
            `Timeline or constraints: ${timeline || "—"}`,
        ].join("\n");

        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id="contact" className="py-20 lg:py-32 bg-black relative overflow-hidden">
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
                <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8">
                    <div className="space-y-6 transform -rotate-0.5 offset-left">
                        <div className="border-4 border-[#16A349] p-8 bg-black relative glitch-box overflow-hidden">
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className="text-[#16A349] text-sm md:text-base font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                                CONTACT
                            </p>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#F2F2F2] break-words relative z-10 glitch-text">
                                HAVE A REAL PROBLEM TO <span className="text-[#16A349] glitch-word" data-text="SOLVE?">SOLVE?</span>
                            </h2>
                        </div>

                        <div className="border-2 border-[#16A349] p-6 bg-black glitch-box relative overflow-hidden">
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className="text-lg text-[#F2F2F2] leading-relaxed font-medium mb-4 relative z-10">
                                If you are looking for a team to build software, integrate systems, explore a product opportunity or work through a difficult technical problem, tell us what you are trying to achieve.
                            </p>
                            <p className="text-base text-[#00FF66] leading-relaxed font-black relative z-10">
                                We are most useful when the problem and the desired outcome are clear — even if the solution isn&apos;t.
                            </p>
                        </div>

                        <div className="border-2 border-[#16A349] p-6 bg-black glitch-box relative overflow-hidden">
                            <div className="absolute inset-0 glitch-scan"></div>
                            <p className="text-[#16A349] text-xs font-black uppercase tracking-[0.2em] mb-4 relative z-10">
                                OR EMAIL US DIRECTLY
                            </p>
                            <div className="grid gap-3 relative z-10">
                                <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#F2F2F2] font-medium hover:text-[#00FF66]">
                                    {CONTACT_EMAIL}
                                </a>
                                <a href="mailto:otaiki@crackedstudios.xyz" className="text-[#F2F2F2] font-medium hover:text-[#00FF66]">
                                    otaiki@crackedstudios.xyz
                                </a>
                                <a href="mailto:eagle@crackedstudios.xyz" className="text-[#F2F2F2] font-medium hover:text-[#00FF66]">
                                    eagle@crackedstudios.xyz
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="border-2 border-[#16A349] p-6 md:p-8 bg-black glitch-box relative overflow-hidden transform rotate-0.5 offset-right">
                        <div className="absolute inset-0 glitch-scan"></div>
                        <form onSubmit={handleSubmit} className="relative z-10 grid gap-5">
                            <div>
                                <label className={labelClass} htmlFor="contact-name">
                                    Name
                                </label>
                                <input
                                    id="contact-name"
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                    className={fieldClass}
                                    placeholder="Your name"
                                />
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="contact-email">
                                    Work email
                                </label>
                                <input
                                    id="contact-email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    value={email}
                                    onChange={(event) => setEmail(event.target.value)}
                                    className={fieldClass}
                                    placeholder="you@company.com"
                                />
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="contact-organisation">
                                    Organisation
                                </label>
                                <input
                                    id="contact-organisation"
                                    name="organisation"
                                    type="text"
                                    autoComplete="organization"
                                    value={organisation}
                                    onChange={(event) => setOrganisation(event.target.value)}
                                    className={fieldClass}
                                    placeholder="Company or team"
                                />
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="contact-need">
                                    What do you need help with?
                                </label>
                                <textarea
                                    id="contact-need"
                                    name="need"
                                    required
                                    rows={5}
                                    value={need}
                                    onChange={(event) => setNeed(event.target.value)}
                                    className={fieldClass}
                                    placeholder="The problem, the outcome you want, and anything you have already tried."
                                />
                            </div>

                            <div>
                                <label className={labelClass} htmlFor="contact-timeline">
                                    Timeline or constraints <span className="text-[#6B6B6B]">(optional)</span>
                                </label>
                                <input
                                    id="contact-timeline"
                                    name="timeline"
                                    type="text"
                                    value={timeline}
                                    onChange={(event) => setTimeline(event.target.value)}
                                    className={fieldClass}
                                    placeholder="Dates, budget range, fixed deadlines"
                                />
                            </div>

                            <button
                                type="submit"
                                className="border-2 border-[#16A349] px-8 py-4 bg-[#16A349] text-black font-black text-lg uppercase tracking-wider glitch-button relative overflow-hidden"
                            >
                                <div className="absolute inset-0 glitch-scan"></div>
                                <span className="relative z-10">START A CONVERSATION</span>
                            </button>

                            <p className="text-[#B8B8B8] text-xs font-medium">
                                This opens a pre-filled message in your email client, addressed to {CONTACT_EMAIL}. Nothing is sent until you send it.
                            </p>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
