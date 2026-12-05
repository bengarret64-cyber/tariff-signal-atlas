import { queryOptions } from "@tanstack/react-query";
import { readAlertPreviews } from "@/lib/alerts.functions";

export const alertPreviewsOptions = (offset = 0) => queryOptions({
  queryKey: ["alert-previews", offset],
  queryFn: () => readAlertPreviews({ data: { offset } }),
  staleTime: 30_000,
});

export const alertPreviewOptions = (slug: string) => queryOptions({
  queryKey: ["alert-preview", slug],
  queryFn: () => readAlertPreviews({ data: { slug } }),
  staleTime: 30_000,
});