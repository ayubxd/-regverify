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

/**
 * Proof goes through FormSubmit's classic form endpoint (not AJAX):
 * the AJAX endpoint failed with "Failed to fetch" from the live site
 * on 2 Jan 2027 PKT, while a normal form POST with the file attached
 * is FormSubmit's supported route. The browser navigates to
 * FormSubmit and returns via _next to the site with ?proof=sent.
 * FormSubmit still needs a one-time activation click in the inbox.
 */
export function sendProofEmail(entry: OrderEntry, proof: File): void {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = `https://formsubmit.co/${NOTIFY_EMAIL}`;
  form.enctype = "multipart/form-data";
  form.style.display = "none";

  const fields: Record<string, string> = {
    _subject: `RegVerify bank payment proof — ${entry.reg} (${entry.model}, ${entry.year}) £49.99`,
    _template: "table",
    _next: `${window.location.origin}/?proof=sent`,
    _captcha: "false",
    "Registration Number": entry.reg,
    "Vehicle Model": entry.model,
    "Model Year": entry.year,
    "Customer Email": entry.email,
    Amount: "£49.99 GBP bank transfer",
    "Non-refundable policy accepted": "Yes",
  };
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.name = "attachment";
  const transfer = new DataTransfer();
  transfer.items.add(proof);
  fileInput.files = transfer.files;
  form.appendChild(fileInput);

  document.body.appendChild(form);
  form.submit();
}
