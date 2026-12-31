"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

/** RegVerify logo — shield + tick mark (31 Dec 2026), HPI-style navy/green/yellow theme. */
export function LogoMark({ size = 42 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 68 68"
      aria-hidden="true"
      style={{ flexShrink: 0, display: "block" }}
    >
      <defs>
        <linearGradient id="regverify-logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#06407e" />
          <stop offset="1" stopColor="#03224f" />
        </linearGradient>
      </defs>
      <rect width="68" height="68" rx="16" fill="url(#regverify-logo-bg)" />
      <path
        d="M34 12 L50 18 V33 C50 44 43 51 34 55 C25 51 18 44 18 33 V18 Z"
        fill="rgba(255,255,255,0.08)"
        stroke="#ffffff"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M25 33 L31.5 39.5 L43 26"
        fill="none"
        stroke="#22c55e"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="52" r="4" fill="#ffd500" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="RegVerify home">
      <LogoMark />
      <span>
        <span className="logo-word">
          Reg<span className="x">Verify</span>
        </span>
        <span className="logo-sub">UK Car Checks</span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span>
            <b>Buying a used car?</b> Check its history before you pay a deposit.
          </span>
          <span>regverify.site</span>
        </div>
      </div>
      <header className="header">
        <div className="wrap">
          <Logo />
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`nav${open ? " open" : ""}`} aria-label="Main">
            <Link href="/#what-we-check" onClick={close}>What we check</Link>
            <Link href="/sample-report" onClick={close}>Sample report</Link>
            <Link href="/pricing" onClick={close}>Pricing</Link>
            <Link href="/faq" onClick={close}>FAQ</Link>
            <Link href="/contact" onClick={close}>Contact</Link>
            <Link className="btn btn-primary btn-sm" href="/#check" onClick={close}>
              Check a car
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
