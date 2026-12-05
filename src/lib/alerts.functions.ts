import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import { toAlertPost } from "@/lib/alert-records";

export const readAlertPreviews = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) => z.object({ slug: z.string().min(1).max(200).optional(), offset: z.number().int().min(0).max(100000).default(0) }).parse(input))
  .handler(async ({ data }) => {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) throw new Error("Alerts are temporarily unavailable. Please try again.");
    const client = createClient<Database>(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: { fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      } },
    });
    const { data: rows, error } = await client.rpc("public_alert_previews", {
      ...(data.slug ? { _slug: data.slug } : {}), _limit: 100, _offset: data.offset,
    });
    if (error) { console.error("Alert previews failed", error.message); throw new Error("Alerts are temporarily unavailable. Please try again."); }
    return (rows ?? []).map(toAlertPost);
  });