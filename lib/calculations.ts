export type GroupCode = 'A' | 'B';

export interface IrrigationRecord {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  dayNumber: number;
  potId: string;
  group: GroupCode;
  waterSuppliedMl: number;
  notes?: string;
}

export interface PlantGrowthRecord {
  id: string;
  date: string;
  dayNumber: number;
  potId: string;
  group: GroupCode;
  plantHeightCm: number | null;
  leafCount: number | null;
  stemGirthMm?: number | null;
  healthObservation?: string;
}

export interface SoilMoistureRecord {
  id: string;
  date: string;
  dayNumber: number;
  potId: string;
  group: GroupCode;
  methodUsed: string;
  moistureReading: number | null;
  unit: string;
  qualitativeState?: 'Dry' | 'Moist' | 'Wet' | string;
  irrigationTriggered: boolean;
}

export interface ExperimentDataset {
  version: string;
  experimentStarted: boolean;
  potIds: {
    A: string[];
    B: string[];
  };
  irrigationRecords: IrrigationRecord[];
  plantGrowthRecords: PlantGrowthRecord[];
  soilMoistureRecords: SoilMoistureRecord[];
}

export interface GroupWaterStats {
  group: GroupCode;
  potTotals: Record<string, number | null>;
  validPotCount: number;
  totalPotCount: number;
  meanWaterMl: number | null;
  minWaterMl: number | null;
  maxWaterMl: number | null;
}

export type WaterReductionStatus =
  | 'saving'
  | 'no_change'
  | 'higher_usage'
  | 'insufficient_data';

export interface PercentageReductionResult {
  percentage: number | null;
  isWaterSaving: boolean;
  status: WaterReductionStatus;
  interpretation: string;
}

export interface GrowthTimePoint {
  dayNumber: number;
  date: string;
  groupAMeanHeightCm: number | null;
  groupBMeanHeightCm: number | null;
  groupAMeanLeafCount: number | null;
  groupBMeanLeafCount: number | null;
  groupASampleSize: number;
  groupBSampleSize: number;
}

export interface GroupGrowthStats {
  group: GroupCode;
  latestDayNumber: number | null;
  meanFinalHeightCm: number | null;
  meanFinalLeafCount: number | null;
  validHeightPotCount: number;
  validLeafPotCount: number;
}

export interface PotVariationPoint {
  potId: string;
  group: GroupCode;
  totalWaterMl: number | null;
  finalHeightCm: number | null;
  finalLeafCount: number | null;
}

export interface GroupComparisonSummary {
  groupAWater: GroupWaterStats;
  groupBWater: GroupWaterStats;
  waterReduction: PercentageReductionResult;
  groupAGrowth: GroupGrowthStats;
  groupBGrowth: GroupGrowthStats;
  growthTimeSeries: GrowthTimePoint[];
  potVariations: PotVariationPoint[];
}

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function roundTo(value: number, decimals = 2): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/**
 * Total water supplied per pot:
 * Sum of all valid recorded irrigation volumes (mL) for the given pot.
 * Returns null if no valid records exist for that pot.
 */
export function calculatePotTotalWater(
  records: IrrigationRecord[],
  potId: string
): number | null {
  const potRecords = records.filter(
    (r) => r.potId === potId && isFiniteNonNegative(r.waterSuppliedMl)
  );
  if (potRecords.length === 0) {
    return null;
  }
  const sum = potRecords.reduce((acc, r) => acc + r.waterSuppliedMl, 0);
  return roundTo(sum, 2);
}

/**
 * Mean water supplied for a group:
 * Sum of individual valid pot totals divided by the number of valid pots.
 */
export function calculateGroupMeanWater(
  records: IrrigationRecord[],
  group: GroupCode,
  potIds: string[]
): GroupWaterStats {
  const potTotals: Record<string, number | null> = {};
  const validTotals: number[] = [];

  for (const potId of potIds) {
    const groupRecords = records.filter((r) => r.group === group);
    const total = calculatePotTotalWater(groupRecords, potId);
    potTotals[potId] = total;
    if (total !== null) {
      validTotals.push(total);
    }
  }

  if (validTotals.length === 0) {
    return {
      group,
      potTotals,
      validPotCount: 0,
      totalPotCount: potIds.length,
      meanWaterMl: null,
      minWaterMl: null,
      maxWaterMl: null,
    };
  }

  const mean =
    validTotals.reduce((acc, value) => acc + value, 0) / validTotals.length;

  return {
    group,
    potTotals,
    validPotCount: validTotals.length,
    totalPotCount: potIds.length,
    meanWaterMl: roundTo(mean, 2),
    minWaterMl: roundTo(Math.min(...validTotals), 2),
    maxWaterMl: roundTo(Math.max(...validTotals), 2),
  };
}

/**
 * Percentage reduction:
 * ((Mean Group A - Mean Group B) / Mean Group A) * 100
 *
 * Safely handles missing values, NaN, and division by zero.
 * Explicitly NEVER interprets a negative percentage as a water saving.
 */
export function calculatePercentageReduction(
  meanGroupA: number | null | undefined,
  meanGroupB: number | null | undefined
): PercentageReductionResult {
  if (
    !isFiniteNonNegative(meanGroupA) ||
    !isFiniteNonNegative(meanGroupB) ||
    meanGroupA <= 0
  ) {
    return {
      percentage: null,
      isWaterSaving: false,
      status: 'insufficient_data',
      interpretation:
        'Insufficient valid data to compute percentage difference (requires positive Group A mean and valid Group B mean).',
    };
  }

  const rawPercentage = ((meanGroupA - meanGroupB) / meanGroupA) * 100;
  const percentage = roundTo(rawPercentage, 2);

  if (percentage > 0) {
    return {
      percentage,
      isWaterSaving: true,
      status: 'saving',
      interpretation: `Group B received ${percentage}% less mean water than Group A.`,
    };
  }

  if (percentage === 0) {
    return {
      percentage: 0,
      isWaterSaving: false,
      status: 'no_change',
      interpretation:
        'Group A and Group B received identical mean volumes of water (0% reduction).',
    };
  }

  // Negative percentage: Group B used MORE water than Group A — must NOT be interpreted as water saving.
  return {
    percentage,
    isWaterSaving: false,
    status: 'higher_usage',
    interpretation: `Group B received ${Math.abs(percentage)}% more mean water than Group A (no water saving observed).`,
  };
}

/**
 * Computes latest-day growth summary per group.
 */
export function calculateGroupGrowthSummary(
  records: PlantGrowthRecord[],
  group: GroupCode
): GroupGrowthStats {
  const groupRecords = records.filter((r) => r.group === group);
  if (groupRecords.length === 0) {
    return {
      group,
      latestDayNumber: null,
      meanFinalHeightCm: null,
      meanFinalLeafCount: null,
      validHeightPotCount: 0,
      validLeafPotCount: 0,
    };
  }

  const latestDay = Math.max(...groupRecords.map((r) => r.dayNumber));
  const latestRecords = groupRecords.filter((r) => r.dayNumber === latestDay);

  const validHeights = latestRecords
    .map((r) => r.plantHeightCm)
    .filter((v): v is number => isFiniteNonNegative(v));
  const validLeaves = latestRecords
    .map((r) => r.leafCount)
    .filter((v): v is number => isFiniteNonNegative(v));

  return {
    group,
    latestDayNumber: latestDay,
    meanFinalHeightCm:
      validHeights.length > 0
        ? roundTo(
            validHeights.reduce((a, b) => a + b, 0) / validHeights.length,
            2
          )
        : null,
    meanFinalLeafCount:
      validLeaves.length > 0
        ? roundTo(
            validLeaves.reduce((a, b) => a + b, 0) / validLeaves.length,
            2
          )
        : null,
    validHeightPotCount: validHeights.length,
    validLeafPotCount: validLeaves.length,
  };
}

/**
 * Builds day-by-day group growth series for time-series charting.
 */
export function buildGrowthTimeSeries(
  records: PlantGrowthRecord[]
): GrowthTimePoint[] {
  if (records.length === 0) {
    return [];
  }

  const byDay = new Map<number, PlantGrowthRecord[]>();
  for (const record of records) {
    const existing = byDay.get(record.dayNumber) ?? [];
    existing.push(record);
    byDay.set(record.dayNumber, existing);
  }

  const sortedDays = Array.from(byDay.keys()).sort((a, b) => a - b);

  return sortedDays.map((dayNumber) => {
    const dayRecords = byDay.get(dayNumber) ?? [];
    const groupARecords = dayRecords.filter((r) => r.group === 'A');
    const groupBRecords = dayRecords.filter((r) => r.group === 'B');

    const aHeights = groupARecords
      .map((r) => r.plantHeightCm)
      .filter((v): v is number => isFiniteNonNegative(v));
    const bHeights = groupBRecords
      .map((r) => r.plantHeightCm)
      .filter((v): v is number => isFiniteNonNegative(v));
    const aLeaves = groupARecords
      .map((r) => r.leafCount)
      .filter((v): v is number => isFiniteNonNegative(v));
    const bLeaves = groupBRecords
      .map((r) => r.leafCount)
      .filter((v): v is number => isFiniteNonNegative(v));

    return {
      dayNumber,
      date: dayRecords[0]?.date ?? '',
      groupAMeanHeightCm:
        aHeights.length > 0
          ? roundTo(aHeights.reduce((a, b) => a + b, 0) / aHeights.length, 2)
          : null,
      groupBMeanHeightCm:
        bHeights.length > 0
          ? roundTo(bHeights.reduce((a, b) => a + b, 0) / bHeights.length, 2)
          : null,
      groupAMeanLeafCount:
        aLeaves.length > 0
          ? roundTo(aLeaves.reduce((a, b) => a + b, 0) / aLeaves.length, 2)
          : null,
      groupBMeanLeafCount:
        bLeaves.length > 0
          ? roundTo(bLeaves.reduce((a, b) => a + b, 0) / bLeaves.length, 2)
          : null,
      groupASampleSize: Math.max(aHeights.length, aLeaves.length),
      groupBSampleSize: Math.max(bHeights.length, bLeaves.length),
    };
  });
}

/**
 * Builds individual pot variation records for cross-pot inspection.
 */
export function buildPotVariationSeries(
  dataset: ExperimentDataset
): PotVariationPoint[] {
  const allPots: Array<{ potId: string; group: GroupCode }> = [
    ...dataset.potIds.A.map((potId) => ({ potId, group: 'A' as GroupCode })),
    ...dataset.potIds.B.map((potId) => ({ potId, group: 'B' as GroupCode })),
  ];

  return allPots.map(({ potId, group }) => {
    const totalWaterMl = calculatePotTotalWater(
      dataset.irrigationRecords.filter((r) => r.group === group),
      potId
    );
    const potGrowth = dataset.plantGrowthRecords
      .filter((r) => r.potId === potId && r.group === group)
      .sort((a, b) => b.dayNumber - a.dayNumber);
    const latest = potGrowth[0];

    return {
      potId,
      group,
      totalWaterMl,
      finalHeightCm:
        latest && isFiniteNonNegative(latest.plantHeightCm)
          ? latest.plantHeightCm
          : null,
      finalLeafCount:
        latest && isFiniteNonNegative(latest.leafCount)
          ? latest.leafCount
          : null,
    };
  });
}

/**
 * Master summary builder used by the Data & Results page and future reports.
 */
export function buildGroupComparisonSummary(
  dataset: ExperimentDataset
): GroupComparisonSummary {
  const groupAWater = calculateGroupMeanWater(
    dataset.irrigationRecords,
    'A',
    dataset.potIds.A
  );
  const groupBWater = calculateGroupMeanWater(
    dataset.irrigationRecords,
    'B',
    dataset.potIds.B
  );
  const waterReduction = calculatePercentageReduction(
    groupAWater.meanWaterMl,
    groupBWater.meanWaterMl
  );
  const groupAGrowth = calculateGroupGrowthSummary(
    dataset.plantGrowthRecords,
    'A'
  );
  const groupBGrowth = calculateGroupGrowthSummary(
    dataset.plantGrowthRecords,
    'B'
  );
  const growthTimeSeries = buildGrowthTimeSeries(dataset.plantGrowthRecords);
  const potVariations = buildPotVariationSeries(dataset);

  return {
    groupAWater,
    groupBWater,
    waterReduction,
    groupAGrowth,
    groupBGrowth,
    growthTimeSeries,
    potVariations,
  };
}
