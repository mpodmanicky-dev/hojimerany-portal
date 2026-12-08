import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SweepButton, SweepLink, type SweepVariant } from "./SweepButton";

const meta = {
  title: "01 UI Primitives/SweepButton",
  component: SweepButton,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["clinical", "mint", "teal", "solid-clinical", "mesitran"],
    },
  },
  args: {
    children: "Sprievodca liečbou",
    variant: "clinical",
  },
} satisfies Meta<typeof SweepButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Clinical: Story = {
  args: { variant: "clinical", children: "Katalóg produktov" },
};

export const Mint: Story = {
  args: { variant: "mint", children: "Sprievodca liečbou" },
};

export const SolidClinical: Story = {
  args: { variant: "solid-clinical", children: "Kúpiť v lekárni" },
};

export const Mesitran: Story = {
  args: { variant: "mesitran", children: "L-Mesitran Soft" },
};

export const AllVariants: Story = {
  render: () => {
    const variants: { variant: SweepVariant; label: string }[] = [
      { variant: "clinical", label: "Clinical Outline" },
      { variant: "mint", label: "Accent Mint" },
      { variant: "teal", label: "Accent Teal" },
      { variant: "solid-clinical", label: "Solid Clinical" },
      { variant: "mesitran", label: "Mesitran Honey" },
    ];
    return (
      <div className="flex flex-wrap gap-4 items-center p-6">
        {variants.map((item) => (
          <SweepButton key={item.variant} variant={item.variant}>
            {item.label}
          </SweepButton>
        ))}
        <SweepLink href="/sprievodca" variant="solid-clinical">
          SweepLink CTA →
        </SweepLink>
      </div>
    );
  },
};
