'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSafeReducedMotion } from '@/hooks/use-safe-reduced-motion';
import {
  buildGroupComparisonSummary,
  type ExperimentDataset,
} from '@/lib/calculations';

type TableTabId = 'irrigation' | 'growth' | 'moisture' | 'comparison';

interface DataTablesSectionProps {
  dataset: ExperimentDataset;
}

const TABS: Array<{ id: TableTabId; label: string }> = [
  { id: 'irrigation', label: 'Irrigation Water Record' },
  { id: 'growth', label: 'Plant-Growth Observations' },
  { id: 'moisture', label: 'Soil-Moisture Observations' },
  { id: 'comparison', label: 'Final Group Comparison' },
];

export function DataTablesSection({ dataset }: DataTablesSectionProps) {
  const [activeTab, setActiveTab] = useState<TableTabId>('irrigation');
  const prefersReducedMotion = useSafeReducedMotion();
  const summary = buildGroupComparisonSummary(dataset);

  return (
    <div className="rounded-xl border border-[#202A23]/12 bg-[#FFFFFF]">
      {/* Segmented interactive tab bar with spring sliding highlight */}
      <div
        role="tablist"
        aria-label="Experimental data tables"
        className="flex flex-wrap gap-1 border-b border-[#202A23]/10 bg-[#F8F6EF]/70 p-2"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`tab-${tab.id}`}
              aria-selected={isActive}
              aria-controls={`panel-${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`relative min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ${
                isActive ? 'text-white' : 'text-[#5B685E] hover:text-[#202A23]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="data-table-active-tab"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-md bg-[#285B3A]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Table Panels */}
      <div className="p-4 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activeTab === 'irrigation' && (
              <div
                role="tabpanel"
                id="panel-irrigation"
                aria-labelledby="tab-irrigation"
              >
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-serif text-xl text-[#202A23]">
                    Irrigation Water Record
                  </h3>
                  <p className="font-mono text-xs text-[#5B685E] tabular-nums">
                    Recorded rows: {dataset.irrigationRecords.length} · Unit: mL
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#202A23]/10">
                  <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <thead className="border-b border-[#202A23]/12 bg-[#F8F6EF] text-xs font-semibold text-[#202A23]">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">Pot ID</th>
                        <th className="px-4 py-3">Group</th>
                        <th className="px-4 py-3 text-right">Water Supplied (mL)</th>
                        <th className="px-4 py-3">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202A23]/8 font-mono text-xs tabular-nums">
                      {dataset.irrigationRecords.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-10 text-center font-sans text-sm text-[#5B685E]"
                          >
                            No irrigation measurements recorded yet. Once sowing and
                            watering trials begin, each measuring-cylinder entry (mL)
                            will populate this table automatically.
                          </td>
                        </tr>
                      ) : (
                        dataset.irrigationRecords.map((row) => (
                          <tr key={row.id} className="hover:bg-[#F8F6EF]/50">
                            <td className="px-4 py-3 text-[#202A23]">{row.date}</td>
                            <td className="px-4 py-3 text-[#5B685E]">{row.dayNumber}</td>
                            <td className="px-4 py-3 font-medium text-[#202A23]">
                              {row.potId}
                            </td>
                            <td className="px-4 py-3 text-[#5B685E]">
                              Group {row.group}
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-[#285B3A]">
                              {row.waterSuppliedMl.toFixed(1)}
                            </td>
                            <td className="px-4 py-3 font-sans text-[#5B685E]">
                              {row.notes || '—'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'growth' && (
              <div role="tabpanel" id="panel-growth" aria-labelledby="tab-growth">
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-serif text-xl text-[#202A23]">
                    Plant-Growth Observations
                  </h3>
                  <p className="font-mono text-xs text-[#5B685E] tabular-nums">
                    Recorded rows: {dataset.plantGrowthRecords.length} · Units: cm, count
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#202A23]/10">
                  <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                    <thead className="border-b border-[#202A23]/12 bg-[#F8F6EF] text-xs font-semibold text-[#202A23]">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">Pot ID</th>
                        <th className="px-4 py-3">Group</th>
                        <th className="px-4 py-3 text-right">Plant Height (cm)</th>
                        <th className="px-4 py-3 text-right">Leaf Count</th>
                        <th className="px-4 py-3">Health Observation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202A23]/8 font-mono text-xs tabular-nums">
                      {dataset.plantGrowthRecords.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-10 text-center font-sans text-sm text-[#5B685E]"
                          >
                            No plant-growth observations recorded yet. Ruler height
                            measurements (cm) and leaf counts will appear here after
                            emergence and scheduled observations.
                          </td>
                        </tr>
                      ) : (
                        dataset.plantGrowthRecords.map((row) => (
                          <tr key={row.id} className="hover:bg-[#F8F6EF]/50">
                            <td className="px-4 py-3 text-[#202A23]">{row.date}</td>
                            <td className="px-4 py-3 text-[#5B685E]">{row.dayNumber}</td>
                            <td className="px-4 py-3 font-medium text-[#202A23]">
                              {row.potId}
                            </td>
                            <td className="px-4 py-3 text-[#5B685E]">
                              Group {row.group}
                            </td>
                            <td className="px-4 py-3 text-right text-[#202A23]">
                              {row.plantHeightCm !== null
                                ? row.plantHeightCm.toFixed(1)
                                : 'Pending'}
                            </td>
                            <td className="px-4 py-3 text-right text-[#202A23]">
                              {row.leafCount !== null ? row.leafCount : 'Pending'}
                            </td>
                            <td className="px-4 py-3 font-sans text-[#5B685E]">
                              {row.healthObservation || '—'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'moisture' && (
              <div
                role="tabpanel"
                id="panel-moisture"
                aria-labelledby="tab-moisture"
              >
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-serif text-xl text-[#202A23]">
                    Soil-Moisture Observations
                  </h3>
                  <p className="font-mono text-xs text-[#5B685E] tabular-nums">
                    Recorded rows: {dataset.soilMoistureRecords.length}
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#202A23]/10">
                  <table className="w-full min-w-[660px] border-collapse text-left text-sm">
                    <thead className="border-b border-[#202A23]/12 bg-[#F8F6EF] text-xs font-semibold text-[#202A23]">
                      <tr>
                        <th className="px-4 py-3">Date</th>
                        <th className="px-4 py-3">Day</th>
                        <th className="px-4 py-3">Pot ID</th>
                        <th className="px-4 py-3">Group</th>
                        <th className="px-4 py-3">Observation Method</th>
                        <th className="px-4 py-3 text-right">Reading</th>
                        <th className="px-4 py-3">Irrigation Triggered</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202A23]/8 font-mono text-xs tabular-nums">
                      {dataset.soilMoistureRecords.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-4 py-10 text-center font-sans text-sm text-[#5B685E]"
                          >
                            No soil-moisture observations recorded yet. Calibrated
                            sensor readings or structured moisture checks for each
                            observation interval will be logged here.
                          </td>
                        </tr>
                      ) : (
                        dataset.soilMoistureRecords.map((row) => (
                          <tr key={row.id} className="hover:bg-[#F8F6EF]/50">
                            <td className="px-4 py-3 text-[#202A23]">{row.date}</td>
                            <td className="px-4 py-3 text-[#5B685E]">{row.dayNumber}</td>
                            <td className="px-4 py-3 font-medium text-[#202A23]">
                              {row.potId}
                            </td>
                            <td className="px-4 py-3 text-[#5B685E]">
                              Group {row.group}
                            </td>
                            <td className="px-4 py-3 font-sans text-[#5B685E]">
                              {row.methodUsed}
                            </td>
                            <td className="px-4 py-3 text-right text-[#202A23]">
                              {row.moistureReading !== null
                                ? `${row.moistureReading} ${row.unit}`
                                : row.qualitativeState || '—'}
                            </td>
                            <td className="px-4 py-3 font-sans text-[#202A23]">
                              {row.irrigationTriggered ? 'Yes' : 'No (Held)'}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'comparison' && (
              <div
                role="tabpanel"
                id="panel-comparison"
                aria-labelledby="tab-comparison"
              >
                <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-serif text-xl text-[#202A23]">
                    Final Group Comparison
                  </h3>
                  <p className="font-mono text-xs text-[#5B685E] tabular-nums">
                    Proposed sample size: Group A (n = {dataset.potIds.A.length}) vs.
                    Group B (n = {dataset.potIds.B.length})
                  </p>
                </div>
                <div className="overflow-x-auto rounded-lg border border-[#202A23]/10">
                  <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <thead className="border-b border-[#202A23]/12 bg-[#F8F6EF] text-xs font-semibold text-[#202A23]">
                      <tr>
                        <th className="px-4 py-3">Metric</th>
                        <th className="px-4 py-3 text-right">
                          Group A (Fixed Schedule)
                        </th>
                        <th className="px-4 py-3 text-right">
                          Group B (Moisture-Informed)
                        </th>
                        <th className="px-4 py-3">Comparison / Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#202A23]/8 font-mono text-xs tabular-nums">
                      <tr>
                        <td className="px-4 py-3.5 font-sans font-medium text-[#202A23]">
                          Valid Pots Measured (Water)
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#5B685E]">
                          {summary.groupAWater.validPotCount} /{' '}
                          {summary.groupAWater.totalPotCount}
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#5B685E]">
                          {summary.groupBWater.validPotCount} /{' '}
                          {summary.groupBWater.totalPotCount}
                        </td>
                        <td className="px-4 py-3.5 font-sans text-[#5B685E]">
                          {summary.groupAWater.validPotCount === 0 &&
                          summary.groupBWater.validPotCount === 0
                            ? 'Pending data collection'
                            : 'Computed from valid pots'}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3.5 font-sans font-medium text-[#202A23]">
                          Mean Cumulative Water Supplied (mL)
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#202A23]">
                          {summary.groupAWater.meanWaterMl !== null
                            ? `${summary.groupAWater.meanWaterMl.toFixed(2)} mL`
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#285B3A]">
                          {summary.groupBWater.meanWaterMl !== null
                            ? `${summary.groupBWater.meanWaterMl.toFixed(2)} mL`
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 font-sans text-[#5B685E]">
                          {summary.waterReduction.percentage !== null
                            ? `${summary.waterReduction.percentage}% (${summary.waterReduction.interpretation})`
                            : 'Pending experimental volumes'}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3.5 font-sans font-medium text-[#202A23]">
                          Mean Final Plant Height (cm)
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#202A23]">
                          {summary.groupAGrowth.meanFinalHeightCm !== null
                            ? `${summary.groupAGrowth.meanFinalHeightCm.toFixed(2)} cm`
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#285B3A]">
                          {summary.groupBGrowth.meanFinalHeightCm !== null
                            ? `${summary.groupBGrowth.meanFinalHeightCm.toFixed(2)} cm`
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 font-sans text-[#5B685E]">
                          {summary.groupAGrowth.latestDayNumber !== null
                            ? `Day ${summary.groupAGrowth.latestDayNumber} mean`
                            : 'Pending growth observations'}
                        </td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3.5 font-sans font-medium text-[#202A23]">
                          Mean Final Leaf Count
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#202A23]">
                          {summary.groupAGrowth.meanFinalLeafCount !== null
                            ? summary.groupAGrowth.meanFinalLeafCount.toFixed(2)
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 text-right text-[#285B3A]">
                          {summary.groupBGrowth.meanFinalLeafCount !== null
                            ? summary.groupBGrowth.meanFinalLeafCount.toFixed(2)
                            : 'Pending'}
                        </td>
                        <td className="px-4 py-3.5 font-sans text-[#5B685E]">
                          {summary.groupAGrowth.latestDayNumber !== null
                            ? `Day ${summary.groupAGrowth.latestDayNumber} mean`
                            : 'Pending leaf count observations'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
