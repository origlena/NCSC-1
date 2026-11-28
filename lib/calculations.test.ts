import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGroupComparisonSummary,
  calculateGroupMeanWater,
  calculatePercentageReduction,
  calculatePotTotalWater,
  type ExperimentDataset,
  type IrrigationRecord,
} from './calculations';
import { parseIrrigationCsv, validateExperimentDataset } from './data-validation';

test('calculatePotTotalWater sums valid volumes and returns null for missing pots', () => {
  const records: IrrigationRecord[] = [
    { id: '1', date: '2026-08-01', dayNumber: 1, potId: 'A1', group: 'A', waterSuppliedMl: 100 },
    { id: '2', date: '2026-08-03', dayNumber: 3, potId: 'A1', group: 'A', waterSuppliedMl: 120.5 },
    { id: '3', date: '2026-08-01', dayNumber: 1, potId: 'A2', group: 'A', waterSuppliedMl: 95 },
  ];

  assert.equal(calculatePotTotalWater(records, 'A1'), 220.5);
  assert.equal(calculatePotTotalWater(records, 'A2'), 95);
  assert.equal(calculatePotTotalWater(records, 'A3'), null);
});

test('calculateGroupMeanWater divides only by valid pots and handles empty datasets', () => {
  const emptyStats = calculateGroupMeanWater([], 'A', ['A1', 'A2', 'A3', 'A4']);
  assert.equal(emptyStats.meanWaterMl, null);
  assert.equal(emptyStats.validPotCount, 0);
  assert.equal(emptyStats.totalPotCount, 4);

  const partialRecords: IrrigationRecord[] = [
    { id: '1', date: '2026-08-01', dayNumber: 1, potId: 'A1', group: 'A', waterSuppliedMl: 200 },
    { id: '2', date: '2026-08-01', dayNumber: 1, potId: 'A2', group: 'A', waterSuppliedMl: 300 },
  ];

  const stats = calculateGroupMeanWater(partialRecords, 'A', ['A1', 'A2', 'A3', 'A4']);
  assert.equal(stats.validPotCount, 2);
  assert.equal(stats.meanWaterMl, 250);
  assert.equal(stats.minWaterMl, 200);
  assert.equal(stats.maxWaterMl, 300);
});

test('calculatePercentageReduction handles savings, zero change, negative values, and division by zero', () => {
  const saving = calculatePercentageReduction(500, 350);
  assert.equal(saving.percentage, 30);
  assert.equal(saving.isWaterSaving, true);
  assert.equal(saving.status, 'saving');

  const equal = calculatePercentageReduction(400, 400);
  assert.equal(equal.percentage, 0);
  assert.equal(equal.isWaterSaving, false);
  assert.equal(equal.status, 'no_change');

  // Negative percentage MUST NOT be interpreted as water saving
  const higherUsage = calculatePercentageReduction(400, 500);
  assert.equal(higherUsage.percentage, -25);
  assert.equal(higherUsage.isWaterSaving, false);
  assert.equal(higherUsage.status, 'higher_usage');
  assert.match(higherUsage.interpretation, /no water saving observed/i);

  // Division by zero & missing values
  const divZero = calculatePercentageReduction(0, 100);
  assert.equal(divZero.percentage, null);
  assert.equal(divZero.isWaterSaving, false);
  assert.equal(divZero.status, 'insufficient_data');

  const missing = calculatePercentageReduction(null, 200);
  assert.equal(missing.percentage, null);
  assert.equal(missing.status, 'insufficient_data');
});

test('buildGroupComparisonSummary works cleanly on empty pending dataset and populated dataset', () => {
  const emptyDataset: ExperimentDataset = {
    version: '1.0.0',
    experimentStarted: false,
    potIds: { A: ['A1', 'A2', 'A3', 'A4'], B: ['B1', 'B2', 'B3', 'B4'] },
    irrigationRecords: [],
    plantGrowthRecords: [],
    soilMoistureRecords: [],
  };

  const emptySummary = buildGroupComparisonSummary(emptyDataset);
  assert.equal(emptySummary.groupAWater.meanWaterMl, null);
  assert.equal(emptySummary.groupBWater.meanWaterMl, null);
  assert.equal(emptySummary.waterReduction.status, 'insufficient_data');
  assert.equal(emptySummary.growthTimeSeries.length, 0);
  assert.equal(emptySummary.potVariations.length, 8);

  const validation = validateExperimentDataset(emptyDataset);
  assert.equal(validation.valid, true);
  assert.equal(validation.hasAnyMeasurements, false);
});

test('parseIrrigationCsv validates rows and rejects malformed entries', () => {
  const csv = [
    'id,date,dayNumber,potId,group,waterSuppliedMl,notes',
    'r1,2026-08-01,1,A1,A,150,Morning schedule',
    'r2,invalid-date,1,A2,A,150,Bad date',
    'r3,2026-08-01,1,B1,B,-20,Negative volume',
  ].join('\n');

  const result = parseIrrigationCsv(csv);
  assert.equal(result.records.length, 1);
  assert.equal(result.records[0].potId, 'A1');
  assert.equal(result.errors.length, 2);
});
