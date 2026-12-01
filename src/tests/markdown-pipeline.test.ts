import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// Markdown that exercises every content element the article styles target.
const SAMPLE = `## Heading level 2

A paragraph with **bold**, _italic_ and \`inline code\`.

- First item
- Second item
  - Nested item

1. First ordered
2. Second ordered

| Column A | Column B |
| -------- | -------- |
| value 1  | value 2  |

\`\`\`js
const answer = 42;
\`\`\`

> A blockquote.

---

![Alt text](/images/blog/sample.webp)
`;

describe("markdown rendering pipeline", () => {
  it("renders headings, paragraphs and inline formatting", async () => {
    const html = await marked.parse(SAMPLE);

    expect(html).toContain("<h2");
    expect(html).toContain("<strong>");
    expect(html).toContain("<em>");
    expect(html).toContain("<code>");
  });

  it("renders unordered and ordered lists with list items", async () => {
    const html = await marked.parse(SAMPLE);

    expect(html).toContain("<ul>");
    expect(html).toContain("<ol>");
    expect(html).toContain("<li>");
    // Nested list survives the pipeline
    expect(html).toMatch(/<li>[\s\S]*?<ul>/);
  });

  it("renders tables, fenced code blocks, blockquotes and rules", async () => {
    const html = await marked.parse(SAMPLE);

    expect(html).toContain("<table>");
    expect(html).toContain("<thead>");
    expect(html).toContain("<tbody>");
    expect(html).toContain("<pre>");
    expect(html).toContain('class="language-js"');
    expect(html).toContain("<blockquote>");
    expect(html).toContain("<hr>");
  });

  it("renders absolute images with the public asset path", async () => {
    const html = await marked.parse(SAMPLE);

    expect(html).toContain('<img src="/images/blog/sample.webp" alt="Alt text">');
  });
});

// The article styles are global on purpose: `set:html` output never receives
// Astro's scoped `data-astro-cid-*` attributes. This guards the regression that
// silently killed all article typography (#7, #10).
describe("article content stylesheet", () => {
  const contentCss = fs.readFileSync(path.resolve("src/styles/content.css"), "utf8");
  const globalCss = fs.readFileSync(path.resolve("src/styles/global.css"), "utf8");

  it("is imported once from global.css", () => {
    expect(globalCss).toContain('@import "./content.css";');
  });

  it("is not scoped to a component (no data-astro-cid selectors)", () => {
    expect(contentCss).not.toContain("[data-astro-cid");
  });

  it("styles lists, headings and code blocks", () => {
    expect(contentCss).toContain(".post-content ul {");
    expect(contentCss).toContain("list-style: disc outside;");
    expect(contentCss).toContain(".post-content ol {");
    expect(contentCss).toContain(".post-content h2 {");
    expect(contentCss).toContain(".post-content pre {");
    expect(contentCss).toContain(".post-content table {");
  });
});
