/**
 * Registered company details, shown in the footer and the policy pages.
 * Keep these identical to the CAC certificate and the Paystack application.
 */
export const company = {
    legalName: "Cracked Studios Limited",
    tradingName: "Cracked Studios",
    rcNumber: "9707544",
    incorporated: "23 July 2026",
    /** Registered address from the CAC status report. Fill in the street address. */
    address: "Kaduna, Nigeria",
    /** Business phone. Set to a number you answer, or leave null to hide it. */
    phone: null as string | null,
    supportEmail: "support@crackedstudios.xyz",
    /** Date the policy pages were last changed. */
    policiesUpdated: "7 December 2026",
};

export const legalLinks = [
    { label: "Terms of Service", href: "/terms" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Refund Policy", href: "/refunds" },
];
