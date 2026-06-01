import { brand } from "@/lib/brand";
import { generateCSSVars } from "@/lib/tokens";

export function BrandStyles() {
  const css = `${generateCSSVars(brand)}

@font-face {
  font-family: "Funnel Display";
  src: url("/generated/brand/FunnelDisplay-VariableFont_wght.ttf") format("truetype");
  font-weight: 300 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Funnel Display Static";
  src: url("/generated/brand/FunnelDisplay-Light.ttf") format("truetype");
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: "Funnel Display Static";
  src: url("/generated/brand/FunnelDisplay-VariableFont_wght.ttf") format("truetype");
  font-weight: 400 900;
  font-style: normal;
  font-display: swap;
}

:root {
  --font-heading: "Funnel Display", var(--font-inter), "Inter", system-ui, sans-serif;
  --font-display-light: "Funnel Display Static", "Funnel Display", var(--font-inter), "Inter", system-ui, sans-serif;
}

`;
  return (
    <style
      dangerouslySetInnerHTML={{ __html: css }}
      suppressHydrationWarning
    />
  );
}
