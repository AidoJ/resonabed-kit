import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { calendlyWebhookStatus, connectCalendlyWebhook } from "./calendly-webhook.server";

async function assertSuperAdmin(supabase: any, userId: string) {
  const { data: isSuper } = await supabase.rpc("is_super_admin", { _user_id: userId });
  if (!isSuper) throw new Error("Forbidden");
}

export const getCalendlyBookingLink = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertSuperAdmin(context.supabase, context.userId);
    return calendlyWebhookStatus();
  });

export const connectCalendlyBookings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertSuperAdmin(context.supabase, context.userId);
    return connectCalendlyWebhook();
  });
