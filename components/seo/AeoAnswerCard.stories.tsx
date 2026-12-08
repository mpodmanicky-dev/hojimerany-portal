import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import AeoAnswerCard from "./AeoAnswerCard";
import { HEALING_TOPICS } from "@/constants/healingGuide";
import { DETAILED_PRODUCTS } from "@/constants/products";

const burnTopic = HEALING_TOPICS[0];

const meta = {
  title: "04 Clinical Journeys & AEO/AEO Answer Card (Template)",
  component: AeoAnswerCard,
  parameters: {
    layout: "padded",
  },
  decorators: [
    (Story) => (
      <div className="max-w-5xl mx-auto py-6">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AeoAnswerCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DirectAnswerTemplate: Story = {
  args: {
    headline: "AEO Answer-First blok (Šablóna pre lekárom schválený obsah)",
    summary: burnTopic.excerpt,
    keyTakeaways: burnTopic.protocol.slice(0, 3).map((s) => s.title),
    evidenceNote:
      "Šablóna pripravená pre odbornú redakciu — pred publikáciou doplniť meno recenzujúceho lekára a dátum revízie.",
    accentColor: burnTopic.accentColor,
  },
};

export const ProductMatrixComparisonTemplate: Story = {
  args: {
    headline: "Prehľad schválených zdravotníckych pomôcok portálu",
    summary:
      "Štruktúrovaná porovnávacia tabuľka generovaná priamo z registrovaných údajov produktov (ŠÚKL / ADC / MDR trieda IIb).",
    keyTakeaways: DETAILED_PRODUCTS.slice(0, 3).map(
      (p) => `${p.name} (${p.suklCode})`
    ),
    evidenceNote: "Zdroj: schválené produktové dáta v constants/products.ts.",
    accentColor: "#1a4b75",
    comparisonTable: {
      title: "Porovnanie produktov portálu Hojímerany.sk",
      caption: "Základné regulačné a aplikačné údaje z katalógu produktov",
      columns: ["Produkt", "Úloha v protokole", "Účinné zloženie", "Registrácia"],
      rows: DETAILED_PRODUCTS.map((p) => [
        p.name,
        p.role,
        p.activeIngredients,
        `${p.suklCode} · ${p.ceCertification}`,
      ]),
    },
  },
};
