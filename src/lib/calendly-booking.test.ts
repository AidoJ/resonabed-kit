import { describe, expect, it } from "vitest";
import {
  bookingFromInvitee,
  calendlyWebhookSchema,
  NOT_GIVEN,
  signCalendlyBody,
  verifyCalendlySignature,
} from "./calendly-booking";

const KEY = "test-signing-key";
const NOW = Date.parse("2026-12-21T00:00:00Z");
const stamp = (offsetSeconds = 0) => String(Math.floor(NOW / 1000) + offsetSeconds);

const body = JSON.stringify({
  event: "invitee.created",
  payload: {
    uri: "https://api.calendly.com/scheduled_events/E1/invitees/I1",
    email: " Jo@Example.com ",
    name: "Jo Citizen",
    text_reminder_number: null,
    questions_and_answers: [
      { question: "Practice or clinic name", answer: "Calm Rooms" },
      { question: "Suburb", answer: "Scarborough" },
      { question: "Mobile phone", answer: "0400 000 000" },
    ],
    tracking: { utm_source: "Facebook", utm_medium: "paid", utm_campaign: "Launch", utm_content: null },
    scheduled_event: { name: "Demo", start_time: "2026-12-24T01:00:00Z" },
  },
});

describe("verifyCalendlySignature", () => {
  it("accepts a body signed with the key", async () => {
    const t = stamp();
    const header = `t=${t},v1=${await signCalendlyBody(body, t, KEY)}`;
    expect(await verifyCalendlySignature(body, header, KEY, NOW)).toBe(true);
  });

  it("rejects a changed body, a wrong key, a missing header and a stale timestamp", async () => {
    const t = stamp();
    const header = `t=${t},v1=${await signCalendlyBody(body, t, KEY)}`;
    expect(await verifyCalendlySignature(`${body} `, header, KEY, NOW)).toBe(false);
    expect(await verifyCalendlySignature(body, header, "other-key", NOW)).toBe(false);
    expect(await verifyCalendlySignature(body, null, KEY, NOW)).toBe(false);
    expect(await verifyCalendlySignature(body, header, "", NOW)).toBe(false);

    const old = stamp(-26 * 60 * 60);
    const oldHeader = `t=${old},v1=${await signCalendlyBody(body, old, KEY)}`;
    expect(await verifyCalendlySignature(body, oldHeader, KEY, NOW)).toBe(false);
  });
});

describe("bookingFromInvitee", () => {
  it("reads name, email, answers and campaign tags from the booking", () => {
    const parsed = calendlyWebhookSchema.parse(JSON.parse(body));
    expect(bookingFromInvitee(parsed.payload)).toEqual({
      inviteeUri: "https://api.calendly.com/scheduled_events/E1/invitees/I1",
      name: "Jo Citizen",
      email: "jo@example.com",
      phone: "0400 000 000",
      practice: "Calm Rooms",
      suburb: "Scarborough",
      utmSource: "Facebook",
      utmMedium: "paid",
      utmCampaign: "Launch",
      utmContent: "",
      note: "Booked through Calendly: Demo. Starts 2026-12-24T01:00:00Z.",
    });
  });

  it("copes with a booking that asked no questions and carried no tags", () => {
    const parsed = calendlyWebhookSchema.parse({
      event: "invitee.created",
      payload: { uri: "https://api.calendly.com/x", email: "a@b.co", first_name: "Al", last_name: "Bee" },
    });
    const booking = bookingFromInvitee(parsed.payload);
    expect(booking.name).toBe("Al Bee");
    expect(booking.phone).toBeNull();
    expect(booking.practice).toBe(NOT_GIVEN);
    expect(booking.suburb).toBe(NOT_GIVEN);
    expect(booking.utmSource).toBe("");
  });
});
