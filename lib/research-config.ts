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
  classLevel?: string;
  institution: string;
  location: string;
  academicLevel: string;
  email?: string;
  note: string;
}

export const researchConfig = {
  brand: {
    name: 'Farm Origlena',
    contactEmail: 'origlena0299@gmail.com',
    tagline: 'Student-Led Agricultural & Water Conservation Research',
    initiativeSummary:
      'Farm Origlena is a student-led agricultural research project created to understand and address real-world farming challenges using simple scientific observation, hands-on experimentation, and affordable tools.',
    finalStatement:
      'Scientific water conservation begins with understanding when, where, and how much water a plant actually needs.',
  },

  project: {
    title: 'Soil-Moisture-Informed Irrigation Scheduling for Water Conservation',
    subtitle:
      'A Low-Cost Experimental Study on Improving Irrigation Efficiency in Mung Bean (Vigna radiata)',
    researchQuestion:
      'Can soil-moisture-informed irrigation scheduling reduce the total volume of water supplied to mung bean plants compared with a fixed irrigation schedule, while maintaining comparable plant growth under controlled pot conditions?',
    context: "National Children's Science Congress (NCSC), India",
    academicSession: '2026–2027',
    focalTheme: 'Science and Innovation for Sustainability',
    subTheme: 'Water: Harvesting, Harnessing, Recycling & Conservation',
    researchSubFocus: 'Water Conservation through Efficient Irrigation Practices',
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
    lastUpdatedNote:
      'Academic Session 2026–2027 protocol prepared; experimental trial not yet initiated.',
    transparencyStatement:
      'This study is currently in the planning and protocol preparation phase. No experimental measurements, water-saving percentages, or trial photographs have been recorded yet. Final conclusions regarding water savings will be drawn only after all experimental data have been collected and analyzed.',
  },

  experiment: {
    proposedPotsPerGroup: 4,
    proposedTotalPots: 8,
    groupA: {
      code: 'A',
      name: 'Group A — Fixed-Schedule Irrigation',
      shortName: 'Fixed-Schedule Irrigation',
      ruleSummary:
        'Plants receive irrigation according to a predefined calendar schedule and documented water volume established before the experiment begins, serving as the comparison group.',
      potIds: ['A1', 'A2', 'A3', 'A4'],
    },
    groupB: {
      code: 'B',
      name: 'Group B — Soil-Moisture-Informed Irrigation',
      shortName: 'Soil-Moisture-Informed Irrigation',
      ruleSummary:
        'Plants receive irrigation according to a predefined soil-moisture observation rule using a calibrated pot-mass approach or a suitable low-cost soil moisture sensor, kept consistent throughout the trial.',
      potIds: ['B1', 'B2', 'B3', 'B4'],
    },
    proposedDurationLabel: 'Approximately 3 to 4 weeks',
    proposedDurationDays: null as number | null,
    proposedStartDate: null as string | null,
    proposedEndDate: null as string | null,
    observationIntervalLabel:
      'Regular, predefined observation intervals documented prior to sowing',
    growingMediumLabel:
      'Uniform garden soil or selected growing medium in equal quantities per pot',
    potSpecificationLabel:
      '8 similar pots with matching size and drainage holes; positions periodically rotated to reduce location variation',
  },

  journeyStages: [
    {
      id: 'problem-identification',
      stepNumber: '01',
      title: 'Problem Identification',
      shortDescription:
        'Defined the irrigation scheduling challenge, local West Bengal relevance, and NCSC water conservation alignment.',
      status: 'completed',
    },
    {
      id: 'literature-review',
      stepNumber: '02',
      title: 'Literature Review',
      shortDescription:
        'Reviewed Indian studies (Kumar et al. 2017; Tyagi et al. 2012), global reviews (Datta & Taghvaeian 2023; Gu et al. 2020), and FAO guidance.',
      status: 'completed',
    },
    {
      id: 'research-question',
      stepNumber: '03',
      title: 'Research Question',
      shortDescription:
        'Formulated the testable research question, six objectives, variables, and research/null hypotheses.',
      status: 'completed',
    },
    {
      id: 'experimental-design',
      stepNumber: '04',
      title: 'Experimental Design',
      shortDescription:
        'Documented the 8-pot protocol, materials list, controlled variables, and logging sheets (final pre-sowing calibration pending).',
      status: 'in_progress',
    },
    {
      id: 'data-collection',
      stepNumber: '05',
      title: 'Data Collection',
      shortDescription:
        'Pending sowing and systematic 3–4 week logging of water volumes (mL), soil moisture checks, and mung bean growth.',
      status: 'pending',
    },
    {
      id: 'data-analysis',
      stepNumber: '06',
      title: 'Data Analysis',
      shortDescription:
        'Pending completion of trial observations to compute group means, relative water reduction (%), and growth parity.',
      status: 'pending',
    },
    {
      id: 'conclusion',
      stepNumber: '07',
      title: 'Conclusion',
      shortDescription:
        'Pending evidence-based evaluation of hypotheses, limitations review, and final NCSC 2026–2027 report completion.',
      status: 'pending',
    },
  ] as JourneyStage[],

  /**
   * Public researcher and mentor information synced with the NCSC 2026–2027 report.
   * Sensitive identifiers (phone numbers, home addresses, and student roll numbers)
   * are intentionally excluded from public display for student privacy.
   */
  people: {
    researcher: {
      roleLabel: 'Student Researcher',
      name: 'Jarjish Alam',
      classLevel: 'Class X',
      institution: 'PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur',
      location: 'Dakshin Dinajpur, West Bengal, India',
      academicLevel: 'Class X · Academic Session 2026–2027',
      email: 'origlena0299@gmail.com',
      note: 'Leading the Farm Origlena NCSC investigation, controlled pot experiment design, systematic water-use logging, and plant-growth documentation.',
    } as ResearcherProfile,
    mentor: {
      roleLabel: 'Research Guide / Mentor',
      name: 'Project Guide Teacher (PM SHRI Jawahar Navodaya Vidyalaya)',
      institution: 'PM SHRI Jawahar Navodaya Vidyalaya, Dakshin Dinajpur',
      location: 'Dakshin Dinajpur, West Bengal, India',
      academicLevel: 'NCSC Guide Teacher / Mentor',
      note: 'Providing guidance on fixed-schedule calibration, experimental setup approval, and scientific reporting standards.',
    } as ResearcherProfile,
  },

  documentationChecklist: [
    'Research planning notes',
    'Experimental design and approved methodology',
    'Materials and equipment record',
    'Dated laboratory or field notebook',
    'Original water-use measurements',
    'Plant-growth observation sheets',
    'Photographs of the experimental setup',
    'Data analysis and graphs',
    'Final experimental report',
  ],

  resources: [
    {
      id: 'final-report',
      title: 'Final Research Report',
      category: 'Document',
      description:
        'Complete NCSC 2026–2027 project report covering project overview, literature review, methodology, empirical measurements, discussion, and final conclusions.',
      format: 'PDF',
      available: false,
      pendingNote:
        'Report structure and methodology are prepared; final PDF will be published after experimental data collection and analysis.',
    },
    {
      id: 'abstract',
      title: 'Project Abstract',
      category: 'Document',
      description:
        'Structured project abstract summarizing the research question, 8-pot mung bean comparison, measured variables, and provisional scope.',
      format: 'Web Abstract (PDF Pending)',
      available: true,
      href: '/resources#project-abstract',
      isExternal: false,
    },
    {
      id: 'poster',
      title: 'Research Poster',
      category: 'Document',
      description:
        'Visual presentation layout summarizing experimental setup, irrigation protocol, empirical graphs, and conclusions for NCSC presentation.',
      format: 'PDF',
      available: false,
      pendingNote: 'Pending verified experimental charts and trial photographs.',
    },
    {
      id: 'methodology-doc',
      title: 'Experimental Methodology Protocol',
      category: 'Document',
      description:
        'Detailed pot preparation, seed sowing, irrigation calibration, controlled variables, and notebook recording procedures.',
      format: 'Web Protocol (PDF Pending)',
      available: true,
      href: '/experiment',
      isExternal: false,
    },
    {
      id: 'data-summary',
      title: 'Data Summary & Measurement Dataset',
      category: 'Dataset',
      description:
        'Structured CSV/JSON dataset containing pot-level irrigation volumes (mL), soil moisture checks, and mung bean growth records.',
      format: 'CSV / JSON',
      available: false,
      pendingNote:
        'No experimental measurements have been recorded yet. Dataset files will be released upon completion of the 3–4 week trial.',
    },
    {
      id: 'references-bib',
      title: 'Research References & Literature List',
      category: 'Reference',
      description:
        'Verified bibliography covering Indian research (Kumar et al. 2017; Tyagi et al. 2012), global reviews (Datta & Taghvaeian 2023; Gu et al. 2020), and official guidance.',
      format: 'Web Reference List',
      available: true,
      href: '/research#literature-review',
      isExternal: false,
    },
    {
      id: 'fao-handbook',
      title: 'FAO Technical Handbook — Irrigation Scheduling',
      category: 'Official Guidance',
      description:
        'Food and Agriculture Organization (FAO) Technical Handbook on Pressurized Irrigation Techniques covering soil-water status and irrigation scheduling principles.',
      format: 'External PDF',
      available: true,
      href: 'https://www.fao.org/4/a1336e/a1336e.pdf',
      isExternal: true,
    },
    {
      id: 'ncsc-guidebook',
      title: "Official NCSC Activity Guidebook (2026–27)",
      category: 'Official Guidance',
      description:
        "Activity Guidebook for National Children's Science Congress 2026–27 published by the Department of Science and Technology (DST), Government of India.",
      format: 'External PDF',
      available: true,
      href: 'https://dst.gov.in/sites/default/files/Activity-Guidebook-for-NCSC-2026-27_0.pdf',
      isExternal: true,
    },
  ] as ResourceItem[],
} as const;
