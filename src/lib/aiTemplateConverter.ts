type ConvertInput = {
  name: string;
  description: string;
  html: string;
  css?: string | null;
  js?: string | null;
};

type ConvertResult = {
  html: string;
  usedAI: boolean;
};

const placeholders = [
  "{{NAME}}",
  "{{JOB_TITLE}}",
  "{{TAGLINE}}",
  "{{BIO}}",
  "{{LOCATION}}",
  "{{EMAIL}}",
  "{{WHATSAPP}}",
  "{{SKILL_PILLS}}",
  "{{LANGUAGE_PILLS}}",
  "{{PROJECT_CARDS}}",
  "{{CONTACT_EMAIL_LINK}}",
  "{{WHATSAPP_LINK}}"
].join(", ");

export async function convertUploadedTemplate(input: ConvertInput): Promise<ConvertResult> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key || key.includes("[") || key.toLowerCase().includes("missing")) {
    return { html: fallbackConvertedTemplate(input), usedAI: false };
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-3-5-sonnet-20241022",
        max_tokens: 6000,
        temperature: 0.2,
        messages: [
          {
            role: "user",
            content: prompt(input)
          }
        ]
      })
    });

    if (!response.ok) {
      return { html: fallbackConvertedTemplate(input), usedAI: false };
    }

    const payload = await response.json();
    const text = payload?.content?.map((item: { type: string; text?: string }) => item.type === "text" ? item.text ?? "" : "").join("\n") ?? "";
    const html = extractHtml(text);
    return { html: html || fallbackConvertedTemplate(input), usedAI: Boolean(html) };
  } catch {
    return { html: fallbackConvertedTemplate(input), usedAI: false };
  }
}

function prompt(input: ConvertInput) {
  return `You are converting a static uploaded portfolio template into a dynamic Portify template.

Return ONLY one complete HTML document. Do not use Markdown fences.

Rules:
- Preserve the uploaded design style, section order, spacing, colors, and layout as much as possible.
- Do not redesign the template into a different theme.
- Keep the same visual identity and only replace hardcoded personal content with placeholders.
- Rewrite hardcoded personal information into Portify placeholders.
- The final HTML must work as a standalone file.
- Inline CSS in a <style> tag. If the uploaded CSS exists, merge the useful parts.
- Inline JS in a <script> tag only if needed.
- Do not reference local files, localhost, external CSS files, or unavailable assets.
- Use these placeholders exactly where relevant: ${placeholders}
- Use {{SKILL_PILLS}} inside the skills/tools section.
- Use {{PROJECT_CARDS}} inside the projects/work section.
- Use {{CONTACT_EMAIL_LINK}} and {{WHATSAPP_LINK}} inside contact areas.
- Keep animation if it is safe and simple.
- Make the template responsive.

Template listing name: ${input.name}
Template description: ${input.description}

Uploaded HTML:
${truncate(input.html, 30000)}

Uploaded CSS:
${truncate(input.css || "", 12000)}

Uploaded JS:
${truncate(input.js || "", 8000)}
`;
}

function extractHtml(value: string) {
  const cleaned = value.replace(/^```html\s*/i, "").replace(/```$/i, "").trim();
  const match = cleaned.match(/<!doctype html[\s\S]*<\/html>/i) ?? cleaned.match(/<html[\s\S]*<\/html>/i);
  return (match?.[0] ?? cleaned).trim();
}

function fallbackConvertedTemplate(input: ConvertInput) {
  const html = input.html.trim();
  const style = input.css ? `\n<style data-portify-uploaded-css>\n${input.css}\n</style>` : "";
  const script = input.js ? `\n<script data-portify-uploaded-js>\n${input.js}\n</script>` : "";

  if (/<html[\s>]/i.test(html)) {
    let output = html;
    if (style) output = /<\/head>/i.test(output) ? output.replace(/<\/head>/i, `${style}\n</head>`) : `${style}\n${output}`;
    if (script) output = /<\/body>/i.test(output) ? output.replace(/<\/body>/i, `${script}\n</body>`) : `${output}\n${script}`;
    return output;
  }

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(input.name)}</title>${style}
</head>
<body>
${html}
${script}
</body>
</html>`;
}

function truncate(value: string, max: number) {
  return value.length > max ? `${value.slice(0, max)}\n<!-- truncated -->` : value;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char] ?? char));
}
