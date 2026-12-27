import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Badge } from "../packages/registry/src/ui/badge";

describe("Badge", () => {
  it("renders a semantic link through render", () => {
    render(<Badge variant="link" render={<a href="/docs" />}>Documentation</Badge>);
    expect(screen.getByRole("link", { name: "Documentation" })).toHaveAttribute("href", "/docs");
  });
});
