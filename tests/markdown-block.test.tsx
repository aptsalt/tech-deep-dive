import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MarkdownBlock } from "@/components/markdown-block";
import { allProjects } from "@/data/projects";

const render = (content: string) =>
  renderToStaticMarkup(<MarkdownBlock content={content} />);

const stripCode = (html: string) =>
  html.replace(/<(pre|code)[^>]*>[\s\S]*?<\/\1>/g, "");

describe("MarkdownBlock", () => {
  it("renders headings, bold text and inline code", () => {
    const html = render("## Title\nUse **bold** and `code`");
    expect(html).toMatch(/<h2[^>]*>Title<\/h2>/);
    expect(html).toMatch(/<strong[^>]*>bold<\/strong>/);
    expect(html).toMatch(/<code[^>]*>code<\/code>/);
  });

  it("keeps markdown inside a code fence as plain text", () => {
    const html = render("```ts\n## not a heading\nconst a = 1;\n```");
    expect(html).not.toContain("<h2");
    expect(html).toContain("## not a heading\nconst a = 1;");
  });

  it("renders a table and the text after it", () => {
    const html = render("| A | B |\n|---|---|\n| 1 | `two` |\nafter");
    expect(html.match(/<th /g)).toHaveLength(2);
    expect(html.match(/<td /g)).toHaveLength(2);
    expect(html).toMatch(/<code[^>]*>two<\/code>/);
    expect(html).toContain("after");
  });

  it("renders bold labels in bullets once, with code after them", () => {
    const html = render("- **Setup:** run `npm ci`\n- **`id`** key");
    expect(html).toMatch(/<strong[^>]*>Setup:<\/strong> run <code[^>]*>npm ci<\/code>/);
    expect(html).toMatch(/<strong[^>]*><code[^>]*>id<\/code><\/strong> key/);
  });

  it("escapes HTML in content", () => {
    expect(render("<script>x</script>")).not.toContain("<script>");
  });

  it.each(allProjects.map((p) => [p.name, p] as const))(
    "leaves no raw markdown in the %s write-up",
    (_name, project) => {
      const blocks = [
        project.cicd.overview,
        project.cicd.infrastructure ?? "",
        ...project.architecture.map((a) => a.content),
        ...project.technologies.flatMap((t) => [
          t.whatItIs,
          t.whyWeUsedIt,
          t.howItWorksInProject,
          t.coreConceptsMarkdown,
          t.academicFoundations,
        ]),
      ];
      for (const block of blocks) {
        const fences = block.split("\n").filter((l) => l.startsWith("```"));
        expect(fences.length % 2, block.slice(0, 80)).toBe(0);
        const text = stripCode(render(block));
        expect(text).not.toMatch(/\*\*|`|>#{1,6} /);
      }
    }
  );
});
