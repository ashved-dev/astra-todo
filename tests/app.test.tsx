import { render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../src/client/App";

describe("App", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ status: "ok" })
      })
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the Todoist2 root screen and health state", async () => {
    render(<App />);

    expect(screen.getByText("Todoist2")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Capture and organize work" })).toBeInTheDocument();
    expect(screen.getByLabelText("Quick add task")).toBeInTheDocument();

    await waitFor(() => expect(screen.getByRole("status")).toHaveTextContent("API ok"));
  });
});
