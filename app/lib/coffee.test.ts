import { describe, expect, it } from "vitest";
import { recommendCoffee } from "./coffee";

describe("recommendCoffee", () => {
  it("maps quiet and silky answers to the mist profile", () => {
    expect(recommendCoffee([0, 0, 0]).id).toBe("mist");
  });

  it("maps warm and deep answers to the ember profile", () => {
    expect(recommendCoffee([1, 1, 1]).id).toBe("ember");
  });

  it("maps adventurous and bright answers to the canopy profile", () => {
    expect(recommendCoffee([2, 2, 2]).id).toBe("canopy");
  });

  it("rejects incomplete answers", () => {
    expect(() => recommendCoffee([0, 1])).toThrow(
      "A recommendation requires one answer per question.",
    );
  });
});
