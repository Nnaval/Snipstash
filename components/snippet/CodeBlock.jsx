import { highlightCode } from "@/lib/shiki";

export default async function CodeBlock({ code, language }) {
  const html = await highlightCode(code, language);

  return (
    <div
      className="shiki-wrapper overflow-hidden rounded-xl"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
