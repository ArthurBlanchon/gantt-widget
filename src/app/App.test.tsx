/**
 * The timeline fits the widget's panel: in a short Grist panel, the last rows
 * stay reachable by scrolling the timeline.
 */
import "@testing-library/jest-dom/vitest"
import { screen } from "@testing-library/react"
import { expect, it } from "vitest"
import { renderWithGrist } from "grist-widget-sdk/emulator/testing"

import App, { GRIST_OPTIONS } from "./App"

const rows = Array.from({ length: 12 }, (_, i) => ({
  Group_name: `Group ${Math.floor(i / 4) + 1}`,
  Sequence_name: `Sequence ${i + 1}`,
  Event_name: `Event ${i + 1}`,
  Event_start_date: new Date(Date.UTC(2026, 10, 1 + i)),
  Event_end_date: new Date(Date.UTC(2026, 10, 8 + i)),
}))

it("fits the panel's height, so a short panel never hides the last rows", async () => {
  renderWithGrist(<App />, { widget: GRIST_OPTIONS, rows })

  // The last row is rendered, in a layout no taller than the panel: the root is the
  // viewport's height, with no minimum that would push the timeline's bottom out of
  // the panel, where its scrolling can't reach.
  expect(await screen.findByText("Event 12")).toBeInTheDocument()
  const root = screen.getByRole("heading", { name: "Gantt" }).closest(".flex-col")
  expect(root).toHaveClass("h-svh")
  expect(root?.className).not.toMatch(/\bmin-h-/)
})
