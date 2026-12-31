# RegVerify — regverify.site

Next.js 15 UK vehicle history check site. Theme/UI reference: HPI Check
(https://www.home.hpicheck.com/) homepage screenshot from Sam — dark
translucent header, full-bleed dark tech hero image (public/hero-bg.webp,
generated for RegVerify), centred headline, centred reg box (yellow UK
segment + white input + purple GO button), then the full-page section
flow from Sam's screenshot: review-style cards, buy-with-confidence,
what-is-a-check split with image, 3x3 what's-included tiles, trusted/
price band, why-check 5 columns, expert-insight split, how-it-works
cards, why-choose columns, dark slate footer; Open Sans throughout,
purple (#5e2b97) section headings. Deliberately different from
RegDecode's light left-aligned layout. Branding, copy and logo are
RegVerify's own. Built 31 Dec 2026 and pushed to ayubxd/-regverify
(main, ayubxd author); Vercel import + regverify.site domain pending Sam.

Pages: home, /check (locked preview), /sample-report, /pricing, /faq,
/contact, /terms, /privacy, /thank-you (auto report download).

## Still to connect (Sam)
1. **Checkout** — no payment link given yet, and no other site's link is
   reused. Buy Now submits nothing until `NEXT_PUBLIC_CHECKOUT_URL` is
   set in Vercel (or the null in `lib/config.ts` is replaced). Site rate
   is £55 as a starting point — confirm it matches the checkout total.
   Redirect Checkout should point to https://regverify.site/thank-you.
2. **Order-entry email** — set `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
   `NOTIFY_EMAIL_TO` in the Vercel project env (never in chat/repo).
   Buy Now emails the entry form via /api/order, then redirects to checkout.
3. **PDF branding** — thank-you auto-download reuses the EpicVin report
   API with brandName "RegVerify"; a RegVerify branch needs adding to
   that API (generate-report + notify-download) for the PDF logo,
   filename and notify email to carry RegVerify branding.
4. **Contact email** — defaults to support@regverify.site (mailbox
   unverified); override with `NEXT_PUBLIC_CONTACT_EMAIL`.
5. **Checkout CSS** — `public/freemius-checkout.css` (same Stripe-style
   CSS as RegXtract/RegDecode) will be live at
   https://www.regverify.site/freemius-checkout.css once deployed; paste
   that URL into the Freemius product's Custom Checkout CSS field.

## Run
```bash
npm install
npm run dev    # local
npm run build  # production build check
```
