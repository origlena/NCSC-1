import type { ExperimentDataset, GroupCode, IrrigationRecord } from './calculations';

export interface ValidationIssue {
  field: string;
  message: string;
}

export interface DatasetValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
  hasAnyMeasurements: boolean;
}

function isValidGroup(value: unknown): value is GroupCode {
  return value === 'A' || value === 'B';
}

function isIsoDate(value: unknown): boolean {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

/**
 * Validates an ExperimentDataset before rendering charts or summary statistics.
 */
export function validateExperimentDataset(
  dataset: ExperimentDataset
): DatasetValidationResult {
  const issues: ValidationIssue[] = [];

  if (!Array.isArray(dataset.potIds.A) || dataset.potIds.A.length === 0) {
    issues.push({
      field: 'potIds.A',
      message: 'Group A must define at least one pot identifier.',
    });
  }

  if (!Array.isArray(dataset.potIds.B) || dataset.potIds.B.length === 0) {
    issues.push({
      field: 'potIds.B',
      message: 'Group B must define at least one pot identifier.',
    });
  }

  const knownPotsA = new Set(dataset.potIds.A);
  const knownPotsB = new Set(dataset.potIds.B);

  dataset.irrigationRecords.forEach((rec, index) => {
    if (!isIsoDate(rec.date)) {
      issues.push({
        field: `irrigationRecords[${index}].date`,
        message: `Expected ISO date YYYY-MM-DD, received "${rec.date}".`,
      });
    }
    if (!isValidGroup(rec.group)) {
      issues.push({
        field: `irrigationRecords[${index}].group`,
        message: `Invalid group "${String(rec.group)}". Expected "A" or "B".`,
      });
    } else {
      const potSet = rec.group === 'A' ? knownPotsA : knownPotsB;
      if (!potSet.has(rec.potId)) {
        issues.push({
          field: `irrigationRecords[${index}].potId`,
          message: `Pot "${rec.potId}" is not registered in Group ${rec.group}.`,
        });
      }
    }
    if (
      typeof rec.waterSuppliedMl !== 'number' ||
      !Number.isFinite(rec.waterSuppliedMl) ||
      rec.waterSuppliedMl < 0
    ) {
      issues.push({
        field: `irrigationRecords[${index}].waterSuppliedMl`,
        message: 'Water supplied volume (mL) must be a finite non-negative number.',
      });
    }
  });

  dataset.plantGrowthRecords.forEach((rec, index) => {
    if (!isIsoDate(rec.date)) {
      issues.push({
        field: `plantGrowthRecords[${index}].date`,
        message: `Expected ISO date YYYY-MM-DD, received "${rec.date}".`,
      });
    }
    if (
      rec.plantHeightCm !== null &&
      (!Number.isFinite(rec.plantHeightCm) || rec.plantHeightCm < 0)
    ) {
      issues.push({
        field: `plantGrowthRecords[${index}].plantHeightCm`,
        message: 'Plant height (cm) must be null or a finite non-negative number.',
      });
    }
    if (
      rec.leafCount !== null &&
      (!Number.isFinite(rec.leafCount) || rec.leafCount < 0)
    ) {
      issues.push({
        field: `plantGrowthRecords[${index}].leafCount`,
        message: 'Leaf count must be null or a finite non-negative number.',
      });
    }
  });

  dataset.soilMoistureRecords.forEach((rec, index) => {
    if (!isIsoDate(rec.date)) {
      issues.push({
        field: `soilMoistureRecords[${index}].date`,
        message: `Expected ISO date YYYY-MM-DD, received "${rec.date}".`,
      });
    }
    if (!rec.methodUsed || !rec.methodUsed.trim()) {
      issues.push({
        field: `soilMoistureRecords[${index}].methodUsed`,
        message: 'Soil moisture observation method must be specified.',
      });
    }
  });

  const hasAnyMeasurements =
    dataset.irrigationRecords.length > 0 ||
    dataset.plantGrowthRecords.length > 0 ||
    dataset.soilMoistureRecords.length > 0;

  return {
    valid: issues.length === 0,
    issues,
    hasAnyMeasurements,
  };
}

/**
 * Parses a future CSV irrigation log with columns:
 * id,date,dayNumber,potId,group,waterSuppliedMl,notes
 */
export function parseIrrigationCsv(csvText: string): {
  records: IrrigationRecord[];
  errors: string[];
} {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (lines.length <= 1) {
    return { records: [], errors: [] };
  }

  const records: IrrigationRecord[] = [];
  const errors: string[] = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(',').map((c) => c.trim());
    if (cols.length < 6) {
      errors.push(`Row ${i + 1}: expected at least 6 columns.`);
      continue;
    }

    const [id, date, dayStr, potId, groupRaw, waterStr, ...noteParts] = cols;
    const dayNumber = Number(dayStr);
    const waterSuppliedMl = Number(waterStr);
    const group = groupRaw.toUpperCase();

    if (!isIsoDate(date)) {
      errors.push(`Row ${i + 1}: invalid ISO date "${date}".`);
      continue;
    }
    if (!isValidGroup(group)) {
      errors.push(`Row ${i + 1}: invalid group "${groupRaw}".`);
      continue;
    }
    if (!Number.isFinite(dayNumber) || dayNumber < 0) {
      errors.push(`Row ${i + 1}: invalid dayNumber "${dayStr}".`);
      continue;
    }
    if (!Number.isFinite(waterSuppliedMl) || waterSuppliedMl < 0) {
      errors.push(`Row ${i + 1}: invalid waterSuppliedMl "${waterStr}".`);
      continue;
    }

    records.push({
      id: id || `irr-${i}`,
      date,
      dayNumber,
      potId,
      group,
      waterSuppliedMl,
      notes: noteParts.length > 0 ? noteParts.join(', ') : undefined,
    });
  }

  return { records, errors };
}
