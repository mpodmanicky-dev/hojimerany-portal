import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SITE_CONFIG } from "@/constants/site";

const BRAND_TOKENS = [
  { name: "Background", token: "--background", hex: "#f8fafc", usage: "Hlavné plátno portálu" },
  { name: "Clinical Blue", token: "--clinical-blue", hex: "#1a4b75", usage: "Nadpisy, primárna autorita, CTA" },
  { name: "Accent Teal", token: "--accent-teal", hex: "#0e8388", usage: "Odkazy, aktívne stavy, klinické štítky" },
  { name: "Accent Mint", token: "--accent-mint", hex: "#22a39f", usage: "Header, akcentné linky, vizuálne kotvy" },
  { name: "Aqvitox Blue", token: "product-aqvitox", hex: "#085E95", usage: "Krok 1 · Výplach a biofilm (HClO)" },
  { name: "L-Mesitran Honey", token: "--mesitran", hex: "#d97706", usage: "Krok 2 · Vlhké hojenie medicínskym medom" },
  { name: "Aqvidine Iodine", token: "product-aqvidine", hex: "#F26F01", usage: "Krok 3 · Antiseptický PVP-jódový tyl" },
];

function BrandSystemShowcase() {
  return (
    <div className="max-w-5xl mx-auto p-6 flex flex-col gap-10 bg-background text-clinical-blue">
      <header className="flex flex-col gap-2">
        <span className="w-16 h-1 bg-accent-mint" />
        <h1 className="text-3xl font-extrabold tracking-tight">
          Hojímerany.sk — Dizajnový systém farmaceutického portálu
        </h1>
        <p className="text-sm text-clinical-blue/80 max-w-2xl leading-relaxed">
          Tokeny, produktová farebná architektúra (3-krokový klinický protokol) a regulačné označenia
          pre zdravotnícke pomôcky MDR triedy IIb v SR.
        </p>
      </header>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold uppercase tracking-wider text-accent-teal">
          Farebná paleta & produktové kódovanie
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BRAND_TOKENS.map((t) => (
            <div
              key={t.token}
              className="bg-white rounded-2xl p-4 shadow-sm border border-clinical-blue/10 flex flex-col gap-3"
            >
              <div
                className="h-16 w-full rounded-xl border border-black/5"
                style={{ backgroundColor: t.hex }}
              />
              <div className="flex flex-col gap-0.5">
                <span className="font-bold text-sm text-clinical-blue">{t.name}</span>
                <span className="font-mono text-xs text-accent-teal">{t.hex} · {t.token}</span>
                <span className="text-xs text-clinical-blue/70 pt-1">{t.usage}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold uppercase tracking-wider text-accent-teal">
          Regulačné štítky (ŠÚKL / ADC / MDR)
        </h2>
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-clinical-blue/10 flex flex-col gap-4">
          <div className="flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-3 py-1 rounded-full bg-clinical-blue/10 text-clinical-blue font-bold">
              ŠÚKL: P 99452
            </span>
            <span className="px-3 py-1 rounded-full bg-accent-teal/10 text-accent-teal font-bold">
              ADC: 8594165330018
            </span>
            <span className="px-3 py-1 rounded-full bg-accent-mint/20 text-clinical-blue font-bold">
              CE 2265 (MDR trieda IIb)
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FCB900]/20 text-[#92400E] font-bold">
              CE 0344 (DEKRA)
            </span>
          </div>
          <p className="text-xs text-clinical-blue/75 leading-relaxed">
            {SITE_CONFIG.complianceNotice}
          </p>
          <p className="text-xs text-clinical-blue/75 leading-relaxed">
            <strong>Farmakovigilancia:</strong> {SITE_CONFIG.pharmacovigilance.email} · {SITE_CONFIG.pharmacovigilance.phone}
          </p>
        </div>
      </section>
    </div>
  );
}

const meta = {
  title: "00 Foundations/Brand & Clinical Tokens",
  component: BrandSystemShowcase,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof BrandSystemShowcase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DesignTokens: Story = {};
