/**
 * Email without Vercel env vars (Sam, 2 Jan 2027 PKT: nothing can be
 * added on Vercel right now).
 *
 * Entry emails go through Web3Forms using the same public access key
 * EpicVin Pro already uses in its client JS, so they land in the same
 * inbox (car.check.store@gmail.com). Web3Forms free plan has no file
 * attachments, so bank-transfer proof goes through FormSubmit's free
 * AJAX endpoint to the same inbox with the proof attached; FormSubmit
 * needs a one-time activation click in that inbox before it delivers.
 * The /api/order and /api/proof Gmail routes remain for if/when Sam
 * sets the Gmail env vars in Vercel later.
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

export async function sendProofEmail(entry: OrderEntry, proof: File): Promise<void> {
  const form = new FormData();
  form.append("_subject", `RegVerify bank payment proof — ${entry.reg} (${entry.model}, ${entry.year}) £49.99`);
  form.append("_template", "table");
  form.append("Registration Number", entry.reg);
  form.append("Vehicle Model", entry.model);
  form.append("Model Year", entry.year);
  form.append("Customer Email", entry.email);
  form.append("Amount", "£49.99 GBP bank transfer");
  form.append("Non-refundable policy accepted", "Yes");
  form.append("attachment", proof);
  const response = await fetch(`https://formsubmit.co/ajax/${NOTIFY_EMAIL}`, {
    method: "POST",
    headers: { Accept: "application/json" },
    body: form,
  });
  const result = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
  if (!response.ok || String(result?.success) !== "true") {
    throw new Error(
      result?.message ||
        "We could not send your proof. Please email it to " + NOTIFY_EMAIL + " with your registration number.",
    );
  }
}
