import { T as TSS_SERVER_FUNCTION, a as createServerFn } from "./server-CS4ss4hl.mjs";
import { c as contactFormSchema, i as interestLabels } from "./contact-schema-C26FVkJc.mjs";
import process from "node:process";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/zod.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const DEFAULT_TO = "abdulmoeez.me@gmail.com";
const DEFAULT_FROM = "Safar Abroad <onboarding@resend.dev>";
function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
function buildContactEmailHtml(data) {
  const message = data.message?.trim();
  const rows = [
    ["Name", data.name],
    ["Email", data.email],
    ["Phone", data.phone],
    ["Interested in", interestLabels[data.interest]],
    ...message ? [["Message", message]] : []
  ];
  const bodyRows = rows.map(
    ([label, value]) => `<tr><td style="padding:8px 12px;font-weight:600;vertical-align:top;color:#1e293b;">${escapeHtml(label)}</td><td style="padding:8px 12px;color:#334155;">${escapeHtml(value).replaceAll("\n", "<br />")}</td></tr>`
  ).join("");
  return `
    <div style="font-family:Arial,sans-serif;line-height:1.5;color:#334155;">
      <h2 style="margin:0 0 16px;color:#0f172a;">New consultation request</h2>
      <p style="margin:0 0 16px;">A visitor submitted the contact form on safarabroad.com.</p>
      <table style="border-collapse:collapse;width:100%;max-width:640px;border:1px solid #e2e8f0;">
        ${bodyRows}
      </table>
    </div>
  `.trim();
}
async function sendContactEmail(data) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("Email service is not configured. Set RESEND_API_KEY in your environment.");
  }
  const to = process.env.CONTACT_EMAIL_TO?.trim() || DEFAULT_TO;
  const from = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM;
  const subject = `New consultation request from ${data.name}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: data.email,
      subject,
      html: buildContactEmailHtml(data),
      text: [
        "New consultation request",
        "",
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Interested in: ${interestLabels[data.interest]}`,
        ...data.message?.trim() ? [`Message: ${data.message.trim()}`] : []
      ].join("\n")
    })
  });
  if (!response.ok) {
    const errorBody = await response.text();
    console.error("Resend API error:", response.status, errorBody);
    throw new Error("Unable to send your request right now. Please try again or contact us directly.");
  }
}
const submitContactForm_createServerFn_handler = createServerRpc({
  id: "51496c6ca2b5055341948a46205d4083f7301883d1e1b16d00d2abd04c02d91c",
  name: "submitContactForm",
  filename: "src/lib/api/contact.functions.ts"
}, (opts) => submitContactForm.__executeServer(opts));
const submitContactForm = createServerFn({
  method: "POST"
}).inputValidator(contactFormSchema).handler(submitContactForm_createServerFn_handler, async ({
  data
}) => {
  await sendContactEmail(data);
  return {
    ok: true
  };
});
export {
  submitContactForm_createServerFn_handler
};
