"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, CreditCard, Landmark, LoaderCircle, Lock, Upload, X } from "lucide-react";
import { site } from "@/lib/config";
import { sendEntryEmail, sendProofEmail } from "@/lib/email";
import { MiniPlate } from "./SampleReportCard";

/**
 * Order details modal shown after a registration is entered.
 * Two payment options (Sam, 2 Jan 2027 PKT):
 *  - Pay via Card £59: emails the entry via /api/order first (like
 *    RegDecode), then redirects to the checkout in lib/config.ts.
 *  - Pay via Bank Transfer £49.99 (15% off): shows the bank details
 *    from lib/config.ts; the customer sends transaction proof via
 *    /api/proof, emailed as an attachment to the same inbox the
 *    order entries go to.
 */
export default function OrderModal({
  reg,
  onClose,
}: {
  reg: string;
  onClose: () => void;
}) {
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [method, setMethod] = useState<"card" | "bank">("card");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofSent, setProofSent] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const displayReg = reg.length > 4 ? `${reg.slice(0, -3)} ${reg.slice(-3)}` : reg;
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    firstFieldRef.current?.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  function validateForm(): boolean {
    const yearNumber = Number(year);
    if (!model.trim()) { setError("Enter the vehicle model, e.g. Volkswagen Golf."); return false; }
    if (!/^\d{4}$/.test(year) || yearNumber < 1900 || yearNumber > currentYear + 1) {
      setError(`Enter a valid model year, e.g. ${currentYear - 4}.`); return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address — your report will be sent there."); return false;
    }
    if (!agreed) { setError("Please tick the box to confirm you accept the non-refundable policy."); return false; }
    return true;
  }

  async function sendProof() {
    if (submitting) return;
    if (!validateForm()) return;
    if (!proofFile) return setError("Please attach your transaction proof (screenshot or PDF) first.");
    setError("");
    setSubmitting(true);
    try {
      await sendProofEmail(
        { reg: displayReg, model: model.trim(), year, email: email.trim() },
        proofFile,
      );
      setSubmitting(false);
      setProofSent(true);
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "We could not send your proof. Please check your connection and try again.");
    }
  }

  async function buyNow(event: React.FormEvent) {
    event.preventDefault();
    if (submitting) return;

    if (!validateForm()) return;

    setError("");
    setSubmitting(true);
    try {
      await sendEntryEmail({
        reg: displayReg,
        model: model.trim(),
        year,
        email: email.trim(),
      });
      // Save the order so the thank-you page can auto-download the report.
      try {
        localStorage.setItem(
          "regverifyOrder",
          JSON.stringify({
            reg: displayReg,
            model: model.trim(),
            year,
            email: email.trim(),
          })
        );
      } catch {
        /* ignore */
      }
      // Entry email sent — now go to payment.
      if (site.checkoutUrl) {
        window.location.href = site.checkoutUrl;
        return;
      }
      setSubmitting(false);
      setSent(true);
    } catch (err) {
      setSubmitting(false);
      setError(err instanceof Error && err.message !== "Failed to fetch" ? err.message : "We could not submit your details. Please check your connection and try again.");
    }
  }

  return createPortal(
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-modal-title"
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="Close">
          <X size={20} aria-hidden="true" />
        </button>

        <span className="eyebrow">Full vehicle report</span>
        <h2 id="order-modal-title">Almost there — confirm the vehicle</h2>
        <p className="modal-partner">
          We&rsquo;re taking payment via our partner <strong>Epicvin</strong>.
        </p>
        <p className="modal-sub">
          You're checking <MiniPlate reg={displayReg} />. Add the vehicle
          details below so we can match the report to the right car.
        </p>

        <form onSubmit={buyNow} noValidate>
          <div className="field">
            <label htmlFor="order-model">Vehicle Model</label>
            <input
              id="order-model"
              ref={firstFieldRef}
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              placeholder="e.g. Volkswagen Golf"
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="order-year">Model Year</label>
            <input
              id="order-year"
              type="number"
              inputMode="numeric"
              min={1900}
              max={currentYear + 1}
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder={`e.g. ${currentYear - 4}`}
              autoComplete="off"
            />
          </div>

          <div className="field">
            <label htmlFor="order-email">Enter Your Email</label>
            <input
              id="order-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <small>Your report will be sent to this email address.</small>
          </div>

          <label className="checkbox-row" htmlFor="order-agree">
            <input
              id="order-agree"
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>
              I understand this is a digital vehicle report and payment is{" "}
              <b>non-refundable</b> once the report has been generated.
            </span>
          </label>

          {error && (
            <p className="plate-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" /> {error}
            </p>
          )}
          <div className="pay-options" role="radiogroup" aria-label="Payment method">
            <button
              type="button"
              role="radio"
              aria-checked={method === "card"}
              className={`pay-option${method === "card" ? " selected" : ""}`}
              onClick={() => setMethod("card")}
            >
              <CreditCard size={20} aria-hidden="true" />
              <span>Pay via Card</span>
              <strong>{site.reportPrice} GBP</strong>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={method === "bank"}
              className={`pay-option${method === "bank" ? " selected" : ""}`}
              onClick={() => setMethod("bank")}
            >
              <Landmark size={20} aria-hidden="true" />
              <span>Pay via Bank Transfer</span>
              <strong>{site.bankPrice} GBP</strong>
              <em className="pay-off">15% OFF</em>
            </button>
          </div>

          {method === "card" ? (
            <button className="btn btn-primary modal-buy" type="submit" disabled={submitting}>
              {submitting ? (
                <><LoaderCircle size={20} aria-hidden="true" className="spin" /> Submitting…</>
              ) : (
                <><CreditCard size={20} aria-hidden="true" /> Pay via Card — {site.reportPrice}</>
              )}
            </button>
          ) : (
            <div className="bank-panel">
              <p className="bank-intro">
                Transfer <strong>{site.bankPrice} GBP</strong> to the account below
                (15% off the card price). Please use your registration{" "}
                <strong>{displayReg}</strong> as the payment reference.
              </p>
              <dl className="bank-details">
                <div><dt>Beneficiary name</dt><dd>{site.bank.beneficiary}</dd></div>
                <div><dt>Bank name</dt><dd>{site.bank.bankName}</dd></div>
                <div><dt>Transfer type</dt><dd>{site.bank.transferType}</dd></div>
                <div><dt>Sort code</dt><dd>{site.bank.sortCode}</dd></div>
                <div><dt>Account number</dt><dd>{site.bank.accountNumber}</dd></div>
                <div><dt>IBAN</dt><dd>{site.bank.iban}</dd></div>
                <div><dt>BIC</dt><dd>{site.bank.bic}</dd></div>
                <div><dt>Bank address</dt><dd>{site.bank.bankAddress}</dd></div>
              </dl>
              <label className="proof-upload" htmlFor="order-proof">
                <Upload size={18} aria-hidden="true" />
                <span>{proofFile ? proofFile.name : "Attach transaction proof (screenshot or PDF)"}</span>
              </label>
              <input
                id="order-proof"
                type="file"
                accept="image/png,image/jpeg,image/webp,application/pdf"
                className="proof-input"
                onChange={(e) => setProofFile(e.target.files?.[0] ?? null)}
              />
              <button
                className="btn btn-primary modal-buy"
                type="button"
                disabled={submitting}
                onClick={sendProof}
              >
                {submitting ? (
                  <><LoaderCircle size={20} aria-hidden="true" className="spin" /> Sending…</>
                ) : (
                  <><Upload size={20} aria-hidden="true" /> Send Transaction Proof</>
                )}
              </button>
              {proofSent && (
                <p className="modal-notice" role="status">
                  Thanks — your transaction proof has been sent. Once we verify
                  your bank transfer, your report will be emailed to {email.trim()}.
                </p>
              )}
            </div>
          )}
          {sent && (
            <p className="modal-notice" role="status">
              Thanks — your details have been received. Checkout is not
              available right now, so no payment has been taken. We will
              email you at {email.trim()} once it is ready.
            </p>
          )}
          <p className="modal-secure">
            <Lock size={14} aria-hidden="true" /> Secure checkout via Payoneer · One-time payment
          </p>
        </form>
      </div>
    </div>,
    document.body
  );
}
