import { createHighlighter } from "shiki";

const LANGUAGES = [
  "javascript", "typescript", "jsx", "tsx", "python",
  "html", "css", "json", "markdown", "sql", "java",
  "cpp", "c", "rust", "go", "php", "xml", "bash", "plaintext",
];

let highlighter = null;

async function getHighlighter() {
  if (!highlighter) {
    highlighter = await createHighlighter({
      langs: LANGUAGES,
      themes: ["github-dark-default"],
    });
  }
  return highlighter;
}

export async function highlightCode(code, language) {
  try {
    const hl = await getHighlighter();
    const lang = LANGUAGES.includes(language) ? language : "plaintext";
    return hl.codeToHtml(code, { lang, theme: "github-dark-default" });
  } catch {
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return `<pre class="shiki"><code>${escaped}</code></pre>`;
  }
}
