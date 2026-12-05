import { z } from "zod";
import type { AlertPost } from "@/types/tariff";

const paragraphs = z.array(z.string());
const source = z.object({ label: z.string(), url: z.string(), authority: z.string(), isPlaceholder: z.boolean().default(false) });
const record = z.object({
  id: z.string(), slug: z.string(), title: z.string(),
  region: z.enum(["EU", "US", "UK"]),
  category: z.enum(["Duties", "Quotas", "Sanctions", "Trade remedies", "Classification", "Customs procedures", "Rules of origin"]),
  impact_level: z.enum(["low", "medium", "high"]),
  effective_date: z.string(), published_at: z.string(), updated_at: z.string(),
  summary: z.string(), is_sample: z.boolean(),
  official_source_url: z.string(), official_source_name: z.string(),
  official_sources: z.array(source),
  preview_paragraphs: paragraphs.default([]),
  editorial_sections: z.object({ whatChanged: paragraphs, whoIsAffected: paragraphs, inPractice: paragraphs, whatToDo: paragraphs }).optional(),
  at_a_glance: z.object({ whatChanged: z.string(), whoIsAffected: z.string() }).optional(),
  hs_codes: paragraphs.optional(), cover_image: z.string().nullable().optional(),
});

// The adapter deliberately never substitutes local samples when the database fails.
export function toAlertPost(value: unknown): AlertPost {
  const row = record.parse(value);
  return {
    id: row.id, slug: row.slug, title: row.title, region: row.region, category: row.category,
    impactLevel: row.impact_level, effectiveDate: row.effective_date,
    publishedAt: row.published_at, summary: row.summary, status: "published",
    isSample: row.is_sample, isLocked: !row.editorial_sections,
    sections: row.editorial_sections ?? { whatChanged: row.preview_paragraphs, whoIsAffected: [], inPractice: [], whatToDo: [] },
    atAGlance: row.at_a_glance ?? { whatChanged: row.preview_paragraphs[0] ?? "", whoIsAffected: "" },
    officialSourceLinks: row.official_sources.length ? row.official_sources : [{ label: row.official_source_name, authority: row.official_source_name, url: row.official_source_url }],
    hsCodes: row.hs_codes ?? [], createdBy: "TariffWire Editorial", updatedAt: row.updated_at,
    ...(row.cover_image ? { coverImage: row.cover_image } : {}),
  };
}