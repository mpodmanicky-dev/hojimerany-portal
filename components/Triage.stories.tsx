import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Triage from "./Triage";

const meta = {
  title: "04 Clinical Journeys & AEO/Triage Decision Tree",
  component: Triage,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-4xl mx-auto py-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Triage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InteractiveTriage: Story = {};
