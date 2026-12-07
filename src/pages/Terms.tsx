import PageShell, { PolicyHeader } from "../components/PageShell";
import { company } from "../data/company";

const Terms = () => (
    <PageShell title="Terms of Service">
        <PolicyHeader
            title="Terms of Service"
            updated={company.policiesUpdated}
            intro={
                <p>
                    These terms apply when you use this website, our event payments service or our software services. By using them you agree to these terms.
                </p>
            }
        />

        <article className="prose-policy max-w-3xl">
            <h2>1. About us</h2>
            <p>
                The services are provided by {company.legalName}, a private company limited by shares registered in Nigeria under the Companies and Allied Matters Act 2020 (RC {company.rcNumber}), {company.address}. "We" and "us" mean {company.legalName}.
            </p>

            <h2>2. What we offer</h2>
            <ul>
                <li><strong>Event payments</strong>: wallets, reusable payment cards and vendor payment apps for events, with settlement and payouts to vendors. See <a href="/event-payments">Event Payments</a>.</li>
                <li><strong>Software services</strong>: product development, commercial software, integrations and related work for clients, under a written agreement.</li>
                <li><strong>Our own products</strong>: games and apps listed on this site. Each has its own terms, shown in the product, and those terms apply to it instead of section 3.</li>
            </ul>

            <h2>3. Event payments</h2>
            <h3>Wallets and cards</h3>
            <ul>
                <li>You can pay naira into your wallet by bank transfer and load it onto a card at the event's help desk.</li>
                <li>A wallet is not a bank account or a savings product. It does not earn interest.</li>
                <li>Card payments work without internet, so treat your card like cash and keep it safe. See the <a href="/refunds">Refund Policy</a> for lost and damaged cards.</li>
                <li>Cards stay our property and may be collected or reused after the event. The balance on them is yours.</li>
                <li>Unspent card balances return to your wallet when the event closes. You can withdraw your wallet balance to a Nigerian bank account in your name.</li>
            </ul>
            <h3>Vendors</h3>
            <ul>
                <li>Vendors are responsible for the goods and services they sell, their prices and their own taxes.</li>
                <li>We pay each vendor's sales, minus the commission and payout fee agreed for the event, to the bank account they registered with us, after the event closes.</li>
                <li>We may hold back payment for a sale that is under dispute or that our checks flag, until it is resolved.</li>
                <li>Vendors must keep registered phones secure and tell us at once if one is lost, so we can disable it.</li>
            </ul>
            <h3>Organisers</h3>
            <p>Our arrangements with event organisers, including fees, are set out in a written agreement for each event.</p>

            <h2>4. Acceptable use</h2>
            <p>You must not:</p>
            <ul>
                <li>tamper with, copy or try to break the security of cards, phones or our systems;</li>
                <li>use the service for fraud, money laundering or any purpose that is unlawful in Nigeria;</li>
                <li>use someone else's wallet, card or bank account without their permission.</li>
            </ul>
            <p>We may suspend a wallet, card or vendor account where we reasonably suspect misuse, and we may report it to the authorities.</p>

            <h2>5. Fees</h2>
            <p>
                Attendees pay no fees to us. Vendor and organiser fees are listed on the <a href="/event-payments#pricing">pricing section</a> and confirmed in writing before each event. Fees for software services are set out in the client's agreement.
            </p>

            <h2>6. Our responsibility</h2>
            <p>
                We provide the services with reasonable care and skill. We are not responsible for losses caused by events outside our reasonable control, such as bank or network outages, or for the goods and services sold by vendors. Where we are responsible, our liability for any claim is limited to the amount of money involved in the transaction concerned, except where Nigerian law does not allow that limit.
            </p>

            <h2>7. Complaints</h2>
            <p>
                Email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>. We acknowledge complaints within 2 business days and aim to resolve them within 14 days.
            </p>

            <h2>8. Changes and governing law</h2>
            <p>
                We may update these terms and will change the date at the top of the page when we do. These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria have jurisdiction over any dispute.
            </p>

            <p>
                See also our <a href="/privacy">Privacy Policy</a> and <a href="/refunds">Refund Policy</a>.
            </p>
        </article>
    </PageShell>
);

export default Terms;
