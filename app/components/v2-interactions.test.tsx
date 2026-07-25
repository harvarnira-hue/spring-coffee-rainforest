import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { DrinkLab } from "./DrinkLab";
import { ImmersiveEntrance } from "./ImmersiveEntrance";
import { ProposalStory } from "./ProposalStory";

vi.mock("next/image", () => ({
  default: () => null,
}));

beforeAll(() => {
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }),
  });
});

afterEach(cleanup);

describe("V2 interactions", () => {
  it("unlocks the entrance with the keyboard", () => {
    const onEnter = vi.fn();
    render(<ImmersiveEntrance onEnter={onEnter} />);
    const entrance = screen.getByRole("slider");
    const button = screen.getByRole("button", { name: /继续拖动以解锁/ });

    expect(button.hasAttribute("disabled")).toBe(true);
    fireEvent.keyDown(entrance, { key: "ArrowRight" });
    expect(button.hasAttribute("disabled")).toBe(false);
    fireEvent.click(button);
    expect(onEnter).toHaveBeenCalledOnce();
  });

  it("supports keyboard rotation and clickable drink layers", () => {
    render(<DrinkLab />);
    const stage = screen.getByRole("group", { name: /方向键也可旋转/ });
    fireEvent.keyDown(stage, { key: "ArrowRight" });
    expect(stage.style.getPropertyValue("--drink-rotate")).toBe("4deg");

    fireEvent.click(screen.getByRole("button", { name: /拆开这杯饮品/ }));
    const recipe = screen.getByRole("button", { name: /配方.*正式名称/ });
    fireEvent.pointerDown(recipe);
    fireEvent.click(recipe);
    expect(recipe.getAttribute("aria-pressed")).toBe("true");
  });

  it("switches proposal directions and reveals the execution checklist", () => {
    render(<ProposalStory />);
    fireEvent.click(screen.getByRole("button", { name: /72H 场景小试/ }));
    expect(screen.getByText("小试执行清单")).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: /展开执行清单/ }));
    expect(screen.getByText(/第 3 步：在私有预览中审完文案/)).toBeTruthy();
  });
});
