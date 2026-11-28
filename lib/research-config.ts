export type ResearchPhaseKey =
  | 'planning'
  | 'setup'
  | 'data_collection'
  | 'analysis'
  | 'completed';

export type JourneyStageStatus = 'completed' | 'in_progress' | 'pending';

export interface JourneyStage {
  id: string;
  stepNumber: string;
  title: string;
  shortDescription: string;
  status: JourneyStageStatus;
}

export interface ResourceItem {
  id: string;
  title: string;
  category: 'Document' | 'Dataset' | 'Reference' | 'Official Guidance';
  description: string;
  format: string;
  available: boolean;
  /** Local path under /public/documents/ or verified external URL */
  href?: string;
  isExternal?: boolean;
  pendingNote?: string;
}

export interface ResearcherProfile {
  roleLabel: string;
  name: string;
  institution: string;
  location: string;
  academicLevel: string;
  note: string;
}

export const researchConfig = {
  brand: {
    name: 'Farm Origlena',
    tagline: 'Student-Led Agricultural & Water Conservation Research',
    initiativeSummary:
      'Farm Origlena is an agricultural research initiative exploring practical farming challenges through scientific observation, experimentation, and low-cost approaches.',
  },

  project: {
    title: 'Soil-Moisture-Informed Irrigation Scheduling for Water Conservation',
    subtitle:
      'A Low-Cost Experimental Study on Improving Irrigation Efficiency in Mung Bean (Vigna radiata)',
    researchQuestion:
      'Can soil-moisture-informed irrigation scheduling reduce the total volume of water supplied to mung bean plants compared with a fixed irrigation schedule, while maintaining comparable plant growth under controlled pot conditions?',
    context: "National Children's Science Congress (NCSC), India",
    focalTheme: 'Science and Innovation for Sustainability',
    subTheme: 'Water: Harvesting, Harnessing, Recycling & Conservation',
    researchFocus: 'Water Conservation',
    studyCropCommon: 'Mung Bean',
    studyCropScientific: 'Vigna radiata',
    studyType: 'Controlled Pot Experiment',
  },

  status: {
    phase: 'planning' as ResearchPhaseKey,
    label: 'Planning / Experimental Data Pending',
    shortLabel: 'Planning Stage',
    dataCollected: false,
    experimentCompleted: false,
    lastUpdatedNote: 'Protocol finalized prior to sowing; experimental trial not yet initiated.',
    transparencyStatement:
      'This study is currently in the planning and protocol preparation phase. No experimental measurements, water-saving percentages, or trial photographs have been recorded yet. Actual observations and analysed outcomes will be published only after controlled measurements are completed.',
  },

  experiment: {
    proposedPotsPerGroup: 4,
    proposedTotalPots: 8,
    groupA: {
      code: 'A',
      name: 'Group A — Fixed-Schedule Irrigation',
      shortName: 'Fixed-Schedule Irrigation',
      ruleSummary:
        'Irrigated with a predetermined, uniform volume of water at fixed calendar intervals regardless of day-to-day variations in pot soil moisture.',
      potIds: ['A1', 'A2', 'A3', 'A4'],
    },
    groupB: {
      code: 'B',
      name: 'Group B — Soil-Moisture-Informed Irrigation',
      shortName: 'Soil-Moisture-Informed Irrigation',
      ruleSummary:
        'Soil moisture is checked at the same observation intervals using a calibrated low-cost observation method; water is supplied only when moisture falls below the defined threshold.',
      potIds: ['B1', 'B2', 'B3', 'B4'],
    },
    proposedDurationDays: null as number | null,
    proposedStartDate: null as string | null,
    proposedEndDate: null as string | null,
    observationIntervalLabel: 'Uniform scheduled observation intervals (to be finalized prior to sowing)',
    growingMediumLabel: 'Uniform soil type and equal measured mass/volume per pot',
    potSpecificationLabel: 'Identical pot dimensions, material, and drainage configuration',
  },

  journeyStages: [
    {
      id: 'problem-identification',
      stepNumber: '01',
      title: 'Problem Identification',
      shortDescription:
        'Defined the irrigation scheduling challenge and aligned the inquiry with NCSC water conservation goals.',
      status: 'completed',
    },
    {
      id: 'literature-review',
      stepNumber: '02',
      title: 'Literature Review',
      shortDescription:
        'Reviewed Indian, international, and FAO technical literature on crop water requirements and soil-moisture scheduling.',
      status: 'completed',
    },
    {
      id: 'research-question',
      stepNumber: '03',
      title: 'Research Question',
      shortDescription:
        'Formulated the testable research question, measurable objectives, and null/alternative hypotheses.',
      status: 'completed',
    },
    {
      id: 'experimental-design',
      stepNumber: '04',
      title: 'Experimental Design',
      shortDescription:
        'Drafted the controlled two-group pot protocol, variable controls, and measurement log schema (final pre-sowing calibration pending).',
      status: 'in_progress',
    },
    {
      id: 'data-collection',
      stepNumber: '05',
      title: 'Data Collection',
      shortDescription:
        'Pending sowing and daily/scheduled logging of irrigation volumes, soil moisture readings, and mung bean growth.',
      status: 'pending',
    },
    {
      id: 'data-analysis',
      stepNumber: '06',
      title: 'Data Analysis',
      shortDescription:
        'Pending completion of trial observations to compute group means, water volume comparisons, and growth parity.',
      status: 'pending',
    },
    {
      id: 'conclusion',
      stepNumber: '07',
      title: 'Conclusion',
      shortDescription:
        'Pending evidence-based evaluation of hypotheses, study limitations, and final NCSC report preparation.',
      status: 'pending',
    },
  ] as JourneyStage[],

  /**
   * Editable researcher and mentor information.
   * Keep personal phone numbers, home addresses, and student roll numbers out of public code.
   */
  people: {
    researcher: {
      roleLabel: 'Student Researcher',
      name: 'Configurable in research-config.ts (Student Lead — Farm Origlena)',
      institution: 'School / Institution details to be updated before submission',
      location: 'India',
      academicLevel: 'NCSC Student Participant',
      note: 'Leading experimental design, controlled pot trials, observation logging, and data documentation.',
    } as ResearcherProfile,
    mentor: {
      roleLabel: 'Research Guide / Mentor',
      name: 'Configurable in research-config.ts (Guide Teacher / Mentor)',
      institution: 'School / Academic Guidance',
      location: 'India',
      academicLevel: 'Project Mentor',
      note: 'Providing methodological guidance, experimental review, and scientific reporting feedback.',
    } as ResearcherProfile,
  },

  resources: [
    {
      id: 'final-report',
      title: 'Final Research Report',
      category: 'Document',
      description:
        'Complete NCSC project report covering background, methodology, empirical data, analysis, and conclusions.',
      format: 'PDF',
      available: false,
      pendingNote:
        'Pending completion of the experimental trial, data analysis, and final manuscript review.',
    },
    {
      id: 'abstract',
      title: 'Research Abstract',
      category: 'Document',
      description:
        'Concise structured summary of the research question, experimental methods, key findings, and limitations.',
      format: 'PDF',
      available: false,
      pendingNote:
        'Will be published once experimental results are recorded so findings are accurately represented.',
    },
    {
      id: 'poster',
      title: 'Research Poster',
      category: 'Document',
      description:
        'Visual presentation layout summarizing experimental setup, irrigation protocol, charts, and conclusions for NCSC presentation.',
      format: 'PDF',
      available: false,
      pendingNote: 'Pending empirical charts and verified trial photographs.',
    },
    {
      id: 'methodology-doc',
      title: 'Experimental Methodology Protocol',
      category: 'Document',
      description:
        'Step-by-step controlled pot study protocol, controlled variables checklist, and irrigation logging procedure.',
      format: 'Web Protocol (PDF Pending)',
      available: false,
      pendingNote:
        'Proposed methodology is viewable on the Experiment page; printable PDF will be posted after pre-sowing calibration.',
    },
    {
      id: 'data-summary',
      title: 'Data Summary & Measurement Dataset',
      category: 'Dataset',
      description:
        'Structured CSV/JSON dataset containing pot-level irrigation volumes, soil moisture checks, and mung bean growth records.',
      format: 'CSV / JSON',
      available: false,
      pendingNote:
        'No experimental measurements have been recorded yet. Dataset files will be released upon completion of data collection.',
    },
    {
      id: 'references-bib',
      title: 'Research References & Literature List',
      category: 'Reference',
      description:
        'Verified bibliography of Indian research, international irrigation studies, and FAO technical guidelines.',
      format: 'Web Reference List',
      available: true,
      href: '/research#literature-review',
      isExternal: false,
    },
    {
      id: 'ncsc-guidebook',
      title: 'Official NCSC Portal & Activity Guidebook',
      category: 'Official Guidance',
      description:
        'Official portal of the National Children’s Science Congress (NCSTC, Department of Science and Technology, Government of India) hosting programme guidelines and activity guidebooks.',
      format: 'External Website',
      available: true,
      href: 'https://n-csc.in',
      isExternal: true,
    },
  ] as ResourceItem[],
} as const;
