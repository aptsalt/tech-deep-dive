import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { allProjects } from "@/data/projects";
import { getYouTubeVideoId } from "@/lib/utils";

const technologies = allProjects.flatMap((p) => p.technologies);

describe("getYouTubeVideoId", () => {
  it.each([
    "https://www.youtube.com/watch?v=aircAruvnKk",
    "https://youtu.be/aircAruvnKk",
    "https://www.youtube.com/embed/aircAruvnKk",
  ])("reads the id from %s", (url) => {
    expect(getYouTubeVideoId(url)).toBe("aircAruvnKk");
  });

  it("returns null for other URLs", () => {
    expect(getYouTubeVideoId("https://example.com/watch")).toBeNull();
  });
});

describe("project data", () => {
  it("has unique project ids", () => {
    expect(new Set(allProjects.map((p) => p.id)).size).toBe(allProjects.length);
  });

  it.each(allProjects.map((p) => [p.name, p] as const))(
    "%s fills every view",
    (_name, p) => {
      expect(p.repoStatus).not.toBe("");
      expect(p.coreConcepts.length).toBeGreaterThan(0);
      expect(p.architecture.length).toBeGreaterThan(0);
      expect(p.cicd.stages.length).toBeGreaterThan(0);
      expect(p.designPatterns.length).toBeGreaterThan(0);
      // Technology names are React keys in the sidebar.
      expect(new Set(p.technologies.map((t) => t.name)).size).toBe(p.technologies.length);
      for (const v of p.videoResources) expect(getYouTubeVideoId(v.url)).not.toBeNull();
    }
  );
});

describe("README counts", () => {
  const readme = readFileSync("README.md", "utf8");

  it("states the real totals", () => {
    const distinct = new Set(technologies.map((t) => t.name)).size;
    expect(readme).toContain(
      `${allProjects.length} projects, ${technologies.length} technology write-ups, ${distinct} distinct technologies`
    );
  });

  it.each(allProjects.map((p) => [p.name, p.technologies.length] as const))(
    "lists %s with %i technologies",
    (name, count) => {
      const row = readme.split("\n").find((l) => l.startsWith(`| **${name}**`));
      expect(row).toMatch(new RegExp(`\\| ${count} \\|$`));
    }
  );
});
