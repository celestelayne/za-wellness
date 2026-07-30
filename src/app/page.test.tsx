// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Home from "./page";

describe("Home", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
  });

  it("shows only the breathing prompt for ten seconds after Begin is clicked", () => {
    render(<Home />);

    fireEvent.click(screen.getByRole("button", { name: "Begin" }));

    expect(screen.getByText("take one easy breath")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Begin" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();

    act(() => vi.advanceTimersByTime(9_999));
    expect(screen.getByText("take one easy breath")).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText("take one easy breath")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Begin" })).toBeInTheDocument();
  });
});
