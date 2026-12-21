/**
 * Registers the booking webhook with Calendly through the connected Calendly
 * account. Calendly has no settings screen for webhooks, so the app creates
 * the subscription itself and hands Calendly the signing key it will verify.
 */
const GATEWAY_URL = "https://connector-gateway.lovable.dev/calendly";
export const CALENDLY_WEBHOOK_URL = "https://resonabed.com/api/public/hooks/calendly";

export type CalendlyWebhookState = "connected" | "not_connected" | "needs_account" | "error";

export interface CalendlyWebhookStatus {
  state: CalendlyWebhookState;
  message: string | null;
}

interface Keys {
  lovable: string;
  calendly: string;
  signing: string;
}

function readKeys(): Keys | null {
  const lovable = process.env["LOVABLE_API_KEY"];
  const calendly = process.env["CALENDLY_API_KEY"];
  const signing = process.env["CALENDLY_WEBHOOK_SIGNING_KEY"];
  if (!lovable || !calendly || !signing) return null;
  return { lovable, calendly, signing };
}

async function call(keys: Keys, path: string, init: { method?: string; body?: unknown } = {}) {
  const response = await fetch(`${GATEWAY_URL}${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Bearer ${keys.lovable}`,
      "X-Connection-Api-Key": keys.calendly,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    ...(init.body ? { body: JSON.stringify(init.body) } : {}),
  });
  const textBody = await response.text();
  if (!response.ok) {
    console.error(`Calendly request failed [${response.status}] ${path}: ${textBody}`);
    throw new Error(`Calendly request failed [${response.status}]: ${textBody.slice(0, 300)}`);
  }
  return textBody ? (JSON.parse(textBody) as any) : null;
}

async function whoAmI(keys: Keys) {
  const me = await call(keys, "/users/me");
  const user = me?.resource?.uri as string | undefined;
  const organization = me?.resource?.current_organization as string | undefined;
  if (!user || !organization) throw new Error("Calendly did not return the account details.");
  return { user, organization };
}

async function listOurs(keys: Keys, who: { user: string; organization: string }) {
  const found: { uri: string; state: string }[] = [];
  for (const scope of ["organization", "user"] as const) {
    const query = new URLSearchParams({ organization: who.organization, scope, count: "100" });
    if (scope === "user") query.set("user", who.user);
    const page = await call(keys, `/webhook_subscriptions?${query.toString()}`);
    for (const item of (page?.collection ?? []) as any[]) {
      if (item.callback_url === CALENDLY_WEBHOOK_URL) {
        found.push({ uri: item.uri as string, state: item.state as string });
      }
    }
  }
  return found;
}

export async function calendlyWebhookStatus(): Promise<CalendlyWebhookStatus> {
  const keys = readKeys();
  if (!keys) {
    return { state: "needs_account", message: "The Calendly account is not linked to the app yet." };
  }
  try {
    const ours = await listOurs(keys, await whoAmI(keys));
    if (ours.some((item) => item.state === "active")) return { state: "connected", message: null };
    if (ours.length > 0) {
      return { state: "not_connected", message: "Calendly switched the link off after failed deliveries." };
    }
    return { state: "not_connected", message: null };
  } catch (error) {
    return { state: "error", message: error instanceof Error ? error.message : "Calendly check failed" };
  }
}

/** Replaces any earlier link for this address, so Calendly always holds the current signing key. */
export async function connectCalendlyWebhook(): Promise<CalendlyWebhookStatus> {
  const keys = readKeys();
  if (!keys) {
    return { state: "needs_account", message: "The Calendly account is not linked to the app yet." };
  }
  const who = await whoAmI(keys);
  for (const item of await listOurs(keys, who)) {
    const id = item.uri.split("/").pop();
    if (id) await call(keys, `/webhook_subscriptions/${id}`, { method: "DELETE" });
  }
  const base = { url: CALENDLY_WEBHOOK_URL, events: ["invitee.created"], signing_key: keys.signing };
  try {
    await call(keys, "/webhook_subscriptions", {
      method: "POST",
      body: { ...base, organization: who.organization, scope: "organization" },
    });
    return { state: "connected", message: null };
  } catch (orgError) {
    // Only Calendly owners and admins can listen for the whole organisation.
    try {
      await call(keys, "/webhook_subscriptions", {
        method: "POST",
        body: { ...base, organization: who.organization, user: who.user, scope: "user" },
      });
      return {
        state: "connected",
        message: "Connected for your own Calendly bookings only, not other team members'.",
      };
    } catch {
      throw orgError;
    }
  }
}
