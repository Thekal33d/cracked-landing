import PageShell from "../components/PageShell";
import { company } from "../data/company";

const attendeeSteps = [
    {
        title: "Open a wallet",
        body: "At the event's help desk, or before the event. Your wallet gets its own Nigerian bank account number to pay in to.",
    },
    {
        title: "Pay in by bank transfer",
        body: "Send naira from any Nigerian bank app to your wallet's account number. Your balance updates within minutes.",
    },
    {
        title: "Load your card",
        body: "At the help desk, choose an amount from your wallet and tap your card to load it.",
    },
    {
        title: "Tap to pay",
        body: "Tap your card on a vendor's phone to pay for food, drinks or merchandise. It works even when the venue has no internet.",
    },
    {
        title: "Get your balance back",
        body: "When the event closes, anything left on your card goes back to your wallet. You can ask us to send it to your bank account.",
    },
];

const audiences = [
    {
        heading: "For vendors",
        points: [
            "Take payments on an Android phone with NFC. No card machine needed.",
            "Sales keep working when the network drops, and upload once it is back.",
            "See your sales as the event runs.",
            "Get paid to your own bank account after the event, minus the agreed commission and fee.",
        ],
    },
    {
        heading: "For organisers",
        points: [
            "No cash to count, guard or bank at the end of the night.",
            "Live sales per vendor on the organiser dashboard.",
            "A settlement report per vendor: gross sales, commission, fee and payout.",
            "Reconciliation that checks money loaded against money spent and money left on cards.",
        ],
    },
];

const safeguards = [
    "Every card has its own security keys. Breaking one card reveals nothing about any other.",
    "Each payment is signed by the card itself, and our server checks that signature before it counts the sale.",
    "Vendor phones can only take payments. They cannot load money onto a card or change its keys.",
    "Altered, copied or made-up payments are rejected and logged for review.",
];

const EventPayments = () => (
    <PageShell title="Cashless Event Payments">
        <section className="border-4 border-[#16A349] p-8 md:p-12 bg-black glitch-box mb-12">
            <div className="absolute inset-0 glitch-scan"></div>
            <div className="relative z-10 max-w-4xl">
                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <span className="border-2 border-[#16A349] bg-[#16A349] text-black px-3 py-1 text-xs font-black uppercase tracking-wider">
                        In pilot
                    </span>
                    <span className="text-[#16A349] text-sm font-black uppercase tracking-[0.2em]">A Cracked Studios product</span>
                </div>
                <h1 className="text-3xl md:text-6xl text-[#F2F2F2] mb-6 leading-tight">
                    Cashless payments <span className="text-[#00FF66]">for events</span>
                </h1>
                <p className="text-lg md:text-xl text-[#F2F2F2] leading-relaxed mb-4">
                    Attendees pay with a reusable tap card. Vendors take payment on a phone, even without internet. Organisers get one clear settlement when the event is over.
                </p>
                <p className="text-base md:text-lg text-[#B8B8B8] leading-relaxed">
                    For festivals, concerts, conferences, campus events and markets in Nigeria. We are running it with selected events now.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8 max-w-xl">
                    <a
                        href={`mailto:${company.supportEmail}?subject=${encodeURIComponent("Event payments for my event")}`}
                        className="border-2 border-[#16A349] px-6 py-4 bg-[#16A349] text-black font-black uppercase tracking-wider text-center"
                    >
                        Run it at your event
                    </a>
                    <a
                        href="#pricing"
                        className="border-2 border-[#16A349] px-6 py-4 bg-black text-[#00FF66] font-black uppercase tracking-wider text-center"
                    >
                        See pricing
                    </a>
                </div>
            </div>
        </section>

        <section className="mb-12" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-2xl md:text-4xl text-[#F2F2F2] mb-6">
                How it works for attendees
            </h2>
            <ol className="grid md:grid-cols-5 gap-4">
                {attendeeSteps.map((step, index) => (
                    <li key={step.title} className="border-2 border-[#16A349] p-5 bg-black">
                        <p className="text-[#00FF66] font-black text-3xl mb-3">{index + 1}</p>
                        <h3 className="text-[#F2F2F2] font-bold text-lg mb-2">{step.title}</h3>
                        <p className="text-[#B8B8B8] text-sm leading-relaxed">{step.body}</p>
                    </li>
                ))}
            </ol>
        </section>

        <section className="grid md:grid-cols-2 gap-6 mb-12">
            {audiences.map((group) => (
                <div key={group.heading} className="border-2 border-[#00FF66] p-6 md:p-8 bg-black">
                    <h2 className="text-xl md:text-2xl text-[#00FF66] mb-4">{group.heading}</h2>
                    <ul className="space-y-3">
                        {group.points.map((point) => (
                            <li key={point} className="text-[#D7DBD7] leading-relaxed flex gap-3">
                                <span className="text-[#16A349] font-black" aria-hidden="true">→</span>
                                <span>{point}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </section>

        <section id="pricing" className="border-4 border-[#16A349] p-8 md:p-10 bg-black mb-12 scroll-mt-28" aria-labelledby="pricing-heading">
            <h2 id="pricing-heading" className="text-2xl md:text-4xl text-[#F2F2F2] mb-6">
                Pricing
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
                <div>
                    <p className="text-[#00FF66] font-black uppercase tracking-wider mb-2">Attendees</p>
                    <p className="text-[#F2F2F2] text-2xl font-bold mb-2">Free</p>
                    <p className="text-[#B8B8B8] leading-relaxed">
                        No charge to open a wallet, load a card, pay at vendors or get your leftover balance back. Your own bank may charge its usual transfer fee.
                    </p>
                </div>
                <div>
                    <p className="text-[#00FF66] font-black uppercase tracking-wider mb-2">Vendors</p>
                    <p className="text-[#F2F2F2] text-2xl font-bold mb-2">Commission on sales</p>
                    <p className="text-[#B8B8B8] leading-relaxed">
                        A percentage of your sales at the event, plus a fixed payout fee, taken from your payout. Both are agreed with the organiser and shown to you in writing before the event, and every deduction is listed on your settlement statement.
                    </p>
                </div>
                <div>
                    <p className="text-[#00FF66] font-black uppercase tracking-wider mb-2">Organisers</p>
                    <p className="text-[#F2F2F2] text-2xl font-bold mb-2">Quoted per event</p>
                    <p className="text-[#B8B8B8] leading-relaxed">
                        Cards, help desk set-up and on-site support are quoted per event, based on expected attendance. You get a written quote and invoice before the event.
                    </p>
                </div>
            </div>
        </section>

        <section className="grid lg:grid-cols-2 gap-6 mb-12">
            <div className="border-2 border-[#16A349] p-6 md:p-8 bg-black">
                <h2 className="text-xl md:text-2xl text-[#00FF66] mb-4">How we keep payments safe</h2>
                <ul className="space-y-3">
                    {safeguards.map((point) => (
                        <li key={point} className="text-[#D7DBD7] leading-relaxed flex gap-3">
                            <span className="text-[#16A349] font-black" aria-hidden="true">→</span>
                            <span>{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="border-2 border-[#16A349] p-6 md:p-8 bg-black">
                <h2 className="text-xl md:text-2xl text-[#00FF66] mb-4">Your money</h2>
                <p className="text-[#D7DBD7] leading-relaxed mb-4">
                    Money you pay in is held for you through our licensed Nigerian payment partner, in naira. Unspent balances are always yours: card balances return to your wallet when the event closes, and you can ask us to send your wallet balance to your bank account at any time.
                </p>
                <p className="text-[#D7DBD7] leading-relaxed">
                    Read the <a href="/refunds" className="text-[#00FF66] underline underline-offset-4">Refund Policy</a> for timings and how to report a wrong charge, and the <a href="/privacy" className="text-[#00FF66] underline underline-offset-4">Privacy Policy</a> for what we record.
                </p>
            </div>
        </section>

        <section className="border-2 border-[#00FF66] p-6 md:p-8 bg-black">
            <h2 className="text-xl md:text-2xl text-[#F2F2F2] mb-3">Questions or a problem with a payment?</h2>
            <p className="text-[#D7DBD7] leading-relaxed">
                At the event, go to the help desk. After the event, email{" "}
                <a href={`mailto:${company.supportEmail}`} className="text-[#00FF66] underline underline-offset-4">
                    {company.supportEmail}
                </a>
                {company.phone ? ` or call ${company.phone}` : ""} with your wallet code or card number. Event payments is operated by {company.legalName} (RC {company.rcNumber}).
            </p>
        </section>
    </PageShell>
);

export default EventPayments;
