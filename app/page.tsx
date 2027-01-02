import Link from "next/link";
import {
  BadgeCheck,
  BatteryCharging,
  CarFront,
  Check,
  ChevronDown,
  ClipboardList,
  Cog,
  Download,
  Eye,
  FileSearch,
  Fuel,
  Gauge,
  KeyRound,
  Lock,
  Scale,
  ShieldCheck,
  Star,
  Timer,
  Weight,
  Wrench,
} from "lucide-react";
import PlateForm from "@/components/PlateForm";
import ProofSentBanner from "@/components/ProofSentBanner";

/**
 * RegVerify homepage — layout, fonts and colours follow Sam's
 * home.hpicheck.com full-page screenshot (31 Dec 2026): dark hero,
 * purple section headings on light grey/white bands, review-style
 * cards, repeated centred reg boxes, 3x3 included tiles, why-check
 * columns, expert-insight split, how-it-works cards, why-choose
 * columns. All copy, branding and report contents are RegVerify's
 * own — no HPI text, reviews, guarantees or trademarks.
 */

const reviewCards = [
  {
    name: "Know before you commit",
    headline: "The exact variant, confirmed",
    body: "Trim levels and engine variants change insurance, parts and value. Your report confirms the exact make, model and variant recorded for the registration — before you pay a deposit.",
  },
  {
    name: "No nasty surprises",
    headline: "Engine and fuel type, in black and white",
    body: "Petrol, diesel, hybrid or fully electric — the report states the engine and fuel type clearly, so the car you think you're buying is the car you actually get.",
  },
  {
    name: "Simple and straightforward",
    headline: "One registration is all you need",
    body: "Enter the number plate, confirm the vehicle details, and your downloadable report is generated in minutes. No account, no subscription, no jargon.",
  },
  {
    name: "Confidence to purchase",
    headline: "Gearbox, weight and doors included",
    body: "Manual or automatic, how many gears, the recorded weight and door count — the practical details that affect running costs and everyday use, in one report.",
  },
];

const includedTiles = [
  { icon: BatteryCharging, label: "Engine Type — Hybrid or Electric" },
  { icon: Cog, label: "Gearbox & Transmission" },
  { icon: CarFront, label: "Make & Model Details" },
  { icon: Weight, label: "Vehicle Weight" },
  { icon: KeyRound, label: "Number of Doors" },
  { icon: Fuel, label: "Fuel Type" },
  { icon: ClipboardList, label: "Technical Specifications" },
  { icon: Download, label: "Downloadable Report" },
  { icon: FileSearch, label: "Sample Report Available" },
];

const whyColumns = [
  {
    icon: Eye,
    title: "Reveal what the advert doesn't say",
    body: "Adverts list the highlights. Your report confirms the recorded engine, gearbox and variant, so nothing important is left to guesswork.",
  },
  {
    icon: BadgeCheck,
    title: "Make sure it's the right car",
    body: "The exact make, model and variant matters for insurance quotes, parts and resale value. Confirm it from the registration first.",
  },
  {
    icon: Gauge,
    title: "Check the running costs",
    body: "Fuel type and engine size decide what the car costs to run. Know whether it's petrol, diesel, hybrid or electric before you commit.",
  },
  {
    icon: Wrench,
    title: "Know which gearbox is fitted",
    body: "Manual or automatic, and how many gears — confirmed in the report, so there are no surprises on the test drive.",
  },
  {
    icon: Scale,
    title: "Weight and doors, recorded",
    body: "Recorded vehicle weight and door count, useful for insurance, towing limits and everyday practicality.",
  },
];

const steps = [
  {
    icon: CarFront,
    body: "1. Enter the registration number so we can identify the vehicle.",
  },
  {
    icon: ClipboardList,
    body: "2. Confirm the vehicle model, year and your email address.",
  },
  {
    icon: FileSearch,
    body: "3. Get your RegVerify report to reveal the vehicle's full details.",
  },
  {
    icon: ShieldCheck,
    body: "Keep the downloadable report for insurance, selling, or your own records.",
  },
];

const whyChoose = [
  {
    title: "Independent and clear:",
    body: "RegVerify is an independent UK service. One report, one clear price, and the details presented in plain English — no subscription and no hidden fees.",
  },
  {
    title: "Built around the registration:",
    body: "Everything starts from the number plate. Enter the reg, confirm the vehicle, and the report is generated for that exact car.",
  },
  {
    title: "See before you pay:",
    body: "Read the free sample report first — it shows exactly what the full report contains, so you know what you're getting before you spend anything.",
  },
  {
    title: "Support when you need it:",
    body: "Questions about your report? Contact us with your registration and order reference and we'll look into it for you.",
  },
];

function RegBox({ id, note }: { id: string; note?: string }) {
  return (
    <div className="regbox-center">
      <PlateForm id={id} buttonLabel="GO" note={note} />
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <ProofSentBanner />
      {/* ---------- Hero ---------- */}
      <section className="hero" id="check">
        <div className="wrap hero-center">
          <h1>Get a full vehicle check for your car today</h1>
          <p className="hero-lede">
            Buying a car with a hidden past wastes your time and money. Get
            peace of mind with a comprehensive vehicle report you can trust
            — verified by registration number with RegVerify.
          </p>

          <PlateForm
            id="hero-reg"
            buttonLabel="GO"
            note="For security and to prevent fraud, only the vehicle's registered owner can buy a report."
          />

          <div className="hero-points">
            <span><Check size={18} aria-hidden="true" /> Sample report available</span>
            <span><Timer size={18} aria-hidden="true" /> Report in minutes</span>
            <span><Lock size={18} aria-hidden="true" /> No account needed</span>
          </div>
          <p className="hero-official">
            Run your RegVerify check. Know your car&apos;s full details.
          </p>
          <a className="find-more" href="#reviews">
            Find Out More
            <ChevronDown size={18} aria-hidden="true" />
          </a>
        </div>
        <div className="hero-wave" aria-hidden="true" />
      </section>

      {/* ---------- Review-style cards ---------- */}
      <section className="band band-grey" id="reviews">
        <div className="wrap">
          <h2 className="band-title">Why Drivers Check With RegVerify</h2>
          <div className="review-grid">
            {reviewCards.map((card) => (
              <article className="review-card" key={card.name}>
                <h3>{card.name}</h3>
                <p className="stars" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </p>
                <p className="review-headline">{card.headline}</p>
                <p className="review-body">{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Buy with confidence ---------- */}
      <section className="band band-grey band-tight">
        <div className="wrap center-col">
          <h2 className="band-title">
            Get a full RegVerify check today and buy with confidence
          </h2>
          <p className="band-text">
            Don&apos;t gamble with your next car purchase. Confirm the engine,
            gearbox, make, model, weight, doors and fuel type before you
            commit to anything. Enter the reg below and make your next
            purchase smooth, safe and informed.
          </p>
          <RegBox id="confidence-reg" />
        </div>
      </section>

      {/* ---------- What is a RegVerify check? ---------- */}
      <section className="band band-white">
        <div className="wrap split-media">
          <div>
            <h2 className="band-title left">What is a RegVerify check?</h2>
            <p className="band-text left">
              A RegVerify check is a comprehensive vehicle details report
              built from the registration number. It confirms the exact
              make, model and variant, the engine and fuel type, the
              gearbox and transmission, the recorded weight and number of
              doors, and the available technical specifications.
            </p>
            <p className="band-text left">
              Whether you are buying, selling or insuring, knowing exactly
              what the vehicle is helps you avoid costly mistakes and
              price the car correctly.
            </p>
            <p className="band-text left">
              <strong>Enter your car registration below.</strong>
            </p>
            <div className="regbox-left">
              <PlateForm id="whatis-reg" buttonLabel="GO" />
            </div>
          </div>
          <img
            className="media-img"
            src="/what-is-check.webp"
            alt="Driver checking a vehicle report on a tablet at home"
            loading="lazy"
          />
        </div>
      </section>

      {/* ---------- What's included ---------- */}
      <section className="band band-grey" id="what-we-check">
        <div className="wrap">
          <h2 className="band-title">
            What&apos;s Included in a RegVerify Vehicle Report
          </h2>
          <p className="included-badge">
            <span className="included-badge-brand">RegVerify</span>
            <span>Included with every check</span>
          </p>
          <p className="band-text center">
            Check out our <Link href="/sample-report">sample report</Link> to
            see everything that&apos;s included.
          </p>
          <div className="tile-grid">
            {includedTiles.map(({ icon: Icon, label }) => (
              <div className="tile" key={label}>
                <Icon size={42} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Trusted / price ---------- */}
      <section className="band band-white">
        <div className="wrap prose-wide">
          <h2 className="band-title">
            Get a Trusted Vehicle Check — Protect Your Car Purchase
          </h2>
          <p className="band-text center">
            <strong>Avoid costly mistakes</strong> — confirm the details
            before you buy.
          </p>
          <p className="band-text left">
            The full RegVerify report is just <strong>£59 one-time</strong>,
            giving you complete peace of mind when purchasing a used car.
            Your report covers the key recorded details, including:
          </p>
          <ul className="tick-col">
            <li><Check size={17} aria-hidden="true" /> Engine type — hybrid or electric</li>
            <li><Check size={17} aria-hidden="true" /> Gearbox &amp; transmission</li>
            <li><Check size={17} aria-hidden="true" /> Make &amp; model details</li>
            <li><Check size={17} aria-hidden="true" /> Vehicle weight &amp; number of doors</li>
            <li><Check size={17} aria-hidden="true" /> Fuel type &amp; technical specifications</li>
          </ul>
          <p className="band-text left">
            With the details confirmed up front, you can buy with confidence
            and protect your money from expensive surprises. No subscription,
            no hidden fees — one report for one vehicle, downloadable and
            yours to keep for insurance, selling, or your own records.
          </p>
          <p className="band-text left">
            Not sure yet? Read the{" "}
            <Link href="/sample-report">free sample report</Link> first, or
            see <Link href="/pricing">pricing</Link> for exactly what the
            full report includes.
          </p>
        </div>
      </section>

      {/* ---------- Why get a check ---------- */}
      <section className="band band-grey">
        <div className="wrap">
          <h2 className="band-title">Why Should I Get a Vehicle Check?</h2>
          <div className="why-grid">
            {whyColumns.map(({ icon: Icon, title, body }) => (
              <div className="why-col" key={title}>
                <Icon size={34} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <p className="band-text center">
            Make sure your next purchase is smooth, safe and informed. Run
            your RegVerify check below now!
          </p>
          <RegBox id="why-reg" />
        </div>
      </section>

      {/* ---------- Expert insight ---------- */}
      <section className="band band-white">
        <div className="wrap">
          <h2 className="band-title">Trusted Expert Insight</h2>
          <div className="split-media">
            <figure className="quote-card">
              <figcaption>
                <strong>The RegVerify Team</strong>
                <span>UK vehicle checks by registration number</span>
              </figcaption>
              <blockquote>
                Without checking first, you are essentially guessing what a
                car really is — which engine it has, which gearbox is
                fitted, even which exact variant you are paying for. A
                two-minute check from the registration number turns that
                guess into a confirmed set of details, and that is how you
                make sure your next car is worth your money.
              </blockquote>
            </figure>
            <img
              className="media-img"
              src="/family-car.webp"
              alt="Family loading luggage into their car"
              loading="lazy"
            />
          </div>
          <RegBox id="expert-reg" />
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="band band-grey">
        <div className="wrap">
          <h2 className="band-title">How Does a RegVerify Check Work?</h2>
          <div className="steps-grid">
            {steps.map(({ icon: Icon, body }) => (
              <div className="step-card" key={body}>
                <span className="step-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <Icon size={52} aria-hidden="true" className="step-big" />
                <p>{body}</p>
              </div>
            ))}
          </div>
          <RegBox id="how-reg" />
          <div className="pill-row">
            <Link className="btn btn-primary pill-btn" href="/sample-report">
              See the Sample Report
            </Link>
            <Link className="btn btn-primary pill-btn" href="/pricing">
              View Pricing — £59 One-Time
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Why choose ---------- */}
      <section className="band band-white">
        <div className="wrap">
          <h2 className="band-title">Why choose RegVerify?</h2>
          <div className="choose-grid">
            {whyChoose.map((col) => (
              <div className="choose-col" key={col.title}>
                <h3>{col.title}</h3>
                <p>{col.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
