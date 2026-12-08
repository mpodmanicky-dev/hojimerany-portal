import type { Preview } from "@storybook/nextjs-vite";
import "../app/globals.css";

const preview: Preview = {
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: "clinical-surface",
      values: [
        { name: "clinical-surface", value: "#f8fafc" },
        { name: "white", value: "#ffffff" },
        { name: "clinical-blue", value: "#1a4b75" },
        { name: "accent-mint", value: "#22a39f" },
      ],
    },
    options: {
      storySort: {
        order: [
          "00 Foundations",
          "01 UI Primitives",
          "02 Layout & Navigation",
          "03 Pharma & Conversion",
          "04 Clinical Journeys & AEO",
        ],
      },
    },
    a11y: {
      test: "todo",
    },
  },
  tags: ["autodocs"],
};

export default preview;
