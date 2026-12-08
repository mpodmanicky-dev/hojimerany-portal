import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Logo from "./Logo";

const meta = {
  title: "01 UI Primitives/Logo",
  component: Logo,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    variant: { control: "select", options: ["light", "dark"] },
  },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LightOnHeader: Story = {
  args: { variant: "light", size: "md" },
  parameters: {
    backgrounds: { default: "accent-mint" },
  },
};

export const DarkOnSurface: Story = {
  args: { variant: "dark", size: "lg" },
  parameters: {
    backgrounds: { default: "white" },
  },
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-5 p-6 bg-white rounded-2xl">
      <Logo variant="dark" size="sm" />
      <Logo variant="dark" size="md" />
      <Logo variant="dark" size="lg" />
    </div>
  ),
};
