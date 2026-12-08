import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import ProductQuickJump from "@/components/products/ProductQuickJump";

const meta = {
  title: "02 Layout & Navigation/Portal Chrome",
  component: Header,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HeaderNavbar: Story = {
  render: () => (
    <div className="min-h-[260px] bg-background">
      <Header />
      <div className="pt-28 px-8 text-sm text-clinical-blue/70">
        Obsah portálu pod fixnou hlavičkou (klikni na hamburger pre fullscreen menu).
      </div>
    </div>
  ),
};

export const FooterCompliance: Story = {
  render: () => <Footer />,
};

export const CookieConsentBanner: Story = {
  render: () => (
    <div className="min-h-[280px] bg-background p-8 text-sm text-clinical-blue/70">
      GDPR lišta podľa Zákona č. 452/2021 Z. z. (zobrazí sa po 800 ms, ak nie je uložený súhlas).
      <CookieBanner />
    </div>
  ),
};

export const QuickJumpNavigation: Story = {
  render: () => (
    <div className="p-8 max-w-4xl mx-auto">
      <ProductQuickJump />
    </div>
  ),
};
