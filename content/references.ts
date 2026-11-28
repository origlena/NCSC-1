export type ReferenceCategory =
  | 'Indian Research'
  | 'International Research'
  | 'Official Technical Guidance';

export interface LiteratureReference {
  id: string;
  category: ReferenceCategory;
  title: string;
  authors: string;
  year: number | string;
  publication: string;
  doi?: string;
  url?: string;
  relevanceNote: string;
}

/**
 * Verified references aligned directly with Sections 5, 6, and 15 of the
 * Farm Origlena NCSC 2026–2027 research report.
 */
export const literatureReferences: LiteratureReference[] = [
  {
    id: 'kumar-2017-ijas',
    category: 'Indian Research',
    title:
      'Irrigation Decision Support Based on Crop Demand and Soil Moisture Deficit',
    authors: 'Kumar, Patel, and Rajput',
    year: 2017,
    publication: 'Indian Journal of Agricultural Sciences, Vol. 87, Issue 5',
    doi: '10.56093/ijas.v87i5.70184',
    url: 'https://doi.org/10.56093/ijas.v87i5.70184',
    relevanceNote:
      'Studied irrigation decision-support approaches based on crop water demand and soil moisture deficit. Supports the core principle of Farm Origlena that irrigation decisions should reflect soil-water conditions rather than relying entirely on a fixed schedule.',
  },
  {
    id: 'tyagi-2012-niscair',
    category: 'Indian Research',
    title: 'Soil Moisture Measurement for Irrigation Water-Use Efficiency',
    authors: 'Tyagi et al.',
    year: 2012,
    publication: 'CSIR–NISCAIR Research Repository',
    url: 'http://nopr.niscpr.res.in/handle/123456789/14715',
    relevanceNote:
      'Examined soil moisture measurement methods and their role in improving irrigation water-use efficiency. Grounds this project’s use of soil moisture observations or a calibrated indirect pot-mass measurement method on a small scale.',
  },
  {
    id: 'datta-taghvaeian-2023',
    category: 'International Research',
    title:
      'Soil Water Sensors for Irrigation Scheduling in the United States: A Systematic Review of Literature',
    authors: 'Sumon Datta and Saleh Taghvaeian',
    year: 2023,
    publication: 'Agricultural Water Management, Vol. 278, Article 108148',
    doi: '10.1016/j.agwat.2023.108148',
    url: 'https://doi.org/10.1016/j.agwat.2023.108148',
    relevanceNote:
      'Systematic review reporting that sensor-based irrigation scheduling generally used less water than traditional scheduling approaches while emphasizing that measurement accuracy depends strongly on proper calibration and careful interpretation.',
  },
  {
    id: 'gu-2020-asce',
    category: 'International Research',
    title: 'Irrigation Scheduling Approaches and Applications: A Review',
    authors: 'Zhe Gu, Z. Qi, R. Burghate, S. Yuan, X. Jiao, and J. Xu',
    year: 2020,
    publication: 'Journal of Irrigation and Drainage Engineering (ASCE)',
    doi: '10.1061/(ASCE)IR.1943-4774.0001464',
    url: 'https://doi.org/10.1061/(ASCE)IR.1943-4774.0001464',
    relevanceNote:
      'Reviews four major irrigation scheduling paradigms—evapotranspiration/water-balance, soil-moisture-based, plant-water-status, and model-based methods—framing this study’s focus on soil moisture as an observable decision variable.',
  },
  {
    id: 'fao-handbook-a1336e',
    category: 'Official Technical Guidance',
    title:
      'Technical Handbook on Pressurized Irrigation Techniques — Irrigation Scheduling',
    authors: 'Food and Agriculture Organization of the United Nations (FAO)',
    year: 'FAO Technical Handbook',
    publication: 'FAO Document Repository',
    url: 'https://www.fao.org/4/a1336e/a1336e.pdf',
    relevanceNote:
      'Describes irrigation scheduling as a process integrating soil-water status, crop-water requirements, soil type, and climatic conditions—supporting the comparison between fixed schedules and moisture-informed timing.',
  },
  {
    id: 'dst-ncsc-guidebook-2026-27',
    category: 'Official Technical Guidance',
    title:
      "Activity Guidebook for National Children's Science Congress 2026–27",
    authors:
      'Department of Science and Technology (DST), Government of India',
    year: '2026–2027',
    publication: "National Children's Science Congress (NCSC), India",
    url: 'https://dst.gov.in/sites/default/files/Activity-Guidebook-for-NCSC-2026-27_0.pdf',
    relevanceNote:
      'Official DST guidebook establishing the NCSC 2026–27 theme framework, scientific inquiry methodology, micro-level project scope, and ethical documentation standards.',
  },
];
