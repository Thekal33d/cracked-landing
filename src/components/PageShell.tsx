import { useEffect, type ReactNode } from "react";
import SiteFooter from "./SiteFooter";

/**
 * Layout for the standalone pages (event payments, policies): the studio's
 * black and green look, but calmer than the landing page so long text reads easily.
 */
const PageShell = ({ title, children }: { title: string; children: ReactNode }) => {
    useEffect(() => {
        document.title = `${title} — Cracked Studios`;
        window.scrollTo(0, 0);
    }, [title]);

    return (
        <div className="min-h-screen bg-black">
            <header className="sticky top-0 z-40 pt-4 pb-2 bg-black/90 backdrop-blur">
                <div className="container-responsive">
                    <nav className="border-2 border-[#16A349] bg-black p-4 flex items-center justify-between gap-4">
                        <a href="/" className="text-[#F2F2F2] font-black text-lg md:text-2xl uppercase tracking-[0.18em]">
                            CRACKED STUDIOS
                        </a>
                        <div className="flex items-center gap-3">
                            <a
                                href="/event-payments"
                                className="hidden sm:inline-block border-2 border-[#16A349] px-4 py-3 bg-black text-[#00FF66] font-black text-sm uppercase tracking-wider"
                            >
                                Event Payments
                            </a>
                            <a
                                href="/#contact"
                                className="border-2 border-[#16A349] px-4 py-3 bg-[#16A349] text-black font-black text-sm uppercase tracking-wider"
                            >
                                Contact
                            </a>
                        </div>
                    </nav>
                </div>
            </header>

            <main className="container-responsive py-12 md:py-16">{children}</main>

            <SiteFooter />

            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bungee+Shade&family=Orbitron:wght@400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        h1, h2 {
          font-family: 'Orbitron', 'Space Grotesk', sans-serif;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        .container-responsive {
          padding-left: 1.25rem;
          padding-right: 1.25rem;
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
        }

        .glitch-box { position: relative; overflow: hidden; }

        .glitch-scan {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00FF66, transparent);
          animation: scanLine 3s linear infinite;
          opacity: 0.6;
        }

        @keyframes scanLine {
          0% { transform: translateY(0); opacity: 0.6; }
          50% { opacity: 1; }
          100% { transform: translateY(100vh); opacity: 0.6; }
        }

        .prose-policy h2 {
          color: #00FF66;
          font-size: 1.25rem;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
        }
        .prose-policy h3 {
          color: #F2F2F2;
          font-weight: 700;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
        }
        .prose-policy p, .prose-policy li {
          color: #D7DBD7;
          line-height: 1.75;
        }
        .prose-policy p { margin-bottom: 1rem; }
        .prose-policy ul { list-style: disc; padding-left: 1.5rem; margin-bottom: 1rem; }
        .prose-policy ol { list-style: decimal; padding-left: 1.5rem; margin-bottom: 1rem; }
        .prose-policy li { margin-bottom: 0.4rem; }
        .prose-policy a { color: #00FF66; text-decoration: underline; text-underline-offset: 3px; }
        .prose-policy strong { color: #F2F2F2; }

        @media (prefers-reduced-motion: reduce) {
          .glitch-scan { animation: none; }
        }
      `}</style>
        </div>
    );
};

export const PolicyHeader = ({ title, updated, intro }: { title: string; updated: string; intro: ReactNode }) => (
    <div className="border-4 border-[#16A349] p-8 md:p-10 bg-black glitch-box mb-10">
        <div className="absolute inset-0 glitch-scan"></div>
        <p className="text-[#16A349] text-sm font-black uppercase tracking-[0.2em] mb-4 relative z-10">Last updated {updated}</p>
        <h1 className="text-3xl md:text-5xl text-[#F2F2F2] mb-6 relative z-10">{title}</h1>
        <div className="text-[#D7DBD7] text-base md:text-lg leading-relaxed max-w-3xl relative z-10">{intro}</div>
    </div>
);

export default PageShell;
