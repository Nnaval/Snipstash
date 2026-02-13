import { db } from "@/lib/db";

export default async function sitemap() {
  const baseUrl = process.env.AUTH_URL || "http://localhost:3000";

  // Static pages
  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/explore`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
  ];

  // Public snippets
  try {
    const publicSnippets = await db.snippet.findMany({
      where: { isPublic: true },
      select: { id: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
      take: 500,
    });

    const snippetPages = publicSnippets.map((snippet) => ({
      url: `${baseUrl}/snippet/${snippet.id}`,
      lastModified: snippet.updatedAt,
      changeFrequency: "weekly",
      priority: 0.6,
    }));

    return [...staticPages, ...snippetPages];
  } catch {
    return staticPages;
  }
}
