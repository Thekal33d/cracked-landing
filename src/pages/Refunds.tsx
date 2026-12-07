import PageShell, { PolicyHeader } from "../components/PageShell";
import { company } from "../data/company";

const Refunds = () => (
    <PageShell title="Refund Policy">
        <PolicyHeader
            title="Refund Policy"
            updated={company.policiesUpdated}
            intro={
                <p>
                    How you get money back from {company.legalName}: unspent event balances, charges made in error, and payments for our services.
                </p>
            }
        />

        <article className="prose-policy max-w-3xl">
            <h2>1. Event payments: unspent balances</h2>
            <h3>Money left on your card</h3>
            <p>
                When an event closes, we settle it and return any balance left on your card to your wallet. This normally happens within <strong>3 business days</strong> of the event closing. You do not need to ask for it.
            </p>
            <h3>Money in your wallet</h3>
            <p>
                Your wallet balance is yours. To withdraw it, email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> with your wallet code and the Nigerian bank account you want it sent to. The account must be in the same name as the wallet. We confirm the account name with your bank and send the money within <strong>5 business days</strong> of receiving your request.
            </p>
            <p>We do not charge for refunds or withdrawals. Your own bank may charge its usual fees for transfers you make into your wallet.</p>

            <h2>2. Event payments: a wrong charge</h2>
            <p>If a vendor charged you the wrong amount, charged you twice, or charged you for something you did not get:</p>
            <ol>
                <li>Tell the vendor or the help desk at the event, if you can. Many mistakes can be fixed there.</li>
                <li>
                    Otherwise, email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> within <strong>14 days</strong> of the event. Include your wallet code or card number, the vendor, the amount and the approximate time.
                </li>
            </ol>
            <p>
                Every card payment is signed by the card and recorded on our server, so we can see exactly what was charged, when and by which vendor. If the charge was made in error, we credit the amount back to your wallet within <strong>5 business days</strong> of confirming it and take it from that vendor's payout.
            </p>
            <p>
                The quality of goods and services sold at an event is the vendor's responsibility. If you are unhappy with what you bought, raise it with the vendor first; we will help you contact them and share the payment record.
            </p>

            <h2>3. Lost or damaged cards</h2>
            <p>
                Report a lost or damaged card to the help desk straight away. Card payments work without internet, so a card works like cash: we cannot stop a lost card being used before you report it, and we cannot refund payments made with it before then.
            </p>
            <p>
                Money that is still in your wallet is not affected by a lost card. For a damaged card, we use the last balance our server recorded for it and return that balance to your wallet when the event is settled.
            </p>

            <h2>4. Vendors</h2>
            <p>
                Vendor payouts are calculated after the event closes and listed on a settlement statement: gross sales, commission, payout fee and the amount paid. If you think your statement is wrong, email us within <strong>14 days</strong> of receiving it and we will review the payment records with you.
            </p>

            <h2>5. Software and development services</h2>
            <p>
                Client projects are billed against milestones in a written agreement. If you cancel before work on a milestone has started, we refund what you paid for that milestone in full. Work that has been delivered and accepted is not refundable. Anything else is handled as set out in your agreement.
            </p>

            <h2>6. Our other products</h2>
            <p>
                Some Cracked Studios products, such as our games and wallet-based apps, have their own terms and are paid for inside those products. Their refund terms are shown in the product itself. Contact us if you are unsure which applies.
            </p>

            <h2>7. How refunds are paid</h2>
            <p>
                Refunds go back to your wallet or to a Nigerian bank account in your name. We do not pay refunds in cash or to third parties. If a refund is late, email us and we will tell you where it is.
            </p>

            <h2>8. Contact</h2>
            <p>
                {company.legalName}, RC {company.rcNumber}, {company.address}.<br />
                Email: <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>
                {company.phone ? <><br />Phone: {company.phone}</> : null}
            </p>
            <p>
                See also our <a href="/terms">Terms of Service</a> and <a href="/privacy">Privacy Policy</a>.
            </p>
        </article>
    </PageShell>
);

export default Refunds;
