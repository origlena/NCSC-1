'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BarChart3, LineChart as LineChartIcon, Layers, Sprout } from 'lucide-react';
import {
  buildGroupComparisonSummary,
  type ExperimentDataset,
} from '@/lib/calculations';

interface ResearchChartsSectionProps {
  dataset: ExperimentDataset;
}

interface EmptyChartCardProps {
  title: string;
  figureNumber: string;
  yAxisSpec: string;
  xAxisSpec: string;
  sampleSizeSpec: string;
  explanation: string;
  icon: typeof BarChart3;
}

function EmptyChartFrame({
  title,
  figureNumber,
  yAxisSpec,
  xAxisSpec,
  sampleSizeSpec,
  explanation,
  icon: Icon,
}: EmptyChartCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-xs text-[#5B685E]">{figureNumber}</p>
            <h3 className="mt-1 font-serif text-xl text-[#202A23]">{title}</h3>
          </div>
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8F6EF] text-[#285B3A]"
            aria-hidden="true"
          >
            <Icon className="h-4 w-4" />
          </div>
        </div>

        {/* Clean empty scientific plotting area — zero fake bars or fabricated series */}
        <div className="mt-5 flex min-h-[210px] flex-col items-center justify-center rounded-lg border border-dashed border-[#202A23]/20 bg-[#F8F6EF]/65 px-5 py-8 text-center">
          <p className="text-sm font-medium text-[#202A23]">
            Awaiting Verified Experimental Measurements
          </p>
          <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#5B685E]">
            {explanation}
          </p>
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-[#202A23]/10 pt-4 text-xs text-[#5B685E] sm:grid-cols-3">
        <div>
          <dt className="font-medium text-[#202A23]">X-Axis</dt>
          <dd className="mt-0.5 font-mono">{xAxisSpec}</dd>
        </div>
        <div>
          <dt className="font-medium text-[#202A23]">Y-Axis &amp; Unit</dt>
          <dd className="mt-0.5 font-mono">{yAxisSpec}</dd>
        </div>
        <div>
          <dt className="font-medium text-[#202A23]">Sample Size</dt>
          <dd className="mt-0.5 font-mono tabular-nums">{sampleSizeSpec}</dd>
        </div>
      </dl>
    </article>
  );
}

export function ResearchChartsSection({ dataset }: ResearchChartsSectionProps) {
  const summary = buildGroupComparisonSummary(dataset);

  const hasWaterComparison =
    summary.groupAWater.meanWaterMl !== null ||
    summary.groupBWater.meanWaterMl !== null;

  const hasHeightTimeSeries = summary.growthTimeSeries.some(
    (pt) => pt.groupAMeanHeightCm !== null || pt.groupBMeanHeightCm !== null
  );

  const hasLeafComparison = summary.growthTimeSeries.some(
    (pt) => pt.groupAMeanLeafCount !== null || pt.groupBMeanLeafCount !== null
  );

  const hasPotVariation = summary.potVariations.some(
    (pot) => pot.totalWaterMl !== null
  );

  const waterBarData = hasWaterComparison
    ? [
        {
          group: `Group A (n=${summary.groupAWater.validPotCount})`,
          meanWaterMl: summary.groupAWater.meanWaterMl ?? 0,
        },
        {
          group: `Group B (n=${summary.groupBWater.validPotCount})`,
          meanWaterMl: summary.groupBWater.meanWaterMl ?? 0,
        },
      ]
    : [];

  const leafBarData = hasLeafComparison
    ? summary.growthTimeSeries.map((pt) => ({
        day: `Day ${pt.dayNumber}`,
        groupA: pt.groupAMeanLeafCount,
        groupB: pt.groupBMeanLeafCount,
      }))
    : [];

  const potVariationData = hasPotVariation
    ? summary.potVariations
        .filter((p) => p.totalWaterMl !== null)
        .map((p) => ({
          potId: p.potId,
          totalWaterMl: p.totalWaterMl,
          group: `Group ${p.group}`,
        }))
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {/* Chart 1: Mean Cumulative Water Supplied */}
      {hasWaterComparison ? (
        <article className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#5B685E]">Chart 1 · Water Volume</p>
          <h3 className="mt-1 font-serif text-xl text-[#202A23]">
            Mean Cumulative Water Supplied (mL)
          </h3>
          <p className="mt-1 font-mono text-xs text-[#5B685E] tabular-nums">
            Sample size: Group A n={summary.groupAWater.validPotCount}, Group B n=
            {summary.groupBWater.validPotCount}
          </p>
          <div className="mt-4 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={waterBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="group" tick={{ fontSize: 12, fill: '#202A23' }} />
                <YAxis
                  unit=" mL"
                  tick={{ fontSize: 12, fill: '#5B685E' }}
                />
                <Tooltip />
                <Bar
                  dataKey="meanWaterMl"
                  name="Mean Cumulative Water (mL)"
                  fill="#285B3A"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      ) : (
        <EmptyChartFrame
          figureNumber="Chart 1 · Bar Chart"
          title="Mean Cumulative Water Supplied"
          xAxisSpec="Group A vs. Group B"
          yAxisSpec="Mean Volume (mL)"
          sampleSizeSpec={`Proposed n = ${dataset.potIds.A.length} / group`}
          explanation="Will plot mean total irrigation volume supplied per pot in Group A and Group B once volumetric water logs are recorded."
          icon={BarChart3}
        />
      )}

      {/* Chart 2: Plant Height Over Time */}
      {hasHeightTimeSeries ? (
        <article className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#5B685E]">Chart 2 · Growth Trajectory</p>
          <h3 className="mt-1 font-serif text-xl text-[#202A23]">
            Mean Plant Height Over Time (cm)
          </h3>
          <div className="mt-4 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={summary.growthTimeSeries}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="dayNumber" tickFormatter={(d) => `Day ${d}`} />
                <YAxis unit=" cm" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="groupAMeanHeightCm"
                  name="Group A Mean Height (cm)"
                  stroke="#68756B"
                  strokeWidth={2}
                  connectNulls
                />
                <Line
                  type="monotone"
                  dataKey="groupBMeanHeightCm"
                  name="Group B Mean Height (cm)"
                  stroke="#285B3A"
                  strokeWidth={2}
                  connectNulls
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </article>
      ) : (
        <EmptyChartFrame
          figureNumber="Chart 2 · Line Chart"
          title="Plant Height Over Time"
          xAxisSpec="Trial Day (Day Number)"
          yAxisSpec="Mean Plant Height (cm)"
          sampleSizeSpec={`Proposed n = ${dataset.potIds.A.length} / group`}
          explanation="Will compare average mung bean shoot height trajectories across identical measurement days to verify growth comparability."
          icon={LineChartIcon}
        />
      )}

      {/* Chart 3: Leaf Count Comparison */}
      {hasLeafComparison ? (
        <article className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#5B685E]">Chart 3 · Vegetative Development</p>
          <h3 className="mt-1 font-serif text-xl text-[#202A23]">
            Mean Leaf Count Comparison
          </h3>
          <div className="mt-4 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={leafBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="groupA" name="Group A Mean Leaves" fill="#68756B" radius={[4, 4, 0, 0]} />
                <Bar dataKey="groupB" name="Group B Mean Leaves" fill="#285B3A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      ) : (
        <EmptyChartFrame
          figureNumber="Chart 3 · Comparison Chart"
          title="Mean Leaf Count Comparison"
          xAxisSpec="Observation Interval"
          yAxisSpec="Mean Leaf Count (leaves/plant)"
          sampleSizeSpec={`Proposed n = ${dataset.potIds.A.length} / group`}
          explanation="Will display paired mean leaf counts across Group A and Group B pots to track vegetative vigour."
          icon={Sprout}
        />
      )}

      {/* Chart 4: Individual Pot Variation */}
      {hasPotVariation ? (
        <article className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF] p-6">
          <p className="font-mono text-xs text-[#5B685E]">Chart 4 · Replicate Spread</p>
          <h3 className="mt-1 font-serif text-xl text-[#202A23]">
            Individual Pot Water Volume Variation (mL)
          </h3>
          <div className="mt-4 h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={potVariationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="potId" />
                <YAxis unit=" mL" />
                <Tooltip />
                <Bar
                  dataKey="totalWaterMl"
                  name="Total Water Supplied (mL)"
                  fill="#285B3A"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      ) : (
        <EmptyChartFrame
          figureNumber="Chart 4 · Pot-Level Variation"
          title="Individual Pot Variation"
          xAxisSpec={`Pots ${dataset.potIds.A.join(', ')}, ${dataset.potIds.B.join(', ')}`}
          yAxisSpec="Cumulative Water (mL)"
          sampleSizeSpec={`Proposed ${dataset.potIds.A.length + dataset.potIds.B.length} pots total`}
          explanation="Will reveal replicate-to-replicate spread across every individual pot so anomalies and variance remain visible alongside group averages."
          icon={Layers}
        />
      )}
    </div>
  );
}
