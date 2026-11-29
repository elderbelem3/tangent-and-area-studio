/** React escapes all source text; inspection never injects HTML. */
export function HighlightedLine({ line }: { line: string }) {
  const tokens = line.match(/\/\/.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:true|false|null|undefined|import|export|const|let|return|function|if|else|type|from|await|async)\b|\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|[a-zA-Z_][a-zA-Z_0-9]*|[^a-zA-Z_0-9"']/gi) ?? [];
  return <>{tokens.map((token, index) => {
    const isKey = token.startsWith('"') && tokens.slice(index + 1).find((part) => part.trim()) === ":";
    const kind = token.startsWith("//") ? "punctuation" : isKey ? "key" : /^["']/.test(token) ? "string" : /^(true|false|null|undefined|import|export|const|let|return|function|if|else|type|from|await|async)$/.test(token) ? "keyword" : /^\d/.test(token) ? "number" : /^[a-zA-Z_]/.test(token) ? "variable" : "punctuation";
    return <span key={index} className={`code-syntax-${kind}`}>{token}</span>;
  })}</>;
}