import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckSquare } from 'lucide-react';
import { PotRotationDiagram } from '@/components/diagrams/PotRotationDiagram';
import { ExperimentDiagram } from '@/components/experiment-diagram/ExperimentDiagram';
import { MethodologyScrollSteps } from '@/components/methodology/MethodologyScrollSteps';
import {
  HeroTextReveal,
  ScrollRule,
  StaggerGroup,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { GroupComparisonVisual } from '@/components/research-cards/GroupComparisonVisual';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { EditorialFigure } from '@/components/ui/EditorialFigure';
import { methodologyContent } from '@/content/methodology';
import { researchConfig } from '@/lib/research-config';
import {
  buildBreadcrumbJsonLd,
  buildHowToJsonLd,
  buildPageMetadata,
} from '@/lib/seo';
import controlledPotPlate from '@/src/assets/images/controlled_pot_setup_illustration_1795846278049.jpg';

export const metadata: Metadata = buildPageMetadata({
  title: 'Experimental Design & 9-Step Methodology',
  description:
    "Review Farm Origlena's controlled 8-pot farm experiment comparing fixed-schedule vs. soil-moisture-informed irrigation in mung bean, with 9-step methodology.",
  pathname: '/experiment',
  keywords: [
    'controlled pot experiment methodology',
    'fixed vs soil-moisture irrigation',
    'mung bean pot experiment setup',
    'farm irrigation protocol',
    'low-cost soil moisture experiment',
    'pot rotation experimental design',
  ],
});

const experimentBreadcrumbs = [
  { name: 'Farm Origlena', pathname: '/' },
  { name: 'Experimental Design & Methodology', pathname: '/experiment' },
];
const breadcrumbJsonLd = buildBreadcrumbJsonLd(experimentBreadcrumbs);
const howToJsonLd = buildHowToJsonLd(
  methodologyContent.steps,
  methodologyContent.materials
);

export default function ExperimentPage() {
  const { experiment } = researchConfig;

  const proposedDesignSpecs = [
    {
      label: 'Proposed Replicates per Group',
      value: `${experiment.proposedPotsPerGroup} pots`,
      detail: `Group A (${experiment.groupA.potIds.join(', ')}) and Group B (${experiment.groupB.potIds.join(', ')})`,
    },
    {
      label: 'Proposed Total Pots',
      value: `${experiment.proposedTotalPots} pots`,
      detail: 'Configurable in lib/research-config.ts if final trial count changes',
    },
    {
      label: 'Study Crop',
      value: `${researchConfig.project.studyCropCommon} (${researchConfig.project.studyCropScientific})`,
      detail: 'Single uniform seed batch sown on the same date',
    },
    {
      label: 'Growing Medium & Containers',
      value: 'Uniform soil & identical pots',
      detail: `${experiment.growingMediumLabel}; ${experiment.potSpecificationLabel}`,
    },
    {
      label: 'Growing Conditions',
      value: 'Matched ambient environment',
      detail: 'Shared sunlight exposure, temperature, and airflow across all pots',
    },
    {
      label: 'Planned Duration & Intervals',
      value: experiment.proposedDurationLabel,
      detail: experiment.observationIntervalLabel,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={howToJsonLd} />
      <Breadcrumbs items={experimentBreadcrumbs} />
      {/* Page Header */}
      <HeroTextReveal>
        <header className="max-w-3xl pb-8">
          <p className="text-xs font-medium text-[#285B3A]">
            Experimental Protocol · {researchConfig.status.label}
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-[#202A23] sm:text-5xl">
            Experimental Design &amp; Methodology
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#5B685E] sm:text-lg">
            {methodologyContent.designIntro}
          </p>
        </header>
      </HeroTextReveal>
      <ScrollRule />

      {/* Protocol Transparency Banner */}
      <div className="mt-8 rounded-xl border border-[#285B3A]/20 bg-[#DCECF0]/35 p-5 text-sm leading-relaxed text-[#202A23]">
        <p className="font-semibold text-[#285B3A]">
          Protocol Status: Proposed Design (Pre-Sowing)
        </p>
        <p className="mt-1 text-[#202A23]/85">
          All steps, replicate counts, and material checklists below document the{' '}
          <strong>proposed methodology</strong>. None of the active trial steps
          are marked completed until sowing and physical measurements occur.
        </p>
      </div>

      {/* Experimental Groups */}
      <section aria-labelledby="groups-heading" className="mt-12">
        <p className="text-xs font-medium text-[#285B3A]">
          01. Treatment Comparison
        </p>
        <h2
          id="groups-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Experimental Groups
        </h2>
        <div className="mt-6">
          <GroupComparisonVisual />
        </div>
      </section>

      {/* Proposed Experimental Design Specs */}
      <section
        aria-labelledby="design-specs-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <p className="text-xs font-medium text-[#285B3A]">
          02. Configurable Parameters
        </p>
        <h2
          id="design-specs-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Proposed Experimental Design
        </h2>

        <StaggerGroup className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {proposedDesignSpecs.map((spec) => (
            <StaggerItem key={spec.label} hoverLift className="h-full">
              <div className="h-full rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 transition-shadow duration-200 hover:shadow-md">
                <p className="text-xs font-medium text-[#5B685E]">
                  {spec.label}
                </p>
                <p className="mt-2 font-serif text-xl text-[#285B3A]">
                  {spec.value}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5B685E]">
                  {spec.detail}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
        <div className="mt-8">
          <EditorialFigure
            src={controlledPotPlate}
            alt="Minimalist editorial illustration of eight uniform experimental pots arranged in two rows with a graduated measuring cylinder, ruler, and field notebook"
            plateNumber="Plate IV · Conceptual Bench Layout"
            title="Controlled Pot Experiment & Measurement Apparatus"
            caption="Conceptual illustration of the planned two-group bench setup (Group A and Group B replicates), graduated volumetric measuring cylinder, plant-height ruler, and field logbook. Illustrative visual—physical sowing has not yet taken place."
            aspectClass="aspect-[16/9]"
          />
        </div>
      </section>

      {/* Original Experimental Diagram */}
      <section
        aria-labelledby="diagram-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <p className="text-xs font-medium text-[#285B3A]">
          03. Visual Schematic
        </p>
        <h2
          id="diagram-heading"
          className="mt-1 font-serif text-3xl text-[#202A23]"
        >
          Experimental Layout &amp; Measurement Flow
        </h2>
        <div className="mt-6 space-y-8">
          <ExperimentDiagram />
          <PotRotationDiagram />
        </div>
      </section>

      {/* Materials Checklist */}
      <section
        aria-labelledby="materials-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            04. Equipment &amp; Supplies
          </p>
          <h2
            id="materials-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Proposed Materials Checklist
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Low-cost, widely accessible materials selected so the trial remains
            transparent and reproducible in a student setting.
          </p>
        </div>

        <StaggerGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.04}>
          {methodologyContent.materials.map((item) => (
            <StaggerItem key={item.id} hoverLift className="h-full">
              <div className="flex h-full items-start gap-3 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-5 transition-shadow duration-200 hover:shadow-sm">
                <CheckSquare
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#285B3A]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#202A23]">
                    {item.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B685E]">
                    {item.purpose}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* 9-Step Methodology */}
      <section
        id="methodology"
        aria-labelledby="methodology-heading"
        className="mt-16 scroll-mt-24 pt-12"
      >
        <ScrollRule className="mb-12" />
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            05. Step-by-Step Procedure
          </p>
          <h2
            id="methodology-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Experimental Methodology
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Each procedural step below is explicitly tagged as{' '}
            <strong className="font-semibold text-[#202A23]">Proposed</strong>{' '}
            until verified completion is logged in the Research Journal.
          </p>
        </div>

        <MethodologyScrollSteps steps={methodologyContent.steps} />
      </section>

      {/* Experimental Variables */}
      <section
        aria-labelledby="variables-heading"
        className="mt-16 border-t border-[#202A23]/12 pt-12"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#285B3A]">
            06. Experimental Rigour
          </p>
          <h2
            id="variables-heading"
            className="mt-1 font-serif text-3xl text-[#202A23]"
          >
            Experimental &amp; Controlled Variables
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5B685E]">
            Water use will not be evaluated independently of plant growth,
            because reduced water supplied is meaningful only when plants remain
            comparable and healthy.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
            <p className="font-mono text-xs text-[#285B3A]">
              Independent Variable
            </p>
            <h3 className="mt-1 font-serif text-xl text-[#202A23]">
              {methodologyContent.independentVariable.name}
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#5B685E]">
              {methodologyContent.independentVariable.levels.map((level) => (
                <li key={level}>· {level}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
            <p className="font-mono text-xs text-[#285B3A]">
              Dependent Variables
            </p>
            <h3 className="mt-1 font-serif text-xl text-[#202A23]">
              Primary &amp; Supporting Measurements
            </h3>
            <ul className="mt-3 space-y-1.5 text-sm text-[#5B685E]">
              {methodologyContent.dependentVariables.map((item) => (
                <li key={item.name} className="flex justify-between gap-4">
                  <span className="text-[#202A23]">{item.name}</span>
                  <span className="text-xs text-[#5B685E]">{item.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mt-8 font-serif text-2xl text-[#202A23]">
          Controlled Variables ({methodologyContent.controlledVariables.length})
        </h3>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#202A23]/12 bg-[#FFFFFF]">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead className="border-b border-[#202A23]/12 bg-[#F8F6EF] text-xs font-semibold text-[#202A23]">
              <tr>
                <th className="px-5 py-3.5">Controlled Variable</th>
                <th className="px-5 py-3.5">Standardization Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#202A23]/8">
              {methodologyContent.controlledVariables.map((item) => (
                <tr key={item.variable}>
                  <td className="px-5 py-4 font-medium text-[#202A23]">
                    {item.variable}
                  </td>
                  <td className="px-5 py-4 text-[#5B685E]">
                    {item.controlMethod}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <div>
            <p className="font-serif text-xl text-[#202A23]">
              Next: Data Collection Tables &amp; Analysis Framework
            </p>
            <p className="mt-1 text-sm text-[#5B685E]">
              Review the structured log tables, calculation formulas, and chart
              readiness.
            </p>
          </div>
          <Link
            href="/data"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#285B3A] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-colors hover:bg-[#1E462C]"
          >
            <span>Open Data &amp; Results</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
