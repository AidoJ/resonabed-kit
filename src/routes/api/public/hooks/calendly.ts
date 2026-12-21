/**
 * Calendly webhook: writes each new booking (invitee.created) into the CRM.
 *
 * An open lead with the same email moves to Demo booked; otherwise a new lead
 * is created at Demo booked with the booking's campaign tags. Signature-verified
 * and safe to receive twice (keyed on the booking's invitee URI in the database).
 */
import { createFileRoute } from "@tanstack/react-router";
import {
  bookingFromInvitee,
  calendlyWebhookSchema,
  verifyCalendlySignature,
} from "@/lib/calendly-booking";

export const Route = createFileRoute("/api/public/hooks/calendly")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        const signingKey = process.env["CALENDLY_WEBHOOK_SIGNING_KEY"];
        if (!signingKey) {
          console.error("Calendly webhook is not configured");
          return new Response("Not configured", { status: 500 });
        }

        const body = await request.text();
        const valid = await verifyCalendlySignature(
          body,
          request.headers.get("calendly-webhook-signature"),
          signingKey,
          Date.now(),
        );
        if (!valid) return new Response("Invalid signature", { status: 401 });

        let json: unknown;
        try {
          json = JSON.parse(body);
        } catch {
          return new Response("Invalid body", { status: 400 });
        }
        const eventName = (json as { event?: unknown } | null)?.event;
        if (eventName !== "invitee.created") {
          return Response.json({ received: true, ignored: true });
        }
        const parsed = calendlyWebhookSchema.safeParse(json);
        if (!parsed.success) {
          console.error("Calendly webhook payload not understood", parsed.error.issues);
          return new Response("Invalid payload", { status: 400 });
        }

        const booking = bookingFromInvitee(parsed.data.payload);
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data, error } = await supabaseAdmin.rpc("record_calendly_booking", {
          p_invitee_uri: booking.inviteeUri,
          p_name: booking.name,
          p_email: booking.email,
          p_phone: booking.phone as string,
          p_practice: booking.practice,
          p_suburb: booking.suburb,
          p_utm_source: booking.utmSource,
          p_utm_medium: booking.utmMedium,
          p_utm_campaign: booking.utmCampaign,
          p_utm_content: booking.utmContent,
          p_note: booking.note,
        });
        if (error) {
          console.error("Calendly booking could not be saved", error.message);
          return new Response("Could not save booking", { status: 500 });
        }
        const result = (data as { result?: string } | null)?.result ?? "unknown";
        return Response.json({ received: true, result });
      },
    },
  },
});
