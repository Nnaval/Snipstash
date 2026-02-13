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

  try {
    const snippets = await db.snippet.findMany({
      where: { userId: session.user.id },
      include: {
        tags: { include: { tag: true } },
        collection: true,
      },
      orderBy: { createdAt: "desc" },
    });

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

      const content = `# SnipStash Export\n\n${snippets.length} snippet${snippets.length === 1 ? "" : "s"}\n\n---\n\n${md}`;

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

    return new Response(JSON.stringify(data, null, 2), {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": 'attachment; filename="snipstash-export.json"',
      },
    });
  } catch (err) {
    return NextResponse.json({ error: "Export failed" }, { status: 500 });
  }
}
