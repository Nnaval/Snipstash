import { codeToHtml } from "shiki";

export async function highlightCode(code, language) {
  try {
    const html = await codeToHtml(code, {
      lang: language || "plaintext",
      theme: "github-dark-default",
    });
    return html;
  } catch {
    const escaped = code
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return `<pre class="shiki"><code>${escaped}</code></pre>`;
  }
}
