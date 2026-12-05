import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { SAMPLE_ALERTS } from "@/data/sample-alerts";

// Run against Cloud with server credentials supplied by the sandbox, never committed values.
const url = process.env["SUPABASE_URL"];
const publicKey = process.env["SUPABASE_PUBLISHABLE_KEY"];
const adminKey = process.env["SUPABASE_SERVICE_ROLE_KEY"];
const enabled = Boolean(url && publicKey && adminKey);
function client(key: string, token?: string) {
  if (!url) throw new Error("Missing database endpoint");
  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}), fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
}

describe.skipIf(!enabled)("Cloud report access and publication rules", () => {
  let admin: SupabaseClient<Database>;
  let visitor: SupabaseClient<Database>;
  let free: SupabaseClient<Database>;
  let userId = "";
  let draftId = "";
  let subscriptionId = "";

  beforeAll(async () => {
    if (!adminKey || !publicKey) throw new Error("Missing integration-test credentials");
    admin = client(adminKey);
    visitor = client(publicKey);
    const email = `tariffwire-qa-${crypto.randomUUID()}@example.com`;
    const password = `${crypto.randomUUID()}Aa9!`;
    const created = await admin.auth.admin.createUser({ email, password, email_confirm: true });
    expect(created.error?.message).toBeUndefined();
    if (!created.data.user) throw new Error("Fixture account was not created");
    userId = created.data.user.id;
    const login = await visitor.auth.signInWithPassword({ email, password });
    expect(login.error?.message).toBeUndefined();
    if (!login.data.session) throw new Error("Fixture sign-in did not create a session");
    free = client(publicKey, login.data.session.access_token);
    visitor = client(publicKey);
    const draft = await admin.from("alerts").insert({ slug: `qa-${crypto.randomUUID()}`, title: "QA draft — do not publish", region: "EU", category: "Duties", impact_level: "medium", effective_date: "2027-01-01", status: "draft" }).select("id").single();
    if (!draft.data) throw new Error("Fixture draft was not created");
    draftId = draft.data.id;
  }, 30_000);

  afterAll(async () => {
    if (subscriptionId) await admin.from("subscriptions").delete().eq("id", subscriptionId);
    if (draftId) await admin.from("alerts").delete().eq("id", draftId);
    if (userId) await admin.auth.admin.deleteUser(userId);
  });

  it("preserves all nine sample reports and their sources", async () => {
    const result = await admin.from("alerts").select("slug,summary,editorial_sections,at_a_glance,hs_codes,official_sources,is_sample").eq("is_sample", true).order("slug").limit(100);
    expect(result.error?.message).toBeUndefined();
    expect(result.data?.length).toBe(9);
    for (const sample of SAMPLE_ALERTS) {
      const row = result.data?.find(item => item.slug === sample.slug);
      expect(row?.summary).toBe(sample.summary);
      expect(row?.editorial_sections).toEqual(sample.sections);
      expect(row?.at_a_glance).toEqual(sample.atAGlance);
      expect(row?.hs_codes).toEqual(sample.hsCodes);
      expect(row?.official_sources).toEqual(sample.officialSourceLinks);
      expect(row?.is_sample).toBe(true);
    }
  });

  it("blocks anonymous direct reads of full report rows", async () => {
    const result = await visitor.from("alerts").select("body_markdown,summary").limit(10);
    expect(result.error?.message).toBeUndefined();
    expect(result.data).toEqual([]);
  });

  it("blocks free signed-in users from direct full report reads", async () => {
    const result = await free.from("alerts").select("body_markdown").limit(10);
    expect(result.error?.message).toBeUndefined();
    expect(result.data).toEqual([]);
  });

  it("exposes at most two report paragraphs without protected report fields", async () => {
    const result = await visitor.rpc("public_alert_previews", { _limit: 100 });
    expect(result.error?.message).toBeUndefined();
    expect(result.data?.length).toBe(9);
    for (const item of result.data ?? []) {
      expect(item).not.toHaveProperty("body_markdown");
      expect(item).not.toHaveProperty("editorial_sections");
      expect(item).not.toHaveProperty("action_checklist");
      if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error("Invalid preview response");
      expect(Array.isArray(item["preview_paragraphs"]) ? item["preview_paragraphs"].length : 999).toBeLessThanOrEqual(2);
    }
  });

  it("does not allow profile metadata to grant staff privileges", async () => {
    const result = await free.from("user_roles").insert({ user_id: userId, role: "admin" });
    expect(result.error?.code).toBe("42501");
    const roles = await free.from("user_roles").select("role").eq("user_id", userId);
    expect(roles.data?.map(row => row.role)).toEqual(["user"]);
  });

  it("blocks publication without a 25–60 word summary and source URL", async () => {
    const result = await admin.from("alerts").update({ status: "published", summary: "Too short", official_source_url: "" }).eq("id", draftId);
    expect(result.error?.message).toContain("25–60 word summary");
    const row = await admin.from("alerts").select("status").eq("id", draftId).single();
    expect(row.data?.status).toBe("draft");
  });

  it("blocks advice-like guaranteed wording even when the source and summary are present", async () => {
    const summary = Array(30).fill("update").join(" ");
    const result = await admin.from("alerts").update({ status: "published", summary, official_source_url: "https://eur-lex.europa.eu/", body_markdown: "You must follow this guaranteed legal advice." }).eq("id", draftId);
    expect(result.error?.message).toContain("disclaimer-safe wording");
  });

  it("permits active subscribers to read published reports but not drafts", async () => {
    const result = await admin.from("subscriptions").insert({ user_id: userId, plan_id: "solo", status: "active", billing_interval: "monthly", current_period_end: new Date(Date.now() + 86400000).toISOString() }).select("id").single();
    expect(result.error?.message).toBeUndefined();
    if (!result.data) throw new Error("Fixture subscription was not created");
    subscriptionId = result.data.id;
    const rows = await free.from("alerts").select("id,body_markdown,status").order("published_at").limit(100);
    expect(rows.error?.message).toBeUndefined();
    expect(rows.data?.length).toBe(9);
    expect(rows.data?.every(row => row.status === "published" && row.body_markdown.length > 0)).toBe(true);
    expect(rows.data?.some(row => row.id === draftId)).toBe(false);
  });
});