import { describe, expect, it } from "vitest";
import { derivative as symbolicDerivative, parse } from "mathjs";
import { integrate, normalize, parseFn } from "@/lib/calc";
import { expandIntegralPolynomial, integralExpressionsEquivalent } from "@/lib/integral-algebra";
import { definiteIntegral, indefiniteIntegral } from "@/lib/uv-steps";
import { derivativeExpression } from "@/lib/derivative-results";
import { evaluateLimit } from "@/lib/limits";
import { findTableRoots } from "@/lib/table-roots";
import { inspectParsing } from "@/lib/code-inspection";
import { parseFn2, solidSteps } from "@/lib/smart3d";

const cases = [
  ["2*x*(2*x+1)", "4*x^3/3+x^2"],
  ["2*(x*(2*x+1))", "4*x^3/3+x^2"],
  ["4*x^2+2*x", "4*x^3/3+x^2"],
  ["3*x^2+6*x", "x^3+3*x^2"],
  ["x*(x+1)", "x^3/3+x^2/2"],
  ["2*x^3", "x^4/2"],
  ["(x+1)*(x+2)", "x^3/3+3*x^2/2+2*x"],
  ["3*x^2*(x+1)", "3*x^4/4+x^3"],
  ["2x(2x+1)", "4*x^3/3+x^2"],
  ["2(x(x+1))", "2*x^3/3+x^2"],
  ["4x^2+2x", "4*x^3/3+x^2"],
  ["3x^2+6x", "x^3+3*x^2"],
  ["x(x+1)", "x^3/3+x^2/2"],
  ["2x^3", "x^4/2"],
  ["(x+1)(x+2)", "x^3/3+3*x^2/2+2*x"],
  ["3x^2(x+1)", "3*x^4/4+x^3"],
  ["-(x+1)*(x-2)+5", "-x^3/3+x^2/2+7*x"],
  ["x^7*x^2", "x^10/10"],
  ["(x+1)^3", "x^4/4+x^3+3*x^2/2+x"],
  ["x-x", "0"],
] as const;

describe("polynomial primitives, independent of factor grouping", () => {
  it.each(cases)("integrates %s and preserves Simpson", (expression, expected) => {
    const primitive = indefiniteIntegral(expression);
    expect(primitive).not.toBeNull();
    if (primitive === null) throw new Error("Missing primitive");
    expect(integralExpressionsEquivalent(parse(primitive), parse(expected))).toBe(true);
    expect(integralExpressionsEquivalent(symbolicDerivative(primitive, "x"), parse(normalize(expression)))).toBe(true);
    const fn = parseFn(expression).fn;
    if (!fn) throw new Error("Missing numeric function");
    const expectedValue = Number(parse(expected).evaluate({ x: 2 })) - Number(parse(expected).evaluate({ x: 0 }));
    expect(definiteIntegral(expression, 0, 2).value).toBeCloseTo(expectedValue, 7);
    expect(integrate(fn, 0, 2)).toBeCloseTo(expectedValue, 7);
  });
  it("returns 44/3 for the reported implicit product on [0,2]", () => {
    const result = definiteIntegral("2x(2x+1)", 0, 2);
    expect(result.value).toBeCloseTo(44 / 3, 12);
    expect(result.method).toBe("primitiva");
  });
});

describe("symbolic equivalence is not numerical coincidence", () => {
  it("proves the expanded derivative equals the original factored product", () => {
    expect(integralExpressionsEquivalent(parse("4*x^2+2*x"), parse("2*x*(2*x+1)"))).toBe(true);
  });
  it.each(["4*x^2+2*x+0.00000001", "4*x^2+3*x", "4*x^2+2*x+x*(x-1)*(x-2)"])("rejects incorrect derivative %s", (wrong) => {
    expect(integralExpressionsEquivalent(parse(wrong), parse("2*x*(2*x+1)"))).toBe(false);
  });
  it.each(["sin(x)", "x/x", "1/(x-1)", "(x+1)^1000", "x^0.5"])("does not polynomial-expand %s", (expression) => {
    expect(expandIntegralPolynomial(parse(expression))).toBeNull();
  });
});

describe("implicit multiplication preserves legitimate functions and errors", () => {
  it.each([ ["2x", 2, 4], ["2(x+1)", 2, 6], ["x(x+1)", 2, 6], ["2x(2x+1)", 2, 20], ["(x+1)(x+2)", 2, 12], ["3x^2(x+1)", 2, 36], ["sin(x)", 0, 0], ["cos(x)", 0, 1], ["tan(x)", 0, 0], ["ln(x)", Math.E, 1], ["sqrt(x)", 9, 3], ["exp(x)", 0, 1] ] as const)("evaluates %s correctly", (expression, x, expected) => {
    expect(parseFn(expression).error).toBeNull();
    expect(parseFn(expression).fn?.(x)).toBeCloseTo(expected, 12);
  });
  it.each(["x(", "2**x", "unknown(x)"])("rejects invalid expression %s", (expression) => {
    expect(parseFn(expression).error).not.toBeNull();
    expect(indefiniteIntegral(expression)).toBeNull();
  });
  it("preserves parts, trigonometric and logarithmic primitives", () => {
    for (const expression of ["sin(x)", "cos(x)", "sin(2x)", "ln(x)", "x*exp(x)"]) {
      expect(indefiniteIntegral(expression)).not.toBeNull();
    }
  });
  it("keeps numerical fallback for an unsupported primitive", () => {
    expect(indefiniteIntegral("sin(x^2)")).toBeNull();
    expect(definiteIntegral("sin(x^2)", 0, 1).method).toBe("Simpson");
    expect(definiteIntegral("sin(x^2)", 0, 1).value).toBeCloseTo(0.3102683017233811, 10);
  });
  it("does not bypass the domain check for a pole", () => {
    expect(definiteIntegral("1/(x-0.300123)", 0, 2).value).toBeNaN();
  });
});

describe("shared interpretation across the other app flows", () => {
  it("keeps derivatives consistent with the same implicit product", () => {
    const expression = derivativeExpression("2x(2x+1)");
    expect(expression).not.toBeNull();
    if (expression === null) throw new Error("Missing derivative");
    expect(parseFn(expression).fn?.(2)).toBe(18);
  });
  it("keeps limits consistent with the same implicit product", () => {
    expect(evaluateLimit("2x(2x+1)", 2).L).toBeCloseTo(20, 6);
  });
  it("keeps zero-target table roots consistent", () => {
    const result = findTableRoots("2x(2x+1)");
    expect(result.status).toBe("complete");
    expect(result.roots).toEqual([-0.5, 0]);
  });
  it("shows the product, not an x function call, in Code Mode", () => {
    const result = inspectParsing("2x(2x+1)");
    expect(result.error).toBeNull();
    expect(result.nodes.some((node) => node.type === "FunctionNode")).toBe(false);
  });
  it("preserves 3D variable products without splitting exp", () => {
    expect(parseFn2("x(x+1)+y(y+1)+exp(x)").fn?.(0, 2)).toBe(7);
  });
  it("preserves Simpson for the solid of revolution", () => {
    expect(solidSteps("2x(2x+1)", 0, 2)?.volume).toBeCloseTo(2656 * Math.PI / 15, 7);
  });
});