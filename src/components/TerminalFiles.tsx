import { useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Search, X, Focus, Network } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HighlightedLine } from "@/components/CodeSyntax";
import { buildProjectTree, filterProjectTree, isRelatedPath, fileRole, type ProjectNode } from "@/lib/project-files";

// Raw text only: these modules are never executed by inspection. No server/configuration glob.
const sources = import.meta.glob<string>([
  "/src/components/*.tsx", "/src/components/ui/*.tsx", "/src/lib/*.ts",
  "/src/hooks/*.tsx", "/src/routes/index.tsx", "/src/routes/limites.tsx",
  "/src/routes/derivadas.tsx", "/src/routes/integrais.tsx", "/src/styles.css",
], { query: "?raw", import: "default" });

export default function TerminalFiles({ activePaths }: { activePaths: string[] }) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(["src", "src/lib", "src/components", "src/routes"]));
  const [full, setFull] = useState(false);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [source, setSource] = useState({ path: "", text: "", loading: false });
  const tree = useMemo(() => buildProjectTree(), []);
  const filtered = useMemo(() => filterProjectTree(tree, search), [tree, search]);
  useEffect(() => {
    if (!selected) return;
    const loader = sources[`/${selected}`];
    if (!loader) { setSource({ path: selected, text: "", loading: false }); return; }
    let cancelled = false;
    setSource({ path: selected, text: "", loading: true });
    loader().then((text) => { if (!cancelled) setSource({ path: selected, text: text.slice(0, 100_000), loading: false }); })
      .catch(() => { if (!cancelled) setSource({ path: selected, text: "", loading: false }); });
    return () => { cancelled = true; };
  }, [selected]);
  function inspect(path: string) {
    setSelected(path);
    setFull(true);
    setExpanded((previous) => {
      const next = new Set(previous);
      for (const file of [...activePaths, path]) {
        const parts = file.split("/");
        for (let i = 1; i < parts.length; i++) next.add(parts.slice(0, i).join("/"));
      }
      return next;
    });
  }
  function nodeRow(node: ProjectNode): React.ReactNode {
    const folder = node.children.length > 0;
    const open = Boolean(search) || expanded.has(node.path);
    const related = isRelatedPath(node.path, activePaths);
    return <li key={node.path}>
      <div className="code-tree-row" data-related={related} data-selected={selected === node.path}>
        {folder ? <Button variant="ghost" size="icon" className="code-tool code-tree-arrow" aria-label={`${open ? "Recolher" : "Expandir"} ${node.path}`} aria-expanded={open} onClick={() => setExpanded((previous) => { const next = new Set(previous); if (next.has(node.path)) next.delete(node.path); else next.add(node.path); return next; })}>{open ? <ChevronDown /> : <ChevronRight />}</Button> : <span className="code-tree-spacer" />}
        <Button variant="ghost" className="code-tool code-tree-item" title={node.path} aria-label={`Inspecionar ${node.path}`} onClick={() => inspect(node.path)}>{folder ? open ? <FolderOpen /> : <Folder /> : <FileCode2 />}<span className="truncate">{node.name}</span>{related && <span className="code-tree-indicator" aria-label="Responsável pelo fluxo" />}</Button>
      </div>
      {folder && open && <ul className="code-tree-branch">{node.children.map(nodeRow)}</ul>}
    </li>;
  }
  return <div className="code-files-workspace border-b" aria-label="Explorador de arquivos">
    <aside className="code-files-tree min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2">
        <h3 className="text-xs code-accent">{full || search ? "Projeto" : "Foco no fluxo"}</h3>
        <Button variant="ghost" size="sm" className="code-tool" title={full ? "Focar responsáveis" : "Expandir projeto completo"} onClick={() => setFull(!full)}>{full ? <Focus /> : <Network />}{full ? "Foco" : "Todos"}</Button>
      </div>
      <label className="code-file-search mx-3 mb-2 flex items-center gap-2 rounded border px-2"><Search className="h-4 w-4 shrink-0" /><input aria-label="Buscar arquivos" placeholder="Buscar arquivos…" value={search} onChange={(event) => setSearch(event.target.value)} className="min-w-0 flex-1 py-2 text-xs outline-none" />{search && <Button variant="ghost" size="icon" className="code-tool shrink-0" aria-label="Limpar busca de arquivos" onClick={() => setSearch("")}><X /></Button>}</label>
      <div className="code-files-list p-2">
        {full || search ? <ul aria-label="Estrutura do projeto">{filtered.map(nodeRow)}</ul> : <ul aria-label="Arquivos responsáveis">{activePaths.map((path) => <li key={path}><Button variant="ghost" className="code-tool code-focus-file" onClick={() => inspect(path)}><FileCode2 /><span className="break-all">{path}</span></Button></li>)}</ul>}
        {filtered.length === 0 && <p className="code-muted p-3 text-xs">Nenhum arquivo encontrado.</p>}
      </div>
    </aside>
    <div className="code-file-preview min-w-0 p-3" aria-label="Inspeção do arquivo">
      {selected ? <><div className="flex items-start justify-between gap-2"><h3 className="code-accent break-all text-xs">{selected}</h3><Button variant="ghost" size="icon" className="code-tool shrink-0" aria-label="Fechar arquivo" onClick={() => setSelected(null)}><X /></Button></div><p className="code-muted my-2 text-xs leading-relaxed">{fileRole(selected)}</p>
        {source.path === selected && source.loading ? <p className="code-muted text-xs" role="status">Carregando código…</p> : source.path === selected && source.text ? <pre className="code-file-source code-output" aria-label={`Código de ${selected}`}>{source.text.split("\n").map((line, index) => <span className="code-line" key={index}><span className="code-line-number" aria-hidden="true">{index + 1}</span><code className="code-line-content"><HighlightedLine line={line} /></code></span>)}</pre> : <p className="code-muted text-xs">Inspeção do papel técnico; conteúdo não publicado.</p>}</> : <><h3 className="code-accent text-xs">Responsáveis pela etapa inspecionada</h3><p className="code-muted mt-3 text-xs leading-relaxed">{activePaths.length} arquivos relacionados ao fluxo atual.</p><p className="code-muted mt-3 text-xs leading-relaxed">Associação ao código do fluxo exibido, não um rastreamento de instruções em tempo de execução.</p></>}
    </div>
  </div>;
}