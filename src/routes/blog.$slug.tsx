import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostLayout } from "@/components/BlogPostLayout";
import { alertPreviewOptions, alertPreviewsOptions } from "@/lib/alerts.queries";
import { getRelatedAlerts } from "@/lib/alerts";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params, context }) => {
    const [posts, alerts] = await Promise.all([
      context.queryClient.ensureQueryData(alertPreviewOptions(params.slug)),
      context.queryClient.ensureQueryData(alertPreviewsOptions()),
    ]);
    const post = posts[0];
    if (!post) {
      throw notFound();
    }
    return {
      post,
      related: getRelatedAlerts(post, alerts, 3),
    };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Report not found — TariffWire" },
          { name: "description", content: "This TariffWire customs report could not be found." },
          { property: "og:title", content: "Report not found — TariffWire" },
          { property: "og:description", content: "This TariffWire customs report could not be found." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — TariffWire` },
        { name: "description", content: post.summary || post.sections.whatChanged[0] || post.title },
        { property: "og:title", content: `${post.title} — TariffWire` },
        { property: "og:description", content: post.summary || post.sections.whatChanged[0] || post.title },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/blog/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.summary,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            publisher: {
              "@type": "Organization",
              name: "TariffWire",
            },
          }),
        },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post, related } = Route.useLoaderData();
  return <BlogPostLayout post={post} related={related} />;
}