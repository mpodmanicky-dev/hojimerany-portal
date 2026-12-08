import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import PharmacyModal from "./PharmacyModal";

const meta = {
  title: "03 Pharma & Conversion/PharmacyModal",
  component: PharmacyModal,
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    productKey: {
      control: "select",
      options: ["aqvitox", "mesitran", "aqvidine"],
    },
  },
  args: {
    isOpen: true,
    onClose: () => {},
    sourceContext: "storybook",
  },
} satisfies Meta<typeof PharmacyModal>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AqvitoxOffers: Story = {
  args: { productKey: "aqvitox" },
};

export const MesitranOffers: Story = {
  args: { productKey: "mesitran" },
};

export const AqvidineOffers: Story = {
  args: { productKey: "aqvidine" },
};
