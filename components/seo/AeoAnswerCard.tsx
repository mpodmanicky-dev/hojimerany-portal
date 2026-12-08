import React from "react";
import { IconCheck, IconShield } from "@/components/ui/Icons";

export interface AeoComparisonTable {
  title: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface AeoAnswerCardProps {
  headline: string;
  summary: string;
  keyTakeaways: string[];
  evidenceNote: string;
  accentColor?: string;
  comparisonTable?: AeoComparisonTable;
}

/**
 * Štruktúrovaný Answer-First (BLUF) komponent pripravený pre Google AI Overviews,
 * AI Mode Query Fan-Out a Agentic Search (AEO/GEO) pre odborné články schválené lekárom.
 */
export default function AeoAnswerCard({
  headline,
  summary,
  keyTakeaways,
  evidenceNote,
  accentColor = "#0e8388",
  comparisonTable,
}: AeoAnswerCardProps) {
  return (
    <section
      aria-label={headline}
      data-aeo="direct-answer"
      className="flex flex-col gap-6"
    >
      <div
        className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-clinical-blue/10 flex flex-col gap-4"
        style={{ borderLeftWidth: "5px", borderLeftColor: accentColor }}
      >
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-teal">
          <IconShield size={16} className="text-accent-teal shrink-0" />
          <span>{headline}</span>
        </div>

        <p
          data-speakable="true"
          className="text-base sm:text-lg text-clinical-blue font-medium leading-relaxed"
        >
          {summary}
        </p>

        <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          {keyTakeaways.map((point, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm text-clinical-blue/85 leading-snug"
            >
              <IconCheck
                size={16}
                className="text-accent-mint shrink-0 mt-0.5"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <p className="text-xs text-clinical-blue/65 pt-2">{evidenceNote}</p>
      </div>

      {comparisonTable && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-clinical-blue/10 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl sm:text-2xl font-bold text-clinical-blue tracking-tight">
              {comparisonTable.title}
            </h2>
            <p className="text-sm text-clinical-blue/70">
              {comparisonTable.caption}
            </p>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="sr-only">{comparisonTable.caption}</caption>
              <thead>
                <tr className="border-b-2 border-clinical-blue/15 text-xs uppercase tracking-wider text-clinical-blue">
                  {comparisonTable.columns.map((col, idx) => (
                    <th key={idx} scope="col" className="py-3 pr-4 font-bold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonTable.rows.map((row, rowIdx) => (
                  <tr
                    key={rowIdx}
                    className="border-b border-clinical-blue/10 last:border-b-0 align-top"
                  >
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className={`py-3.5 pr-4 leading-relaxed ${
                          cellIdx === 0
                            ? "font-semibold text-clinical-blue"
                            : "text-clinical-blue/80"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
