import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../src/App";
import "@testing-library/jest-dom/vitest";
import { WeatherProvider } from "../src/context/WeatherContext";

describe("Express App", () => {
  beforeEach(() => {
    render(
      <WeatherProvider>
        <App />
      </WeatherProvider>,
    );
  });

  it('should have an <h1> header element with the content of "Weather App"', () => {
    expect(
      screen.getByRole("heading", { name: /Weather App/i }),
    ).toBeInTheDocument();
  });
});
