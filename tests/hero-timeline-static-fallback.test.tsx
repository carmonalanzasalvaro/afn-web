import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ProcessSection } from "../src/components/sections/process";

vi.mock("next/image", () => {
  const MockNextImage = ({ alt = "" }: { alt?: string }) => (
    <span aria-label={alt} role="img" />
  );
  MockNextImage.displayName = "MockNextImage";
  return { default: MockNextImage };
});

vi.mock("motion/react", async () => {
  const React = await import("react");
  const makeTag = (tag: keyof typeof React.JSX.IntrinsicElements) => {
    const MockMotionTag = ({ children, ...props }: React.ComponentPropsWithoutRef<typeof tag>) => {
      const domProps = {
        ...(props as React.ComponentPropsWithoutRef<"div"> & Record<string, unknown>),
      };
      delete domProps.whileInView;
      delete domProps.whileHover;
      delete domProps.viewport;
      delete domProps.animate;
      delete domProps.initial;
      delete domProps.transition;
      return React.createElement(tag, domProps, children);
    };
    MockMotionTag.displayName = `MockMotion${String(tag)}`;
    return MockMotionTag;
  };

  return {
    m: {
      div: makeTag("div"),
      span: makeTag("span"),
      p: makeTag("p"),
    },
    useScroll: () => ({ scrollYProgress: 0 }),
    useTransform: (_value: unknown, _input: unknown, output: unknown) =>
      Array.isArray(output) ? output[0] : output,
    useInView: () => true,
    useReducedMotion: () => true,
  };
});

describe("ProcessSection", () => {
  it("renders the Spanish process content with four steps and runtime assets", () => {
    render(<ProcessSection locale="es" />);

    expect(screen.getByText("Proceso")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Cómo lo hacemos" })).toBeInTheDocument();

    for (const title of [
      "Auditoría gratuita",
      "Propuesta a tu medida",
      "Desarrollo iterativo",
      "Lanzamiento y mantenimiento",
    ]) {
      expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    }

    const stepImages = screen.getAllByRole("img");
    expect(stepImages).toHaveLength(4);
    expect(screen.getByRole("img", { name: "Auditoría técnica" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Dirección y revisión" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Pruebas de interfaz" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Lanzamiento y seguimiento" })).toBeInTheDocument();
  });

  it("renders the English process content with localized step titles", () => {
    render(<ProcessSection locale="en" />);

    expect(screen.getByText("Process")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "How we do it" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Free audit" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Tailored proposal" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Iterative development" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Launch and maintenance" })).toBeInTheDocument();
  });
});
