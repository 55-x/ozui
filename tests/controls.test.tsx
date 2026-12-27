import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Checkbox } from "../packages/registry/src/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "../packages/registry/src/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../packages/registry/src/ui/tabs";

describe("interactive controls", () => {
  it("toggles a checkbox with Space", async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept terms" />);
    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });
    checkbox.focus();
    await user.keyboard(" ");
    expect(checkbox).toHaveAttribute("aria-checked", "true");
  });

  it("moves through a radio group with arrow keys", async () => {
    const user = userEvent.setup();
    render(<RadioGroup aria-label="Plan" defaultValue="basic"><RadioGroupItem aria-label="Basic" value="basic" /><RadioGroupItem aria-label="Pro" value="pro" /></RadioGroup>);
    const basic = screen.getByRole("radio", { name: "Basic" });
    basic.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "Pro" })).toHaveAttribute("aria-checked", "true");
  });

  it("switches tabs with arrow keys", async () => {
    const user = userEvent.setup();
    render(<Tabs defaultValue="one"><TabsList><TabsTrigger value="one">One</TabsTrigger><TabsTrigger value="two">Two</TabsTrigger></TabsList><TabsContent value="one">First panel</TabsContent><TabsContent value="two">Second panel</TabsContent></Tabs>);
    const first = screen.getByRole("tab", { name: "One" });
    first.focus();
    await user.keyboard("{ArrowRight}");
    const second = screen.getByRole("tab", { name: "Two" });
    expect(second).toHaveFocus();
    await user.keyboard("{Enter}");
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveTextContent("Second panel");
  });
});
