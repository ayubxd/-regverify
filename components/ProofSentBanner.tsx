"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

/** Shown when FormSubmit returns the customer to /?proof=sent. */
export default function ProofSentBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("proof") === "sent") {
      setShow(true);
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);
  if (!show) return null;
  return (
    <div className="proof-sent-banner" role="status">
      <CheckCircle2 size={20} />
      <p>
        <strong>Transaction proof sent.</strong> Once we verify your bank
        transfer, your report will be emailed to the address you entered.
      </p>
      <button type="button" aria-label="Dismiss" onClick={() => setShow(false)}>
        <X size={16} />
      </button>
    </div>
  );
}
