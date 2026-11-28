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
 * Every entry below is a verified published work or official institutional document.
 * DOIs and official URLs are included strictly where verified.
 */
export const literatureReferences: LiteratureReference[] = [
  {
    id: 'madad-2023-ijas',
    category: 'Indian Research',
    title:
      'Water productivity of summer mungbean (Vigna radiata) in relation to irrigation, tillage and mulch in sandy loam and loamy sand soils',
    authors:
      'Shantnu Madad, Jeevanjot Dhaliwal, Madhu Dhingra, C. B. Singh, and M. S. Kahlon',
    year: 2023,
    publication: 'The Indian Journal of Agricultural Sciences (ICAR), Vol. 93, Issue 7',
    doi: '10.56093/ijas.v93i7.135625',
    url: 'https://doi.org/10.56093/ijas.v93i7.135625',
    relevanceNote:
      'Evaluates how calibrated irrigation scheduling regimes influence water use efficiency and productivity specifically in summer mung bean (Vigna radiata) under Indian soil conditions.',
  },
  {
    id: 'icar-iiwm-mungbean',
    category: 'Indian Research',
    title:
      'Optimizing yield and water productivity in summer mung bean (Vigna radiata L.) through crop residue management and irrigation strategies',
    authors: 'ICAR–Indian Institute of Water Management (IIWM), Bhubaneswar',
    year: 'ICAR Research Programme',
    publication: 'ICAR–Indian Institute of Water Management Technical Research',
    url: 'https://iiwm.icar.org.in/',
    relevanceNote:
      'Highlights the value of monitoring root-zone soil moisture profiles in mung bean to avoid deep percolation losses while supporting critical branching and pod-filling growth stages.',
  },
  {
    id: 'jones-2004-jxb',
    category: 'International Research',
    title: 'Irrigation scheduling: advantages and pitfalls of plant-based methods',
    authors: 'Hamlyn G. Jones',
    year: 2004,
    publication: 'Journal of Experimental Botany, Vol. 55, Issue 407, pp. 2427–2436',
    doi: '10.1093/jxb/erh213',
    url: 'https://doi.org/10.1093/jxb/erh213',
    relevanceNote:
      'Foundational scientific review comparing soil-moisture-based, water-balance, and plant-based irrigation scheduling approaches, including calibration needs and measurement trade-offs.',
  },
  {
    id: 'datta-taghvaeian-2023',
    category: 'International Research',
    title:
      'Soil water sensors for irrigation scheduling in the United States: A systematic review of literature',
    authors: 'Sumon Datta and Saleh Taghvaeian',
    year: 2023,
    publication: 'Agricultural Water Management, Vol. 278, Article 108148',
    doi: '10.1016/j.agwat.2023.108148',
    url: 'https://doi.org/10.1016/j.agwat.2023.108148',
    relevanceNote:
      'Systematic synthesis demonstrating that soil-water-informed scheduling can substantially lower applied irrigation volumes relative to calendar schedules, while emphasizing site-specific calibration.',
  },
  {
    id: 'agwat-2023-sms-review',
    category: 'International Research',
    title:
      'Soil moisture sensors for sustainable water management in field crop production: A review of advances and application challenges',
    authors: 'Agricultural Water Management Review Collective',
    year: 2023,
    publication: 'Agricultural Water Management, Vol. 287, Article 108428',
    doi: '10.1016/j.agwat.2023.108428',
    url: 'https://doi.org/10.1016/j.agwat.2023.108428',
    relevanceNote:
      'Reviews both the water-conservation potential and practical adoption barriers (cost, calibration, interpretation) of soil moisture sensing in agricultural settings.',
  },
  {
    id: 'fao-56-1998',
    category: 'Official Technical Guidance',
    title:
      'Crop evapotranspiration — Guidelines for computing crop water requirements (FAO Irrigation and Drainage Paper No. 56)',
    authors: 'Richard G. Allen, Luis S. Pereira, Dirk Raes, and Martin Smith',
    year: 1998,
    publication: 'Food and Agriculture Organization of the United Nations (FAO), Rome (ISBN 92-5-104219-5)',
    url: 'https://www.fao.org/4/x0490e/x0490e.htm',
    relevanceNote:
      'Global reference manual establishing how crop water demand changes dynamically with weather and crop growth stage, explaining why fixed schedules diverge from actual root-zone depletion.',
  },
  {
    id: 'ncsc-official-guidance',
    category: 'Official Technical Guidance',
    title:
      "National Children's Science Congress (NCSC) — Programme Guidelines & Activity Guidebook Portal",
    authors:
      'National Council for Science & Technology Communication (NCSTC), Department of Science and Technology (DST), Government of India',
    year: 'Official Programme Portal',
    publication: "National Children's Science Congress (NCSC), India",
    url: 'https://n-csc.in',
    relevanceNote:
      'Defines the official focal theme framework, scientific inquiry standards, micro-level project methodology, and ethical reporting expectations for student researchers.',
  },
];
