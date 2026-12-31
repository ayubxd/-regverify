/**
 * RegVerify site configuration.
 *
 * New Next.js site for regverify.site (Sam, 31 Dec 2026), HPI Check
 * (home.hpicheck.com) used as the theme/UI reference: deep navy hero,
 * yellow registration plate, green call-to-action, white report card.
 * Branding, copy and logo are RegVerify's own.
 *
 * Price £55 shown as the starting rate (same starting point as the other
 * sites) — Sam to confirm/change once the checkout link is supplied, so
 * the site price and checkout total match.
 *
 * Checkout: not connected yet. Sam has not given a RegVerify payment
 * link, and no other site's link is reused here, so Buy Now submits
 * nothing until a link is set. Set NEXT_PUBLIC_CHECKOUT_URL in Vercel
 * (or replace the null below) when Sam supplies it. Buy Now first emails
 * the entry form via /api/order (like RegXtract/RegDecode), then
 * redirects to the checkout.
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
  checkoutUrl: (process.env.NEXT_PUBLIC_CHECKOUT_URL || null) as string | null,
  reportPrice: "£55",
};

export const plans = [
  {
    id: "full",
    name: "Full report",
    price: "£55" as string | null,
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
