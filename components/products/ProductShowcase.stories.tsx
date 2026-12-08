import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Aqvitox from "./aqvitox";
import Mesitran from "./mesitran";
import Aqvidine from "./aqvidine";

const meta = {
  title: "03 Pharma & Conversion/Product Showcases",
  component: Aqvitox,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-5xl mx-auto py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Aqvitox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Step1Aqvitox: Story = {
  render: () => <Aqvitox />,
};

export const Step2Mesitran: Story = {
  render: () => <Mesitran />,
};

export const Step3Aqvidine: Story = {
  render: () => <Aqvidine />,
};
