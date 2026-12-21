import { z } from "zod";

/**
 * Pure rules for Calendly booking webhooks: checking the signature and turning
 * an invitee payload into the fields a lead needs.
 */

/** Calendly retries a failed delivery for up to 24 hours, so allow a little over that. */
const MAX_AGE_SECONDS = 25 * 60 * 60;
const MAX_FUTURE_SECONDS = 5 * 60;

function hex(bytes: ArrayBuffer): string {
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function sameText(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function signCalendlyBody(rawBody: string, timestamp: string, signingKey: string) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(signingKey),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return hex(await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${rawBody}`)));
}

/** Header format: `t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<raw body>">`. */
export async function verifyCalendlySignature(
  rawBody: string,
  header: string | null,
  signingKey: string,
  nowMs: number,
): Promise<boolean> {
  if (!header || !signingKey) return false;
  let timestamp = "";
  let signature = "";
  for (const part of header.split(",")) {
    const [name, value] = part.trim().split("=");
    if (name === "t" && value) timestamp = value;
    if (name === "v1" && value) signature = value;
  }
  if (!/^\d+$/.test(timestamp) || !/^[0-9a-f]{64}$/i.test(signature)) return false;

  const ageSeconds = nowMs / 1000 - Number(timestamp);
  if (ageSeconds > MAX_AGE_SECONDS || ageSeconds < -MAX_FUTURE_SECONDS) return false;

  const expected = await signCalendlyBody(rawBody, timestamp, signingKey);
  return sameText(expected, signature.toLowerCase());
}

const text = z.string().nullish();

export const calendlyWebhookSchema = z.object({
  event: z.string(),
  payload: z
    .object({
      uri: z.string().min(1).max(500),
      email: z.string().trim().email().max(254),
      name: text,
      first_name: text,
      last_name: text,
      text_reminder_number: text,
      questions_and_answers: z
        .array(z.object({ question: text, answer: text }).passthrough())
        .nullish(),
      tracking: z
        .object({
          utm_source: text,
          utm_medium: text,
          utm_campaign: text,
          utm_content: text,
        })
        .passthrough()
        .nullish(),
      scheduled_event: z.object({ name: text, start_time: text }).passthrough().nullish(),
    })
    .passthrough(),
});

export type CalendlyWebhook = z.infer<typeof calendlyWebhookSchema>;

export interface CalendlyBooking {
  inviteeUri: string;
  name: string;
  email: string;
  phone: string | null;
  practice: string;
  suburb: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  note: string;
}

export const NOT_GIVEN = "Not given";

const clip = (value: string | null | undefined, max: number) => (value ?? "").trim().slice(0, max);

function answerTo(payload: CalendlyWebhook["payload"], pattern: RegExp): string {
  for (const item of payload.questions_and_answers ?? []) {
    if (item.question && pattern.test(item.question) && item.answer?.trim()) {
      return item.answer.trim();
    }
  }
  return "";
}

export function bookingFromInvitee(payload: CalendlyWebhook["payload"]): CalendlyBooking {
  const email = payload.email.trim().toLowerCase();
  const fullName =
    clip(payload.name, 100) ||
    clip([payload.first_name, payload.last_name].filter(Boolean).join(" "), 100) ||
    email.slice(0, 100);

  const phoneText = clip(
    payload.text_reminder_number || answerTo(payload, /phone|mobile|contact number/i),
    30,
  );
  const tracking = payload.tracking ?? {};
  const event = payload.scheduled_event;
  const when = event?.start_time ? ` Starts ${event.start_time}.` : "";
  const what = event?.name ? `: ${event.name}` : "";

  return {
    inviteeUri: payload.uri,
    name: fullName,
    email,
    phone: phoneText.length >= 6 ? phoneText : null,
    practice: clip(answerTo(payload, /practice|clinic|business|company|studio/i), 150) || NOT_GIVEN,
    suburb: clip(answerTo(payload, /suburb|city|town|location|postcode|where/i), 100) || NOT_GIVEN,
    utmSource: clip(tracking.utm_source, 200),
    utmMedium: clip(tracking.utm_medium, 200),
    utmCampaign: clip(tracking.utm_campaign, 200),
    utmContent: clip(tracking.utm_content, 200),
    note: `Booked through Calendly${what}.${when}`.slice(0, 2000),
  };
}
