import PageShell, { PolicyHeader } from "../components/PageShell";
import { company } from "../data/company";

const Privacy = () => (
    <PageShell title="Privacy Policy">
        <PolicyHeader
            title="Privacy Policy"
            updated={company.policiesUpdated}
            intro={
                <p>
                    What personal data {company.legalName} collects, why, who we share it with and the rights you have under the Nigeria Data Protection Act 2023.
                </p>
            }
        />

        <article className="prose-policy max-w-3xl">
            <h2>1. Who we are</h2>
            <p>
                {company.legalName} (RC {company.rcNumber}), {company.address}, is the data controller for the personal data described here. Contact us about privacy at <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a>.
            </p>
            <p>This policy covers this website, our event payments service and our client services. Some of our other products have their own privacy notices, which are shown in those products.</p>

            <h2>2. What we collect</h2>
            <h3>Event attendees</h3>
            <ul>
                <li>Your name and, if you give it, your phone number.</li>
                <li>Your wallet code, the bank account number assigned to your wallet, and your wallet balance.</li>
                <li>Details of transfers into your wallet, including the sending bank and account name, as reported by the bank.</li>
                <li>Your card's serial number and every load and payment made with it: amount, time, vendor and balance.</li>
                <li>The bank account you ask us to send a withdrawal to.</li>
            </ul>
            <h3>Vendors and organisers</h3>
            <ul>
                <li>Business or trading name, contact name, phone number and email.</li>
                <li>Bank account details for payouts, and the account name your bank confirms.</li>
                <li>Sales records, settlement statements and payouts.</li>
                <li>Basic details of the phones registered to take payments.</li>
            </ul>
            <h3>Clients and website visitors</h3>
            <ul>
                <li>What you send us by email or the contact form: name, email, company and project details.</li>
                <li>Standard server logs, such as IP address and browser type, kept for security. We do not use advertising trackers on this site.</li>
            </ul>

            <h2>3. Why we use it</h2>
            <ul>
                <li><strong>To provide the service</strong>: open wallets, load cards, process payments, settle with vendors and send refunds and payouts.</li>
                <li><strong>To prevent fraud and errors</strong>: check card signatures, detect altered or duplicated payments and resolve disputes.</li>
                <li><strong>To meet legal duties</strong>: keep financial records and respond to lawful requests from regulators and law enforcement.</li>
                <li><strong>To support you</strong>: answer questions and fix problems.</li>
            </ul>
            <p>
                We rely on performing our contract with you, our legal obligations and our legitimate interest in preventing fraud. We do not sell your data, and we do not use it for advertising.
            </p>

            <h2>4. Who we share it with</h2>
            <ul>
                <li><strong>Licensed payment and banking partners</strong> that provide wallet accounts, receive transfers and send payouts and refunds.</li>
                <li><strong>Event organisers</strong> receive sales and settlement totals per vendor. They do not receive attendees' personal details unless you give them to the organiser yourself.</li>
                <li><strong>Vendors</strong> see the amount and time of payments made to them, not your name or wallet details.</li>
                <li><strong>Hosting providers</strong> that run our servers, under contracts that require them to protect the data.</li>
                <li><strong>Authorities</strong>, when Nigerian law requires it.</li>
            </ul>
            <p>Some providers may store data outside Nigeria. When they do, we use providers that apply protections consistent with the Nigeria Data Protection Act.</p>

            <h2>5. How long we keep it</h2>
            <p>
                We keep payment and settlement records for as long as Nigerian law requires us to keep financial records, currently up to 6 years. We keep other personal data only while you use our services, and for up to 12 months afterwards to handle questions and disputes. We then delete or anonymise it.
            </p>

            <h2>6. How we protect it</h2>
            <p>
                Access to personal data is limited to staff who need it. Connections to our servers are encrypted. Each payment card has its own security keys, and device logins are stored only as secure hashes.
            </p>

            <h2>7. Your rights</h2>
            <p>Under the Nigeria Data Protection Act 2023 you can ask us to:</p>
            <ul>
                <li>give you a copy of your personal data;</li>
                <li>correct data that is wrong;</li>
                <li>delete your data, where we are not legally required to keep it;</li>
                <li>stop or limit how we use it, or move it to another provider.</li>
            </ul>
            <p>
                Email <a href={`mailto:${company.supportEmail}`}>{company.supportEmail}</a> and we will reply within 30 days. If you are not satisfied, you can complain to the Nigeria Data Protection Commission (NDPC).
            </p>

            <h2>8. Changes</h2>
            <p>We will update the date at the top of this page when we change this policy, and tell active users about significant changes.</p>
        </article>
    </PageShell>
);

export default Privacy;
