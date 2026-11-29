import { describe, expect, it } from "vitest";
import { buildProjectTree, filterProjectTree, flowFiles, isRelatedPath } from "@/lib/project-files";
import { PROJECT_PATHS } from "@/lib/project-file-paths";

describe("terminal file attribution", () => {
  it("builds real nested paths including hidden project folders", () => {
    const tree = buildProjectTree([".lovable/project.json", "src/lib/calc.ts", "src/components/Plot.tsx"]);
    expect(tree.find((node) => node.path === ".lovable")?.children[0]?.path).toBe(".lovable/project.json");
    expect(tree.find((node) => node.path === "src")?.children.map((node) => node.path)).toEqual(["src/components", "src/lib"]);
  });
  it("searches full paths and retains their parent hierarchy", () => {
    const filtered = filterProjectTree(buildProjectTree(), "calc.ts");
    expect(filtered[0]?.path).toBe("src");
    expect(filtered[0]?.children[0]?.children[0]?.path).toBe("src/lib/calc.ts");
    expect(filterProjectTree(buildProjectTree(), "does-not-exist")).toEqual([]);
  });
  it("highlights all responsible ancestors without highlighting unrelated resources", () => {
    const active = flowFiles("parsing", "Recharts 2D", "/");
    expect(active).toContain("src/lib/calc.ts");
    expect(active).toContain("src/routes/index.tsx");
    expect(isRelatedPath("src/lib", active)).toBe(true);
    expect(isRelatedPath("src/assets", active)).toBe(false);
    expect(isRelatedPath("src/lib/calc", active)).toBe(false);
  });
  it("matches the actual SVG, Recharts and 3D renderers and current route", () => {
    expect(flowFiles("renderizacao", "SVG 2D", "/limites")).toContain("src/components/Plot.tsx");
    expect(flowFiles("renderizacao", "Recharts 2D", "/derivadas")).toContain("src/components/ComparisonPlot.tsx");
    expect(flowFiles("renderizacao", "Three.js 3D", "/integrais")).toContain("src/components/Smart3DCanvas.tsx");
    expect(flowFiles("entrada", "SVG 2D", "/limites")).toContain("src/components/Lab.tsx");
    expect(flowFiles("entrada", "SVG 2D", "/limites")).not.toContain("src/components/MathBlockInput.tsx");
    for (const path of flowFiles("amostragem", "Three.js 3D", "/")) expect(PROJECT_PATHS).toContain(path);
  });
});