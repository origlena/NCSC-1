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
    'The study will be conducted as a controlled pot experiment over approximately 3 to 4 weeks comparing fixed-schedule irrigation (Group A) against soil-moisture-informed irrigation (Group B). All proposed values are configured centrally so the website remains accurate if adjustments are made with the project guide prior to sowing.',

  materials: [
    {
      id: 'seeds',
      name: 'Mung bean seeds (Vigna radiata)',
      purpose: 'Experimental crop selected from a single uniform variety.',
    },
    {
      id: 'pots',
      name: `${researchConfig.experiment.proposedTotalPots} similar pots with drainage holes`,
      purpose: `Experimental units (${researchConfig.experiment.proposedPotsPerGroup} per group, labeled A1–A4 and B1–B4).`,
    },
    {
      id: 'soil',
      name: 'Uniform garden soil or selected growing medium',
      purpose: 'Plant growth medium added in equal quantities to every pot.',
    },
    {
      id: 'measuring-cylinder',
      name: 'Measuring cylinder or graduated measuring cup',
      purpose: 'Accurate volumetric measurement (mL) of every irrigation event.',
    },
    {
      id: 'weighing-scale',
      name: 'Digital weighing scale (if available)',
      purpose: 'Pot-mass observation as a calibrated indirect moisture indicator and equal soil weighing.',
      conditional: true,
    },
    {
      id: 'ruler',
      name: 'Ruler or measuring scale',
      purpose: 'Consistent measurement of plant height (cm) across both groups.',
    },
    {
      id: 'labels',
      name: 'Labels and permanent marker',
      purpose: 'Clear identification of experimental groups and individual pot IDs.',
    },
    {
      id: 'notebook',
      name: 'Notebook and pen',
      purpose: 'Dated original record of water volumes, soil readings, plant growth, and any transparent corrections.',
    },
    {
      id: 'water',
      name: 'Clean irrigation water',
      purpose: 'Consistent water source supplied to both experimental groups.',
    },
    {
      id: 'moisture-sensor',
      name: 'Soil moisture sensor (if available)',
      purpose: 'Supporting soil-moisture observation with documented calibration.',
      conditional: true,
    },
  ] as MaterialItem[],

  steps: [
    {
      stepNumber: 1,
      title: 'Prepare experimental pots',
      detail:
        'Select pots of similar size with suitable drainage, label each pot clearly with its group letter and pot number (A1–A4, B1–B4), and record initial pot details in the research notebook.',
      status: 'proposed',
    },
    {
      stepNumber: 2,
      title: 'Add uniform growing medium',
      detail:
        'Prepare a single uniform garden soil or growing medium batch, add equal quantities to each pot, and record initial pot mass and soil details.',
      status: 'proposed',
    },
    {
      stepNumber: 3,
      title: 'Sow seeds',
      detail:
        'Select healthy mung bean seeds from the same variety, sow the same number of seeds at a consistent depth on the same date, and follow a predefined thinning procedure after germination. Any failed germination or plant loss will be documented rather than silently excluded.',
      status: 'proposed',
    },
    {
      stepNumber: 4,
      title: 'Establish experimental groups & fair placement',
      detail:
        'Place Group A (fixed schedule) and Group B (soil-moisture-informed) pots in a common growing area and periodically rotate pot positions using a documented procedure to reduce light or edge variation.',
      status: 'proposed',
    },
    {
      stepNumber: 5,
      title: 'Define irrigation rules prior to data collection',
      detail:
        'Document Group A’s fixed timing and water quantity (with guide teacher input) and Group B’s soil-moisture irrigation trigger rule before starting. The rule will not be altered mid-trial to obtain a favorable result.',
      status: 'proposed',
    },
    {
      stepNumber: 6,
      title: 'Calibrate the selected moisture observation method',
      detail:
        'If pot mass is used, calibrate pot mass against soil moisture states and treat it strictly as an indirect moisture indicator rather than direct volumetric moisture. If a sensor is used, document sensor specifications and calibration.',
      status: 'proposed',
    },
    {
      stepNumber: 7,
      title: 'Record irrigation volumes',
      detail:
        'Measure every watering event per pot separately with a graduated measuring cylinder or cup (mL) and log each entry immediately in the dated research notebook.',
      status: 'proposed',
    },
    {
      stepNumber: 8,
      title: 'Measure plant growth & condition',
      detail:
        'At regular, predefined intervals across the ~3–4 week trial, record plant height (cm), leaf count, general plant condition, and any unusual environmental or plant observations identically for both groups.',
      status: 'proposed',
    },
    {
      stepNumber: 9,
      title: 'Analyse the collected data',
      detail:
        'Compute pot totals, group means, relative water reduction (%), and growth comparisons strictly from original recorded measurements, preserving transparency even if findings are inconclusive.',
      status: 'proposed',
    },
  ] as MethodologyStep[],

  independentVariable: {
    name: 'Irrigation Scheduling Method',
    levels: [
      'Group A: Fixed-schedule irrigation',
      'Group B: Soil-moisture-informed irrigation',
    ],
  },

  dependentVariables: [
    { name: 'Total water supplied per pot (mL)', role: 'Primary outcome' },
    { name: 'Plant height (cm)', role: 'Supporting growth observation' },
    { name: 'Number of leaves', role: 'Supporting growth observation' },
    { name: 'General plant condition', role: 'Supporting health observation' },
  ],

  controlledVariables: [
    {
      variable: 'Plant species and seed variety',
      controlMethod: 'Healthy mung bean (Vigna radiata) seeds drawn from a single uniform variety.',
    },
    {
      variable: 'Number of seeds initially planted per pot',
      controlMethod: 'Equal seed count sown per pot, followed by a predefined post-germination thinning rule.',
    },
    {
      variable: 'Pot size and drainage arrangement',
      controlMethod: '8 similar pots with identical size and bottom drainage openings.',
    },
    {
      variable: 'Soil type and soil quantity',
      controlMethod: 'Uniform garden soil or growing medium added in equal quantities across all pots.',
    },
    {
      variable: 'Planting date',
      controlMethod: 'All pots sown on the same recorded date at consistent sowing depth.',
    },
    {
      variable: 'Growing location and light exposure',
      controlMethod: 'Common growing area with periodic documented pot rotation to minimize location bias.',
    },
    {
      variable: 'Measurement intervals',
      controlMethod: 'Water logging, soil checks, and growth measurements conducted on identical scheduled intervals.',
    },
    {
      variable: 'Experimental duration',
      controlMethod: 'Planned ~3–4 week study window applied identically to Group A and Group B.',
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
