"use client";

import type { CSSProperties } from "react";
import type { PropertyControls } from "framer";

const ControlType = {
  String: "string",
  Color: "color",
  Number: "number",
  Enum: "enum",
} as const;

type TextureMaskPropertyControls = PropertyControls<TextureMaskProps>;

interface TextureMaskProps {
  textureSrc: string;
  textureAlt?: string;
  maskBlur?: number;
  maskColor?: string;
  maskSize?: number;
  maskPosition?: CSSProperties["maskPosition"];
  maskRepeat?: CSSProperties["maskRepeat"];
  opacity?: number;
  blendMode?: CSSProperties["mixBlendMode"];
  rotation?: number;
  backgroundColor?: string;
}

export function TextureMask({
  textureSrc,
  textureAlt = "Texture mask effect",
  maskBlur = 40,
  maskColor = "#ffffff",
  maskSize = 600,
  maskPosition = "center",
  maskRepeat = "repeat",
  opacity = 1,
  blendMode = "normal",
  rotation = 0,
  backgroundColor = "transparent",
}: TextureMaskProps) {
  return (
    <div
      aria-label={textureAlt}
      className="relative size-full overflow-hidden"
      style={{ backgroundColor }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundColor: maskColor,
          WebkitMaskImage: `url("${textureSrc}")`,
          maskImage: `url("${textureSrc}")`,
          WebkitMaskSize: `${maskSize}px`,
          maskSize: `${maskSize}px`,
          WebkitMaskPosition: maskPosition,
          maskPosition,
          WebkitMaskRepeat: maskRepeat,
          maskRepeat,
          filter: `blur(${maskBlur}px)`,
          opacity,
          mixBlendMode: blendMode,
          transform: `rotate(${rotation}deg)`,
        }}
      />
    </div>
  );
}

const textureMaskPropertyControls = {
  textureSrc: {
    type: ControlType.String,
    title: "Texture URL",
  },
  textureAlt: {
    type: ControlType.String,
    title: "Alt",
    defaultValue: "Texture mask effect",
  },
  maskColor: {
    type: ControlType.Color,
    title: "Color",
    defaultValue: "#ffffff",
  },
  maskBlur: {
    type: ControlType.Number,
    title: "Blur",
    defaultValue: 40,
    min: 0,
    max: 100,
    step: 1,
    unit: "px",
  },
  maskSize: {
    type: ControlType.Number,
    title: "Pattern Size",
    defaultValue: 600,
    min: 8,
    max: 2000,
    step: 1,
    unit: "px",
  },
  maskPosition: {
    type: ControlType.Enum,
    title: "Position",
    defaultValue: "center",
    options: [
      "center",
      "top",
      "bottom",
      "left",
      "right",
      "top left",
      "top right",
      "bottom left",
      "bottom right",
    ],
    optionTitles: [
      "Center",
      "Top",
      "Bottom",
      "Left",
      "Right",
      "Top Left",
      "Top Right",
      "Bottom Left",
      "Bottom Right",
    ],
  },
  maskRepeat: {
    type: ControlType.Enum,
    title: "Repeat",
    defaultValue: "repeat",
    options: ["repeat", "no-repeat", "repeat-x", "repeat-y", "space", "round"],
    optionTitles: ["Repeat", "No Repeat", "Repeat X", "Repeat Y", "Space", "Round"],
  },
  opacity: {
    type: ControlType.Number,
    title: "Opacity",
    defaultValue: 1,
    min: 0,
    max: 1,
    step: 0.01,
  },
  rotation: {
    type: ControlType.Number,
    title: "Rotation",
    defaultValue: 0,
    min: -180,
    max: 180,
    step: 1,
    unit: "°",
  },
  blendMode: {
    type: ControlType.Enum,
    title: "Blend Mode",
    defaultValue: "normal",
    options: [
      "normal",
      "multiply",
      "screen",
      "overlay",
      "darken",
      "lighten",
      "color-dodge",
      "color-burn",
      "hard-light",
      "soft-light",
      "difference",
      "exclusion",
      "hue",
      "saturation",
      "color",
      "luminosity",
    ],
    optionTitles: [
      "Normal",
      "Multiply",
      "Screen",
      "Overlay",
      "Darken",
      "Lighten",
      "Color Dodge",
      "Color Burn",
      "Hard Light",
      "Soft Light",
      "Difference",
      "Exclusion",
      "Hue",
      "Saturation",
      "Color",
      "Luminosity",
    ],
  },
  backgroundColor: {
    type: ControlType.Color,
    title: "Background",
    defaultValue: "transparent",
  },
};

void (textureMaskPropertyControls as unknown as TextureMaskPropertyControls);
