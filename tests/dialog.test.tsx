import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { Button } from "../packages/registry/src/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "../packages/registry/src/ui/dialog";

describe("Dialog", () => {
  it("opens with its accessible title and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<Dialog><DialogTrigger render={<Button />}>Open settings</DialogTrigger><DialogContent><DialogTitle>Settings</DialogTitle><DialogDescription>Update your preferences.</DialogDescription></DialogContent></Dialog>);
    await user.click(screen.getByRole("button", { name: "Open settings" }));
    expect(screen.getByRole("dialog", { name: "Settings" })).toBeVisible();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("can hide the built-in close button", () => {
    render(<Dialog open><DialogContent showCloseButton={false}><DialogTitle>Notice</DialogTitle></DialogContent></Dialog>);
    expect(screen.getByRole("dialog", { name: "Notice" })).toBeVisible();
    expect(screen.queryByRole("button", { name: "Close dialog" })).not.toBeInTheDocument();
  });
});
