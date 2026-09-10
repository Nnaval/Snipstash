import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET(request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") || "json";

  const EXPORT_LIMIT = 500;

  try {
    const totalCount = await db.snippet.count({
      where: { userId: session.user.id },
    });

    const snippets = await db.snippet.findMany({
      where: { userId: session.user.id },
      include: {
        tags: { include: { tag: true } },
        collection: true,
      },
      orderBy: { createdAt: "desc" },
      take: EXPORT_LIMIT,
    });

    const truncated = totalCount > EXPORT_LIMIT;

    if (format === "markdown") {
      const md = snippets
        .map((s) => {
          const tags = s.tags.map((st) => st.tag.name);
          let section = `## ${s.title}\n\n`;
          if (s.description) section += `${s.description}\n\n`;
          section += `\`\`\`${s.language}\n${s.code}\n\`\`\`\n\n`;
          if (tags.length > 0) section += `**Tags:** ${tags.join(", ")}\n`;
          if (s.collection) section += `**Collection:** ${s.collection.name}\n`;
          section += `**Visibility:** ${s.isPublic ? "Public" : "Private"}\n`;
          section += `**Created:** ${s.createdAt.toISOString().split("T")[0]}\n`;
          section += `**Updated:** ${s.updatedAt.toISOString().split("T")[0]}\n`;
          return section;
        })
        .join("\n---\n\n");

      const warning = truncated
        ? `> ⚠️ Export limited to ${EXPORT_LIMIT} snippets. You have ${totalCount} total. The most recent ${EXPORT_LIMIT} are included.\n\n`
        : "";
      const content = `# SnipStash Export\n\n${snippets.length} snippet${snippets.length === 1 ? "" : "s"}${truncated ? ` (of ${totalCount} total)` : ""}\n\n---\n\n${warning}${md}`;

      return new Response(content, {
        headers: {
          "Content-Type": "text/markdown; charset=utf-8",
          "Content-Disposition": 'attachment; filename="snipstash-export.md"',
        },
      });
    }

    // JSON format
    const data = snippets.map((s) => ({
      title: s.title,
      description: s.description,
      code: s.code,
      language: s.language,
      tags: s.tags.map((st) => st.tag.name),
      collection: s.collection?.name || null,
      isPublic: s.isPublic,
      createdAt: s.createdAt.toISOString(),
      updatedAt: s.updatedAt.toISOString(),
    }));

    const json = {
      exported: snippets.length,
      total: totalCount,
      truncated,
      ...(truncated && { warning: `Export limited to ${EXPORT_LIMIT} snippets. The most recent ${EXPORT_LIMIT} are included.` }),
      snippets: data,
    };

    return new Response(JSON.stringify(json, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="snipstash-export.json"',
      },
    });
  } catch (err) {
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
