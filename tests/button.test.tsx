import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { Button } from "../packages/registry/src/ui/button";

describe("Button", () => {
  it("uses ozui defaults and forwards interaction", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveClass("bg-primary", "h-9");
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports Base UI render and disabled state", () => {
    render(<Button disabled nativeButton={false} render={<a href="#target" />}>Unavailable</Button>);
    expect(screen.getByRole("button", { name: "Unavailable" })).toHaveAttribute("aria-disabled", "true");
  });
});
