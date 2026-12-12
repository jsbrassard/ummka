import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import { GiphyAttribution } from "./GiphyAttribution.tsx";

afterEach(cleanup);

test("without the bundled mark the footer names GIPHY in text", () => {
  const { container } = render(<GiphyAttribution label="Powered by GIPHY" />);
  expect(container.textContent).toBe("Powered by GIPHY");
  expect(container.querySelector("img")).toBeNull();
});

test("the approved mark keeps the attribution as its accessible name", () => {
  const { container } = render(
    <GiphyAttribution label="Powered by GIPHY" mark="/assets/mark.svg" />,
  );
  const mark = screen.getByRole("img", { name: "Powered by GIPHY" });
  expect(mark.getAttribute("src")).toBe("/assets/mark.svg");
  expect(container.textContent).toBe("");
});
