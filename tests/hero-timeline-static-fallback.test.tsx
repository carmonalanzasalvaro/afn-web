import "@testing-library/jest-dom/vitest";
import { fireEvent, render, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HeroTimelineSection } from "../src/components/sections/hero-timeline";

vi.mock("next/image", () => ({
  default: ({ alt = "" }: { alt?: string }) => <span aria-label={alt} role="img" />,
}));

vi.mock("../src/components/sections/hero-model", () => ({
  HeroModel: () => <div data-testid="hero-model" />,
}));

vi.mock("../src/components/ui/green-field-morph-canvas", () => ({
  GreenFieldMorphCanvas: () => <div data-testid="green-field-morph-canvas" />,
}));

vi.mock("../src/components/ui/floating-particles-background", () => ({
  FloatingParticlesBackground: () => <div data-testid="floating-particles-background" />,
}));

describe("HeroTimelineSection static process fallback", () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query.includes("prefers-reduced-motion"),
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    class ResizeObserverMock {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    }

    vi.stubGlobal("ResizeObserver", ResizeObserverMock);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("renders the Spanish fallback timeline content and phase controls", () => {
    render(<HeroTimelineSection locale="es" />);

    const staticProcess = document.querySelector('[data-task7-static-process="true"]');
    expect(staticProcess).toBeInTheDocument();
    expect(within(staticProcess as HTMLElement).getByText("proceso AFN")).toBeInTheDocument();
    expect(within(staticProcess as HTMLElement).getByText("Del bloqueo al sistema en uso.")).toBeInTheDocument();

    const phaseArticles = Array.from(
      (staticProcess as HTMLElement).querySelectorAll('[data-task4-static-phase="true"]'),
    );
    expect(phaseArticles).toHaveLength(5);

    for (const title of [
      "Diagnóstico operativo",
      "Alcance con prioridades",
      "Sistemas prácticos",
      "Lanzamiento conectado",
      "Mejora y soporte",
    ]) {
      expect(within(staticProcess as HTMLElement).getByRole("heading", { name: title })).toBeInTheDocument();
    }

    expect(
      within(staticProcess as HTMLElement).getByRole("button", { name: "fase 01: Diagnóstico operativo" }),
    ).toHaveAttribute("aria-current", "step");
    expect(
      within(staticProcess as HTMLElement).getByRole("button", { name: "fase 05: Mejora y soporte" }),
    ).toBeInTheDocument();
  });

  it("updates the static phase control state when a later phase is selected", () => {
    render(<HeroTimelineSection locale="es" />);

    const staticProcess = document.querySelector('[data-task7-static-process="true"]') as HTMLElement;
    const firstPhase = within(staticProcess).getByRole("button", { name: "fase 01: Diagnóstico operativo" });
    const finalPhase = within(staticProcess).getByRole("button", { name: "fase 05: Mejora y soporte" });

    expect(firstPhase).toHaveAttribute("aria-current", "step");
    expect(finalPhase).not.toHaveAttribute("aria-current");

    fireEvent.click(finalPhase);

    expect(firstPhase).not.toHaveAttribute("aria-current");
    expect(finalPhase).toHaveAttribute("aria-current", "step");
    expect(finalPhase).toHaveAttribute("data-active", "true");
  });
});
