import { PROJECT_PATHS } from "./project-file-paths";

export type InspectionStage = "entrada" | "parsing" | "amostragem" | "renderizacao" | "derivacao";
export const INSPECTION_STAGES: { id: InspectionStage; label: string }[] = [
  { id: "entrada", label: "Entrada" }, { id: "parsing", label: "Parsing" },
  { id: "amostragem", label: "Amostragem" }, { id: "renderizacao", label: "Renderização" },
  { id: "derivacao", label: "Derivação" },
];
export type ProjectNode = { path: string; name: string; children: ProjectNode[] };
export function buildProjectTree(paths: readonly string[] = PROJECT_PATHS): ProjectNode[] {
  const roots: ProjectNode[] = [];
  for (const path of paths) {
    let children = roots;
    let prefix = "";
    for (const name of path.split("/")) {
      prefix = prefix ? `${prefix}/${name}` : name;
      let node = children.find((item) => item.path === prefix);
      if (!node) { node = { path: prefix, name, children: [] }; children.push(node); }
      children = node.children;
    }
  }
  const sort = (nodes: ProjectNode[]) => {
    nodes.sort((a, b) => Number(b.children.length > 0) - Number(a.children.length > 0) || a.name.localeCompare(b.name));
    nodes.forEach((node) => sort(node.children));
  };
  sort(roots);
  return roots;
}
export function filterProjectTree(nodes: ProjectNode[], query: string): ProjectNode[] {
  const search = query.trim().toLowerCase();
  if (!search) return nodes;
  return nodes.flatMap((node) => {
    if (node.path.toLowerCase().includes(search)) return [node];
    const children = filterProjectTree(node.children, search);
    return children.length ? [{ ...node, children }] : [];
  });
}
export function isRelatedPath(path: string, active: readonly string[]) {
  return active.some((file) => file === path || file.startsWith(`${path}/`));
}
export function flowFiles(stage: InspectionStage, renderer: string, pathname: string): string[] {
  const route = pathname === "/" ? "index" : pathname.split("/").filter(Boolean)[0] ?? "index";
  const plot = renderer === "Three.js 3D" ? "Smart3DCanvas" : renderer === "SVG 2D" ? "Plot" : "ComparisonPlot";
  const common = [`src/routes/${route}.tsx`, "src/components/CodeMode.tsx", "src/lib/code-inspection.ts"];
  const stagePaths: Record<InspectionStage, string[]> = {
    entrada: route === "limites" || route === "integrais" ? ["src/components/Lab.tsx", "src/lib/math-suggestions.ts"] : ["src/components/FunctionEditor.tsx", "src/components/MathBlockInput.tsx", "src/lib/math-blocks.ts"],
    parsing: ["src/lib/calc.ts", "src/lib/domain.ts"],
    amostragem: [`src/components/${plot}.tsx`, "src/lib/calc.ts", renderer === "Three.js 3D" ? "src/lib/smart3d.ts" : "src/lib/plot-sampling.ts"],
    renderizacao: [`src/components/${plot}.tsx`, "src/styles.css", ...(renderer === "Three.js 3D" ? ["src/components/Smart3DView.tsx", "src/lib/smart3d.ts"] : ["src/components/ChalkAxis.tsx", "src/components/PlotNavigation.tsx"])],
    derivacao: ["src/lib/uv-steps.ts", "src/lib/calc.ts", "src/components/MathFormula.tsx"],
  };
  return [...new Set([...common, ...stagePaths[stage]])].filter((path) => PROJECT_PATHS.includes(path));
}
export function fileRole(path: string): string {
  if (path.startsWith(".lovable")) return "Metadados do projeto. O conteúdo privado não é publicado neste terminal.";
  if (path.startsWith("src/integrations") || path.startsWith("supabase")) return "Integração e configuração do Lovable Cloud. Conteúdo reservado; inspeção de código não disponível.";
  if (path.startsWith("src/generated") || path.includes("ai-gateway")) return "Tipos gerados legados; sua presença não indica uma funcionalidade de IA ativa.";
  if (path.startsWith("drizzle")) return "Estrutura e histórico de migrações. Não participa dos cálculos locais.";
  if (path.startsWith("src/assets")) return "Recursos visuais do projeto; referências de mídia não são código de cálculo.";
  if (path.startsWith("public")) return "Recursos públicos servidos pelo aplicativo.";
  if (path.startsWith("src/test")) return "Testes de regressão e validação, executados separadamente do aplicativo.";
  if (path.startsWith("src/routes")) return "Página do aplicativo: conecta parâmetros, resultados e visualização do módulo.";
  if (path.startsWith("src/components")) return "Interface e renderização; apresenta o estado recebido pelo aplicativo.";
  if (path.startsWith("src/lib")) return "Lógica compartilhada de cálculo, análise ou apoio à interface.";
  if (path.startsWith("src/hooks")) return "Comportamentos React reutilizáveis da interface.";
  if (path.endsWith("styles.css")) return "Tokens visuais e estilos compartilhados dos temas.";
  return "Infraestrutura do aplicativo. Quando não há fonte pública autorizada, apenas o papel técnico é apresentado.";
}