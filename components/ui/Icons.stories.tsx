import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  IconActivity,
  IconAlertTriangle,
  IconArrowRight,
  IconBandage,
  IconCart,
  IconCheck,
  IconClock,
  IconClose,
  IconFlame,
  IconHelp,
  IconShield,
  IconSparkles,
} from "./Icons";

const ICONS = [
  { name: "IconFlame", Component: IconFlame },
  { name: "IconBandage", Component: IconBandage },
  { name: "IconShield", Component: IconShield },
  { name: "IconActivity", Component: IconActivity },
  { name: "IconHelp", Component: IconHelp },
  { name: "IconAlertTriangle", Component: IconAlertTriangle },
  { name: "IconCheck", Component: IconCheck },
  { name: "IconCart", Component: IconCart },
  { name: "IconArrowRight", Component: IconArrowRight },
  { name: "IconClose", Component: IconClose },
  { name: "IconClock", Component: IconClock },
  { name: "IconSparkles", Component: IconSparkles },
];

function IconGallery({ size = 24 }: { size?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 max-w-3xl">
      {ICONS.map(({ name, Component }) => (
        <div
          key={name}
          className="bg-white rounded-xl p-4 border border-clinical-blue/10 flex flex-col items-center gap-2 text-clinical-blue"
        >
          <Component size={size} />
          <span className="text-xs font-mono text-clinical-blue/75">{name}</span>
        </div>
      ))}
    </div>
  );
}

const meta = {
  title: "01 UI Primitives/Icons",
  component: IconGallery,
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "range", min: 14, max: 40, step: 2 } },
  },
} satisfies Meta<typeof IconGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {
  args: { size: 24 },
};
