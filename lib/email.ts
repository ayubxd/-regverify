/**
 * Email without Vercel env vars (Sam, 2 Jan 2027 PKT: nothing can be
 * added on Vercel right now).
 *
 * Entry emails go through Web3Forms using the same public access key
 * EpicVin Pro already uses in its client JS, so they land in the same
 * inbox (car.check.store@gmail.com). Bank-transfer proof goes via
 * EpicVin Pro's server (see sendProofEmail below). The /api/order and
 * /api/proof Gmail routes remain for if/when Sam sets the Gmail env
 * vars in Vercel later.
 */

const WEB3FORMS_ACCESS_KEY = "b396a128-42aa-46b7-8925-4cbd91f02d4e";
export const NOTIFY_EMAIL = "car.check.store@gmail.com";

export type OrderEntry = {
  reg: string;
  model: string;
  year: string;
  email: string;
};

export async function sendEntryEmail(entry: OrderEntry): Promise<void> {
  const form = new FormData();
  form.append("access_key", WEB3FORMS_ACCESS_KEY);
  form.append("subject", `New RegVerify order — ${entry.reg} (${entry.model}, ${entry.year})`);
  form.append("from_name", "RegVerify Orders");
  form.append("replyto", entry.email);
  form.append(
    "message",
    [
      "New RegVerify order entry (Pay via Card £59)",
      "",
      `Registration Number: ${entry.reg}`,
      `Vehicle Model: ${entry.model}`,
      `Model Year: ${entry.year}`,
      `Customer Email: ${entry.email}`,
      "Non-refundable policy accepted: Yes",
      `Submitted: ${new Date().toLocaleString("en-GB", { timeZone: "Europe/London" })} (UK time)`,
      "",
      "Customer is being redirected to checkout to pay.",
    ].join("\n"),
  );
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: form,
  });
  const result = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!response.ok || !result?.success) {
    throw new Error(result?.message || "We could not submit your details. Please try again.");
  }
}

/**
 * Proof email via EpicVin Pro's server (2 Jan 2027 PKT jugar):
 * FormSubmit's domain went offline (registrar hold since 30 Dec
 * 2026) and RegVerify cannot take Gmail env vars right now, so the
 * proof posts to epicvinpro.store's /api/proof-email, which emails
 * it as an attachment to car.check.store@gmail.com using that
 * project's existing Gmail env vars. File cap 3 MB (server limit).
 */
const PROOF_ENDPOINT = "https://www.epicvinpro.store/api/proof-email";

export async function sendProofEmail(entry: OrderEntry, proof: File): Promise<void> {
  if (proof.size > 3 * 1024 * 1024) {
    throw new Error("Proof file is too large — please keep it under 3 MB.");
  }
  const proofBase64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1] || "");
    reader.onerror = () => reject(new Error("Could not read the proof file."));
    reader.readAsDataURL(proof);
  });
  const response = await fetch(PROOF_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      brand: "RegVerify",
      reg: entry.reg,
      model: entry.model,
      year: entry.year,
      email: entry.email,
      amount: "£49.99",
      proofName: proof.name,
      proofType: proof.type,
      proofBase64,
    }),
  });
  const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
  if (!response.ok || !result?.ok) {
    throw new Error(
      result?.error ||
        "We could not send your proof. Please email it to " + NOTIFY_EMAIL + " with your registration number.",
    );
  }
}
