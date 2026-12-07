import { products } from "../data/products";
import { company, legalLinks } from "../data/company";
import { TwitterIcon } from "./BrutalistIcons";

const linkClass = "text-[#F2F2F2] font-medium hover:text-[#00FF66]";

const companyLinks = [
    { label: "Event Payments", href: "/event-payments" },
    { label: "What We Do", href: "/#what-we-do" },
    { label: "How We Work", href: "/#how-we-work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
];

const SiteFooter = () => (
    <footer className="relative bg-black py-20">
        <div className="container-responsive">
            <div className="border-4 border-[#16A349] p-10 mb-8 bg-black relative glitch-box">
                <div className="absolute inset-0 glitch-scan"></div>
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10">
                    <div className="lg:col-span-1">
                        <h2 className="text-3xl md:text-4xl font-black mb-4 text-[#F2F2F2] glitch-text">
                            CRACKED STUDIOS
                        </h2>
                        <p className="text-[#00FF66] text-lg font-black uppercase mb-2">
                            Ideas into working products.
                        </p>
                        <p className="text-[#B8B8B8] text-sm font-medium">
                            Software products · Event payments · Commercial engineering
                        </p>
                    </div>

                    <div>
                        <p className="text-[#16A349] text-lg font-black uppercase mb-4">PRODUCTS</p>
                        <div className="grid gap-3">
                            <a href="/event-payments" className={linkClass}>
                                Event Payments
                            </a>
                            {products
                                .filter((product) => product.stage === "LIVE" && product.prominence !== "secondary" && product.url)
                                .map((product) => (
                                    <a key={product.name} href={product.url!} target="_blank" rel="noopener noreferrer" className={linkClass}>
                                        {product.name}
                                    </a>
                                ))}
                            <a href="/#products" className="text-[#00FF66] font-medium hover:text-[#F2F2F2]">
                                All products →
                            </a>
                        </div>
                    </div>

                    <div>
                        <p className="text-[#16A349] text-lg font-black uppercase mb-4">COMPANY</p>
                        <div className="grid gap-3">
                            {companyLinks.map((link) => (
                                <a key={link.href} href={link.href} className={linkClass}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[#16A349] text-lg font-black uppercase mb-4">LEGAL</p>
                        <div className="grid gap-3">
                            {legalLinks.map((link) => (
                                <a key={link.href} href={link.href} className={linkClass}>
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-[#16A349] text-lg font-black uppercase mb-4">CONTACT</p>
                        <div className="grid gap-3">
                            <a href={`mailto:${company.supportEmail}`} className={`${linkClass} text-sm [overflow-wrap:anywhere]`}>
                                {company.supportEmail}
                            </a>
                            {company.phone ? (
                                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className={linkClass}>
                                    {company.phone}
                                </a>
                            ) : null}
                            <a href="https://x.com/TweetleHQ" target="_blank" rel="noopener noreferrer" className={`flex items-center gap-3 ${linkClass}`}>
                                <TwitterIcon className="w-5 h-5" color="currentColor" />
                                Twitter/X
                            </a>
                            <a href="https://github.com/Crackedstudio/" target="_blank" rel="noopener noreferrer" className={linkClass}>
                                GitHub
                            </a>
                            <a href="https://t.me/+sRQ1KKINUzlhZjc8" target="_blank" rel="noopener noreferrer" className={linkClass}>
                                Telegram
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="border-t-2 border-[#16A349] pt-8 text-center space-y-2">
                <p className="text-[#16A349] font-black text-lg uppercase">
                    © 2026 {company.legalName}
                </p>
                <p className="text-[#F2F2F2] font-medium">
                    Registered in Nigeria · RC {company.rcNumber} · {company.address}
                </p>
                <p className="text-[#B8B8B8] text-sm font-medium">
                    Ideas into working products. Built in Kaduna, used around the world.
                </p>
            </div>
        </div>
    </footer>
);

export default SiteFooter;
