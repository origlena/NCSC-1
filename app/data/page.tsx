import type { Metadata } from 'next';
import { Calculator, Database, Info } from 'lucide-react';
import { ResearchChartsSection } from '@/components/charts/ResearchChartsSection';
import { DataTablesSection } from '@/components/data-tables/DataTablesSection';
import { MeasurementWorkflowDiagram } from '@/components/diagrams/MeasurementWorkflowDiagram';
import {
  HeroTextReveal,
  ScrollRule,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { experimentDataset } from '@/content/methodology';
import { researchContent } from '@/content/research';
import { validateExperimentDataset } from '@/lib/data-validation';
import { researchConfig } from '@/lib/research-config';
import {
  buildBreadcrumbJsonLd,
  buildDatasetJsonLd,
  buildPageMetadata,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Irrigation Data Tables, Formulas & Charts',
  description:
    "Inspect Farm Origlena's irrigation water-saving formulas, structured mung bean growth logs, soil-moisture tables, and real-data chart readiness framework.",
  pathname: '/data',
  keywords: [
    'irrigation water saving calculation formula',
    'percentage water reduction agriculture',
    'mung bean growth dataset',
    'soil moisture data log',
    'farm water use efficiency analysis',
  ],
});

const dataBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'Data Collection & Results', pathname: '/data' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(dataBreadcrumbs);
const datasetJsonLd = buildDatasetJsonLd();

export default function DataPage() {
  const validation = validateExperimentDataset(experimentDataset);
  const isPending = !validation.hasAnyMeasurements;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={datasetJsonLd} />
      <Breadcrumbs items={dataBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            Quantitative Analysis Framework · {researchConfig.status.label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            Data Collection &amp; Results
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
            Structured measurement tables, validated calculation functions, and
            real-data chart containers engineered to populate automatically once
            verified trial observations are recorded.
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Prominent Data-Pending State */}
      {isPending && (
        <section
          aria-labelledby="data-pending-heading"
          className="mt-8 rounded-xl border border-[#285B3A]/25 bg-[#DCECF0]/40 p-6 sm:p-8"
        >
          <div className="flex items-start gap-4">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#285B3A]"
              aria-hidden="true"
            >
              <Database className="h-5 w-5" />
            </div>
            <div>
              <h2
                id="data-pending-heading"
                className="font-serif text-2xl text-[#202A23]"
              >
                Experimental Data Pending
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#202A23] sm:text-base">
                Experimental data collection is pending. Charts and quantitative
                findings will be published after measurements are recorded and
                analysed.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                No placeholder datasets, simulated growth curves, or estimated
                water-saving percentages are plotted on this page.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Animated Measurement-to-Analysis Pipeline */}
      <section aria-labelledby="pipeline-heading" className="mt-10">
        <h2 id="pipeline-heading" className="sr-only">
          Measurement-to-Analysis Pipeline
        </h2>
        <MeasurementWorkflowDiagram />
      </section>

      {/* Structured Data Tables */}
      <section aria-labelledby="tables-heading" className="mt-12">
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            01. Measurement Logs
          </p>
          <h2
            id="tables-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Structured Data Tables
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Switch between the four experimental record sheets designed for
            volumetric water tracking, mung bean growth measurements, soil
            moisture checks, and final group comparisons.
          </p>
        </div>

        <DataTablesSection dataset={experimentDataset} />
      </section>

      {/* Calculation Logic */}
      <section
        aria-labelledby="calculations-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            02. Quantitative Methodology
          </p>
          <h2
            id="calculations-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Calculation Logic &amp; Edge-Case Safeguards
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            All quantitative summaries are computed programmatically via tested
            functions in <code className="font-mono text-xs text-[#202A23]">lib/calculations.ts</code>{' '}
            to prevent transcription or arithmetic errors.
          </p>
        </div>

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="flex items-center gap-2 text-xs font-medium text-[#285B3A]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Formula 01</span>
              </div>
              <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                Total Water Supplied per Pot
              </h3>
              <p className="mt-3 rounded-lg bg-[#F8F6EF] p-3 font-mono text-xs text-[#202A23]">
                Total_pot = Σ Water_recorded (mL)
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#5B685E]">
                Sum of all valid non-negative irrigation volumes logged for an
                individual pot across the experiment. Pots with no valid records
                return <code className="font-mono">null</code> rather than zero so
                unmeasured pots never distort averages.
              </p>
            </article>
          </StaggerItem>

          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="flex items-center gap-2 text-xs font-medium text-[#285B3A]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Formula 02</span>
              </div>
              <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                Mean Water Supplied per Group
              </h3>
              <p className="mt-3 rounded-lg bg-[#F8F6EF] p-3 font-mono text-xs text-[#202A23]">
                Mean_group = (Σ Total_pot) / n_valid
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#5B685E]">
                Sum of individual valid pot totals divided strictly by the number
                of valid measured pots (<code className="font-mono">n_valid</code>
                ). Safely returns <code className="font-mono">null</code> when no
                valid pots exist.
              </p>
            </article>
          </StaggerItem>

          <StaggerItem hoverLift className="h-full">
            <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md">
              <div className="flex items-center gap-2 text-xs font-medium text-[#285B3A]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
                <span>Formula 03</span>
              </div>
              <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                Percentage Water Reduction
              </h3>
              <p className="mt-3 rounded-lg bg-[#F8F6EF] p-3 font-mono text-xs text-[#202A23]">
                ((Mean_A − Mean_B) / Mean_A) × 100
              </p>
              <p className="mt-3 text-xs leading-relaxed text-[#5B685E]">
                Guards against division by zero and missing values. If the result
                is negative (Group B used more water than Group A), it is
                explicitly classified as higher usage—never interpreted as a water
                saving.
              </p>
            </article>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* Charts */}
      <section
        aria-labelledby="charts-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="mb-6 max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            03. Visual Analysis Suite
          </p>
          <h2
            id="charts-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Charts &amp; Quantitative Visualizations
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Powered by Recharts and wired directly to the validated dataset
            schema. Each chart displays explicit axis units, sample sizes, and
            empty-state documentation until verified experimental data are
            published.
          </p>
        </div>

        <ResearchChartsSection dataset={experimentDataset} />
      </section>

      {/* Future Dataset Schema Reference */}
      <section
        aria-labelledby="schema-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#285B3A]"
              aria-hidden="true"
            />
            <div>
              <h2
                id="schema-heading"
                className="font-serif text-2xl text-[#202A23]"
              >
                Data Ingestion Schema (CSV / JSON Ready)
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#5B685E]">
                Once notebook measurements are verified, records can be added to{' '}
                <code className="font-mono text-xs text-[#202A23]">
                  content/methodology.ts
                </code>{' '}
                (or parsed from CSV via{' '}
                <code className="font-mono text-xs text-[#202A23]">
                  parseIrrigationCsv
                </code>
                ) using the following column definitions:
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-3">
                <div className="rounded-lg bg-[#F8F6EF] p-4">
                  <p className="text-xs font-semibold text-[#285B3A]">
                    Irrigation Record
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#202A23]">
                    id, date (YYYY-MM-DD), dayNumber, potId, group (A|B),
                    waterSuppliedMl, notes?
                  </p>
                </div>
                <div className="rounded-lg bg-[#F8F6EF] p-4">
                  <p className="text-xs font-semibold text-[#285B3A]">
                    Plant-Growth Record
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#202A23]">
                    id, date, dayNumber, potId, group, plantHeightCm, leafCount,
                    healthObservation?
                  </p>
                </div>
                <div className="rounded-lg bg-[#F8F6EF] p-4">
                  <p className="text-xs font-semibold text-[#285B3A]">
                    Soil-Moisture Record
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-[#202A23]">
                    id, date, dayNumber, potId, group, methodUsed,
                    moistureReading, unit, irrigationTriggered
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discussion Framework, Limitations & Future Scope (Section 13) */}
      <section
        aria-labelledby="discussion-limitations-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            04. Interpretation Framework &amp; Boundaries
          </p>
          <h2
            id="discussion-limitations-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Discussion Criteria, Limitations &amp; Future Scope
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            The final discussion will be written strictly after measurements are
            completed and analyzed. The interpretation framework and study
            limitations below are established in advance to prevent confirmation
            bias.
          </p>
        </div>

        <StaggerGroup className="mt-6 grid gap-5 md:grid-cols-3">
          {researchContent.discussionAndLimitations.discussionScenarios.map(
            (scenario, index) => (
              <StaggerItem key={scenario.title} hoverLift className="h-full">
                <article className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 transition-shadow duration-200 hover:shadow-md">
                  <p className="font-mono text-xs text-[#285B3A]">
                    Outcome Case 0{index + 1}
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-[#202A23]">
                    {scenario.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                    {scenario.detail}
                  </p>
                </article>
              </StaggerItem>
            )
          )}
        </StaggerGroup>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-serif text-2xl text-[#202A23]">
              Limitations of the Study
            </h3>
            <ol className="mt-4 space-y-3 text-sm">
              {researchContent.discussionAndLimitations.limitations.map(
                (limitation, idx) => (
                  <li key={limitation.title} className="flex gap-3">
                    <span className="font-mono text-xs font-semibold text-[#285B3A] tabular-nums">
                      0{idx + 1}.
                    </span>
                    <p className="leading-relaxed text-[#5B685E]">
                      <strong className="font-semibold text-[#202A23]">
                        {limitation.title}:{' '}
                      </strong>
                      {limitation.detail}
                    </p>
                  </li>
                )
              )}
            </ol>
          </div>

          <div className="rounded-xl border border-[#202A23]/12 bg-[#E5F1E7]/50 p-6 sm:p-8 lg:col-span-5">
            <h3 className="font-serif text-2xl text-[#202A23]">Future Scope</h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
              Planned avenues for extending this investigation beyond the
              initial pot trial:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-[#202A23]">
              {researchContent.discussionAndLimitations.futureScope.map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-[#285B3A]"
                    >
                      ·
                    </span>
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
