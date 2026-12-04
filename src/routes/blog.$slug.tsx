import { createFileRoute, notFound } from "@tanstack/react-router";
import { BlogPostLayout } from "@/components/BlogPostLayout";
import { getAlertBySlug, SAMPLE_ALERTS } from "@/data/sample-alerts";
import { getRelatedAlerts } from "@/lib/alerts";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getAlertBySlug(params.slug);
    if (!post) {
      throw notFound();
    }
    return {
      post,
      related: getRelatedAlerts(post, SAMPLE_ALERTS, 3),
    };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Report not found — TariffWire" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const { post } = loaderData;
    return {
      meta: [
        { title: `${post.title} — TariffWire` },
        { name: "description", content: post.summary },
        { property: "og:title", content: `${post.title} — TariffWire` },
        { property: "og:description", content: post.summary },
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