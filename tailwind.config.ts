import type { Config } from "tailwindcss";

/**
 * Design tokens sampled from the mockups (docs/task/design).
 * Loaded from src/app/globals.css via the `@config` directive.
 */
const config: Config = {
  theme: {
    extend: {
      colors: {
        cream: "#f8f4e0", // page background
        sand: {
          DEFAULT: "#e9dcc1", // panels, table header, grid cells
          dark: "#d6c8a8", // hover / pressed surfaces
        },
        ink: "#141210", // text and outlines
        navy: {
          DEFAULT: "#45547b", // primary button, active states
          dark: "#3f4c69", // hover, user badge
        },
        terracotta: {
          DEFAULT: "#b0694d", // remove action, tile accents
          dark: "#8f4c33", // form error text (5:1+ contrast on cream)
        },
        sage: "#507a65", // add action
        fern: "#759b8a",
        mustard: "#ca9944",
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-body)", "Arial Narrow", "sans-serif"],
      },
      borderWidth: {
        3: "3px",
      },
      boxShadow: {
        sketch: "2px 2px 0 0 #141210",
      },
    },
  },
};

export default config;
