import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import HojenieContent from "./HojenieContent";

const meta = {
  title: "04 Clinical Journeys & AEO/Hojenie Education Hub",
  component: HojenieContent,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-6xl mx-auto py-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof HojenieContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FullEducationHub: Story = {};
