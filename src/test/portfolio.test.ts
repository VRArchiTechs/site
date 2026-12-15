import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { allWork, builtFacade, findProject, projects, studies } from "@/content/portfolio";
import { SITE_URL } from "@/lib/seo";

describe("Public portfolio", () => {
  it("separates commissions from visualisation studies", () => {
    expect(projects.some((p) => p.category === "Visualisation")).toBe(false);
    expect(studies.every((p) => p.category === "Visualisation")).toBe(true);
    expect(findProject("missing")).toBeUndefined();
    expect(builtFacade.kind).toBe("Site photos");
  });
  it.each(allWork)("has a shareable URL, preview and captioned gallery for $title", (p) => {
    expect(findProject(p.slug)).toBe(p);
    expect(readFileSync("public/sitemap.xml", "utf8")).toContain(
      SITE_URL + "/work/" + p.slug + "<",
    );
    expect(existsSync("public/images/preview/" + p.slug + ".webp")).toBe(true);
    expect(p.images[0]?.src).toBe(p.image);
    for (const frame of p.images) {
      expect(existsSync("public" + frame.src)).toBe(true);
      expect(frame.caption).toBeTruthy();
    }
  });
});
