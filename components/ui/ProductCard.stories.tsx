import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ProductCard from "./ProductCard";
import { DETAILED_PRODUCTS } from "@/constants/products";

const meta = {
  title: "03 Pharma & Conversion/ProductCard",
  component: ProductCard,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-4xl mx-auto py-4">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const AqvitoxD: Story = {
  args: { product: DETAILED_PRODUCTS[0] },
};

export const LMesitranSoft: Story = {
  args: { product: DETAILED_PRODUCTS[1] },
};

export const LMesitranOintment: Story = {
  args: { product: DETAILED_PRODUCTS[2] },
};

export const AqvidineIodine: Story = {
  args: { product: DETAILED_PRODUCTS[3] },
};
