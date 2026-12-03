import { describe, expect, it } from "vitest";
import { numericValue } from "@/lib/calc";
import { derivativeValues } from "@/lib/derivative-results";
import { evaluateLimit } from "@/lib/limits";
import { definiteIntegral } from "@/lib/uv-steps";

const closeTo = (actual: number | null, expected: number) => {
  expect(actual).not.toBeNull();
  expect(actual!).toBeCloseTo(expected, 10);
};

describe("numeric fields recognize mathematical constants", () => {
  it.each([
    ["pi", Math.PI], ["π", Math.PI], ["π/2", Math.PI / 2], ["2*pi", 2 * Math.PI],
    ["e", Math.E], ["e/2", Math.E / 2], ["exp(1)", Math.E], ["2e", 2 * Math.E],
  ] as const)("interprets %s as a number", (input, expected) => closeTo(numericValue(input), expected));

  it.each([
    ["inf", Infinity], ["-inf", -Infinity], ["infinity", Infinity], ["-infinity", -Infinity],
    ["∞", Infinity], ["-∞", -Infinity],
  ] as const)("preserves %s as a signed infinity", (input, expected) => {
    expect(numericValue(input)).toBe(expected);
  });

  it("keeps decimal numbers and rejects variables or invalid text", () => {
    closeTo(numericValue("1,5"), 1.5);
    closeTo(numericValue("1e3"), 1000);
    expect(numericValue("x + 1")).toBeNull();
    expect(numericValue("abc")).toBeNull();
    expect(numericValue("pi + z")).toBeNull();
    expect(numericValue("")).toBeNull();
  });
});

describe("constant points reach each calculus module", () => {
  it.each([
    ["pi", "sin(x)", 0], ["π", "sin(x)", 0], ["e", "log(x)", 1],
    ["inf", "1/x", 0], ["-inf", "1/x", 0],
  ] as const)("evaluates a limit with c = %s", (point, expression, expected) => {
    const c = numericValue(point);
    expect(c).not.toBeNull();
    expect(evaluateLimit(expression, c!).L).toBeCloseTo(expected, 4);
  });

  it.each([
    ["pi", "sin(x)", -1], ["e", "x^2", 2 * Math.E],
    ["2*pi", "sin(x)", 1], ["pi/2", "sin(x)", 0],
  ] as const)("evaluates a derivative at x₀ = %s", (point, expression, expected) => {
    const result = derivativeValues(expression, point);
    expect(result).not.toBeNull();
    expect(result!.slope).toBeCloseTo(expected, 5);
  });

  it.each([
    ["sin(x)", "0", "pi", 2], ["sin(x)", "0", "2*pi", 0],
    ["sin(x)", "pi", "2*pi", -2], ["x^2", "0", "e", Math.E ** 3 / 3],
  ] as const)("integrates %s from %s to %s", (expression, lower, upper, expected) => {
    const a = numericValue(lower), b = numericValue(upper);
    expect(a).not.toBeNull();
    expect(b).not.toBeNull();
    expect(definiteIntegral(expression, a!, b!).value).toBeCloseTo(expected, 6);
  });

  it.each([
    [0, Infinity], [-Infinity, 0], [-Infinity, Infinity],
  ])("refuses an unverified improper integral from %s to %s", (a, b) => {
    const result = definiteIntegral("exp(-x^2)", a, b);
    expect(result.value).toBeNaN();
    expect(result.method).toBeNull();
    expect(result.error).toContain("limite infinito");
  });
});
