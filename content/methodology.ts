import type { ExperimentDataset } from '@/lib/calculations';
import { researchConfig } from '@/lib/research-config';

export interface MaterialItem {
  id: string;
  name: string;
  purpose: string;
  conditional?: boolean;
}

export interface MethodologyStep {
  stepNumber: number;
  title: string;
  detail: string;
  status: 'proposed' | 'in_progress' | 'completed';
}

export interface ControlledVariable {
  variable: string;
  controlMethod: string;
}

export const methodologyContent = {
  designIntro:
    'The proposed protocol uses a paired two-group controlled pot design. All proposed numerical parameters (such as pot count per group and observation schedule) are defined in a single configuration file so the website remains accurate if field adjustments are made prior to sowing.',

  materials: [
    {
      id: 'seeds',
      name: 'Mung bean seeds (Vigna radiata)',
      purpose: 'Single uniform seed batch to minimize genetic variation across pots.',
    },
    {
      id: 'pots',
      name: 'Experimental pots',
      purpose: `Proposed ${researchConfig.experiment.proposedTotalPots} identical pots (${researchConfig.experiment.proposedPotsPerGroup} per group) with uniform size and drainage holes.`,
    },
    {
      id: 'soil',
      name: 'Uniform growing medium (soil)',
      purpose: 'Homogenized soil batch weighed or measured equally into every pot.',
    },
    {
      id: 'measuring-cylinder',
      name: 'Measuring cylinder',
      purpose: 'Accurate volumetric measurement (mL) of every irrigation application.',
    },
    {
      id: 'ruler',
      name: 'Ruler (centimetre / millimetre scale)',
      purpose: 'Consistent measurement of plant height from soil surface to apical shoot.',
    },
    {
      id: 'weighing-scale',
      name: 'Digital weighing scale (if available)',
      purpose: 'Optional verification of uniform initial soil mass and gravimetric moisture checks.',
      conditional: true,
    },
    {
      id: 'moisture-sensor',
      name: 'Low-cost soil moisture sensor (if used)',
      purpose: 'Optional calibrated sensor or structured manual moisture check for Group B threshold assessment.',
      conditional: true,
    },
    {
      id: 'labels',
      name: 'Waterproof pot labels & marker',
      purpose: 'Permanent identification of each replicate pot (A1–A4 and B1–B4).',
    },
    {
      id: 'notebook',
      name: 'Research notebook & logging sheets',
      purpose: 'Contemporaneous written record of dates, irrigation volumes, soil readings, and plant observations.',
    },
  ] as MaterialItem[],

  steps: [
    {
      stepNumber: 1,
      title: 'Prepare experimental pots',
      detail:
        'Select identical pots with consistent drainage openings and label each pot clearly as Group A (A1–A4) or Group B (B1–B4).',
      status: 'proposed',
    },
    {
      stepNumber: 2,
      title: 'Add uniform growing medium',
      detail:
        'Mix a single homogeneous soil batch and fill every pot with the same measured mass or volume of soil to maintain comparable water-holding capacity.',
      status: 'proposed',
    },
    {
      stepNumber: 3,
      title: 'Sow seeds',
      detail:
        'Sow mung bean seeds from the same lot at identical planting depth on the same date, applying equal baseline establishment watering until uniform emergence.',
      status: 'proposed',
    },
    {
      stepNumber: 4,
      title: 'Establish experimental groups',
      detail:
        'Arrange Group A (fixed-schedule) and Group B (soil-moisture-informed) pots under the same ambient light, airflow, and temperature conditions, rotating positions if needed to reduce edge effects.',
      status: 'proposed',
    },
    {
      stepNumber: 5,
      title: 'Define irrigation rules',
      detail:
        'Lock in the fixed watering interval and fixed volume for Group A, alongside the explicit soil-moisture trigger threshold and replenishment volume for Group B before data collection starts.',
      status: 'proposed',
    },
    {
      stepNumber: 6,
      title: 'Calibrate the selected moisture observation method',
      detail:
        'Verify consistent readings across dry, field-moist, and saturated reference soil samples from the same batch so Group B threshold decisions remain repeatable.',
      status: 'proposed',
    },
    {
      stepNumber: 7,
      title: 'Record irrigation volumes',
      detail:
        'Measure every watering event with a graduated measuring cylinder (mL) and log pot ID, date, day number, and applied volume immediately in the research notebook.',
      status: 'proposed',
    },
    {
      stepNumber: 8,
      title: 'Measure plant growth',
      detail:
        'At uniform scheduled intervals, measure plant height (cm), count fully expanded leaves, and note visible plant health observations across every pot in both groups.',
      status: 'proposed',
    },
    {
      stepNumber: 9,
      title: 'Analyse the collected data',
      detail:
        'Transcribe verified notebook entries into the structured dataset, compute pot totals, group means, and percentage water difference, and evaluate growth comparability against the hypotheses.',
      status: 'proposed',
    },
  ] as MethodologyStep[],

  controlledVariables: [
    {
      variable: 'Crop variety',
      controlMethod: 'Mung bean (Vigna radiata) seeds drawn from a single uniform packet/lot.',
    },
    {
      variable: 'Soil type',
      controlMethod: 'Single homogenized soil mixture shared across all experimental pots.',
    },
    {
      variable: 'Soil quantity',
      controlMethod: 'Equal soil mass (via weighing scale) or equal compacted volume per pot.',
    },
    {
      variable: 'Pot size',
      controlMethod: 'Identical container diameter, depth, material, and bottom drainage openings.',
    },
    {
      variable: 'Planting date',
      controlMethod: 'All pots sown on the same day at identical sowing depth.',
    },
    {
      variable: 'Growing environment',
      controlMethod: 'All pots kept in the same micro-location with matched sunlight exposure and airflow.',
    },
    {
      variable: 'Measurement intervals',
      controlMethod: 'Soil checks, height measurements, and leaf counts recorded on the same scheduled days and time of day for both groups.',
    },
  ] as ControlledVariable[],
} as const;

/**
 * Live dataset consumed by the Data & Results page.
 * Remains intentionally empty until verified experimental measurements are recorded.
 */
export const experimentDataset: ExperimentDataset = {
  version: '1.0.0',
  experimentStarted: false,
  potIds: {
    A: [...researchConfig.experiment.groupA.potIds],
    B: [...researchConfig.experiment.groupB.potIds],
  },
  irrigationRecords: [],
  plantGrowthRecords: [],
  soilMoistureRecords: [],
};
