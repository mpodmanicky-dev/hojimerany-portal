import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import FaqAccordion from "./FaqAccordion";
import { LONG_TAIL_FAQS } from "@/constants/healingGuide";

const meta = {
  title: "01 UI Primitives/FaqAccordion",
  component: FaqAccordion,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-3xl mx-auto py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FaqAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PortalLongTailFaqs: Story = {
  args: {
    items: LONG_TAIL_FAQS,
  },
};
