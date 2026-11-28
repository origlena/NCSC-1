export const researchContent = {
  overview: {
    heading: 'Research Overview',
    lead: 'Farm Origlena investigates whether checking root-zone soil moisture prior to watering can reduce cumulative water supplied to mung bean (Vigna radiata) plants without compromising observed growth under controlled pot conditions.',
    paragraphs: [
      'Agricultural irrigation frequently follows fixed calendar intervals—watering plants every day or every alternate day with a routine volume—even when temperature, humidity, cloud cover, and plant developmental stage alter how rapidly soil actually dries.',
      'This student-led National Children’s Science Congress (NCSC) study designs a transparent, low-cost, controlled pot experiment comparing a fixed-schedule irrigation group (Group A) against a soil-moisture-informed irrigation group (Group B). Every experimental parameter, volume applied, and plant growth measurement is structured to be recorded openly before drawing any conclusions.',
    ],
  },

  themeAlignment: {
    heading: 'NCSC Theme Alignment',
    focalTheme: 'Science and Innovation for Sustainability',
    subTheme: 'Water: Harvesting, Harnessing, Recycling & Conservation',
    scopeClarification:
      'Within the broad NCSC sub-theme, this project focuses specifically on irrigation efficiency and water conservation at the root zone—testing whether matching irrigation timing to observed soil moisture lowers total water supplied compared with fixed calendar watering.',
    scopeBoundaryNote:
      'Boundary of inquiry: This experiment does not directly investigate rainwater harvesting, wastewater recycling, or groundwater recharge. Its scope is strictly limited to measuring applied irrigation volumes and plant growth response under two controlled watering schedules.',
  },

  problemStatement: {
    heading: 'Problem Statement',
    summary:
      'Fixed-schedule irrigation applies water based on elapsed calendar time rather than the actual moisture condition of the soil surrounding plant roots.',
    points: [
      {
        title: 'Mismatch with soil evaporation demand',
        detail:
          'Soil dries at different rates depending on ambient temperature, airflow, sunlight, and canopy size. Fixed schedules cannot adjust when cooler or more humid conditions slow soil drying.',
      },
      {
        title: 'Potential over-application and percolation loss',
        detail:
          'When water is applied to soil that already holds adequate moisture, excess water may drain past the root zone without benefiting plant growth.',
      },
      {
        title: 'Accessibility barrier for small-scale growers',
        detail:
          'Commercial automated irrigation controllers can be expensive or complex. Evaluating simple, repeatable soil-moisture-informed decision rules in a controlled study helps clarify what can be achieved with low-cost tools.',
      },
    ],
  },

  localRelevance: {
    heading: 'Local & Educational Relevance',
    paragraphs: [
      'Mung bean (Vigna radiata) is a short-duration pulse crop widely cultivated across India, including kitchen gardens, smallholder plots, and summer cropping windows where water availability requires careful management. Its rapid germination and clear vegetative milestones make it well suited for a reproducible student-led pot study.',
      'By documenting every step using accessible measuring cylinders, simple rulers, and calibrated low-cost moisture observation methods, this study aims to produce a transparent educational reference for small-scale cultivation and school-level scientific inquiry. Because local irrigation wastage varies widely by soil type and management practice, this page intentionally refrains from citing unverified local water-loss percentages.',
    ],
  },

  researchGap: {
    heading: 'Research Gap & Student Contribution',
    establishedContext:
      'Soil-moisture-based irrigation scheduling is a well-established scientific and agronomic principle supported by decades of international and Indian field research. This study does not claim to invent a new irrigation technology or represent the first soil-moisture irrigation system.',
    studentContribution:
      'The contribution of Farm Origlena is a local, controlled, low-cost, and fully reproducible experimental comparison tailored to mung bean in small pots—documenting exact volumes supplied, transparent calculation formulas, and growth parity under everyday resource constraints suitable for student science investigation.',
  },

  objectives: [
    'Design and establish a controlled two-group pot experiment with mung bean (Vigna radiata) maintaining uniform soil medium, pot size, planting date, and ambient exposure across all replicates.',
    'Calibrate and document a repeatable, low-cost soil-moisture observation method and clear irrigation decision rule for Group B prior to initiating measurements.',
    'Accurately measure and log cumulative irrigation water volume (in millilitres) supplied to each individual pot in Group A (fixed schedule) and Group B (soil-moisture-informed) throughout the trial period.',
    'Record plant growth indicators—specifically plant height (cm) and leaf count—at identical observation intervals across both groups.',
    'Compare mean cumulative water supplied and observed plant growth between Group A and Group B transparently, reporting any water savings, parity, or higher usage without bias.',
  ],

  hypotheses: {
    researchHypothesis:
      'Soil-moisture-informed irrigation scheduling may reduce the total volume of water supplied compared with a fixed irrigation schedule while maintaining comparable plant growth under controlled conditions.',
    nullHypothesis:
      'The two irrigation scheduling methods will not produce a meaningful difference in water supplied or plant growth under the experimental conditions.',
  },

  about: {
    motivation: [
      'Water conservation in everyday plant care and small-scale agriculture often starts with a deceptively simple question: are we watering because the soil is dry, or simply because it is the usual time to water?',
      'Farm Origlena was started to approach practical agricultural questions with patience, transparent protocols, and honest reporting. Rather than jumping to assumed conclusions, the initiative separates planning from observation and commits to publishing data only once measurements are genuinely collected.',
    ],
    scientificIntegrityPrinciples: [
      'Distinguish clearly between planned methodology, verified observations, analysed findings, and final conclusions.',
      'Never fabricate measurements, percentages, photographs, or completed milestones prior to conducting the trial.',
      'Report negative or neutral outcomes honestly—a negative water-reduction percentage is never presented as a saving.',
      'Keep experimental configurations, formulas, and raw logs open for inspection and replication.',
    ],
  },
} as const;
