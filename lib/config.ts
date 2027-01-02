/**
 * RegVerify site configuration.
 *
 * New Next.js site for regverify.site (Sam, 31 Dec 2026), HPI Check
 * (home.hpicheck.com) used as the theme/UI reference: deep navy hero,
 * yellow registration plate, green call-to-action, white report card.
 * Branding, copy and logo are RegVerify's own.
 *
 * Price £59 one-time (Sam, 2 Jan 2027 PKT). Checkout is Sam's Payoneer
 * payment-request link (payee "Syed Noor Muhammed", £59.99 GBP for
 * "Digital report", due 7 Jan 2027, RegVerify only — replaced the
 * shared EpicVin link on 2 Jan 2027 PKT), and the modal carries the
 * line "We're taking payment via our partner Epicvin."
 * Freemius product 41026 / plan 71533 (£25) was the checkout before this;
 * restore it (and rate £25) only when Sam says so. Payoneer has no
 * auto-redirect to /thank-you, so customers must return to the site
 * themselves for the auto report download. Buy Now first emails the
 * entry form via /api/order (like RegXtract/RegDecode), then redirects.
 *
 * Contact email defaults to support@regverify.site (mailbox not verified);
 * override with NEXT_PUBLIC_CONTACT_EMAIL.
 *
 * Order-entry emails are sent by /api/order via Gmail SMTP using env vars
 * GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_EMAIL_TO (set them in Vercel —
 * never commit secret values to this repo).
 * /check shows a locked preview of the report contents.
 *
 * Thank-you auto-download reuses the EpicVin report API with
 * brandName "RegVerify"; a RegVerify branding branch still needs to be
 * added to that API (on Sam's go-ahead) for the PDF logo/filename and
 * download-notify email to carry RegVerify branding.
 */
export const site = {
  name: "RegVerify",
  domain: "regverify.site",
  url: "https://regverify.site",
  tagline: "UK vehicle history checks by registration number",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@regverify.site",
  checkoutUrl: (process.env.NEXT_PUBLIC_CHECKOUT_URL ||
    "https://link.payoneer.com/Token?t=1CE027BD92C44B259F6E7038F69CE007&src=mobileLink") as string | null,
  reportPrice: "£59",
  bankPrice: "£49.99",
  bank: {
    bankName: "Citibank",
    transferType: "Local transfer",
    bankAddress: "Canada Square, Canary Wharf London, E14 5LB United Kingdom",
    sortCode: "185008",
    iban: "GB15CITI18500857254776",
    bic: "CITIGB2L",
    accountNumber: "57254776",
    beneficiary: "Epicvin pro",
  },
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£59" as string | null,
    unit: "one vehicle",
    blurb: "The complete vehicle details report for your own car — engine, gearbox, make, model and full technical specifications.",
    features: [
      "Engine type — hybrid or electric",
      "Gearbox & transmission",
      "Make & model details",
      "Vehicle weight & number of doors",
      "Fuel type",
      "Available technical specifications",
      "Downloadable report",
    ],
    cta: "Get the full report",
    featured: true,
  },
];
