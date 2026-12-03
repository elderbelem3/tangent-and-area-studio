import { parse, rationalize, simplify, type MathNode } from "mathjs";

// Bound expansion before calling mathjs; unsupported forms keep the existing rules.
const MAX_DEGREE = 64;
const MAX_NODES = 256;

function boundedPolynomial(node: MathNode): boolean {
  let visited = 0;
  const degree = (n: MathNode): number | null => {
    if (++visited > MAX_NODES) return null;
    if (n.type === "ParenthesisNode") return degree((n as unknown as { content: MathNode }).content);
    if (n.type === "ConstantNode") return Number.isFinite(Number(n.toString())) ? 0 : null;
    if (n.type === "SymbolNode") return n.toString() === "x" ? 1 : null;
    if (n.type !== "OperatorNode") return null;
    const { op, args } = n as unknown as { op: string; args: MathNode[] };
    const [u, v] = args;
    if (!u) return null;
    const a = degree(u);
    if (a === null) return null;
    if (args.length === 1) return op === "+" || op === "-" ? a : null;
    if (!v || args.length !== 2) return null;
    const b = degree(v);
    if (b === null) return null;
    let result: number;
    if (op === "+" || op === "-") result = Math.max(a, b);
    else if (op === "*") result = a + b;
    else if (op === "/" && b === 0) {
      const denominator = Number(v.compile().evaluate());
      if (!Number.isFinite(denominator) || denominator === 0) return null;
      result = a;
    } else if (op === "^" && b === 0) {
      const exponent = Number(v.compile().evaluate());
      if (!Number.isSafeInteger(exponent) || exponent < 0 || exponent > MAX_DEGREE) return null;
      result = a * exponent;
    } else return null;
    return result <= MAX_DEGREE ? result : null;
  };
  try { return degree(node) !== null; } catch { return false; }
}

/** Expand only real polynomials with numeric coefficients, never cancel variable denominators. */
export function expandIntegralPolynomial(node: MathNode): MathNode | null {
  if (!boundedPolynomial(node)) return null;
  try { return rationalize(node); } catch { return null; }
}

/** Symbolic identity proof; no sampled-point comparison or near-zero tolerance. */
export function integralExpressionsEquivalent(left: MathNode, right: MathNode): boolean {
  try {
    const difference = parse(`(${left.toString()}) - (${right.toString()})`);
    if (simplify(difference).toString() === "0") return true;
    return expandIntegralPolynomial(difference)?.toString() === "0";
  } catch { return false; }
}