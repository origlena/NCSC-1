import { NextResponse } from 'next/server';
import { methodologyContent } from '@/content/methodology';
import { literatureReferences } from '@/content/references';
import { researchContent } from '@/content/research';
import { researchConfig } from '@/lib/research-config';
import {
  RESEARCH_FAQS,
  SITE_DEFAULT_KEYWORDS,
  buildCanonicalUrl,
  buildRootJsonLdGraph,
  resolveSiteUrl,
} from '@/lib/seo';

export function GET() {
  const siteUrl = resolveSiteUrl();

  const payload = {
    schemaVersion: '1.0.0',
    generatedFor:
      'AI Search Engines, Large Language Models (LLMs), Generative Engine Optimization (GEO), and Academic Knowledge Graph Extraction',
    siteOrigin: siteUrl,
    discoveryEndpoints: {
      llmsIndex: buildCanonicalUrl('/llms.txt', siteUrl),
      llmsFullCorpus: buildCanonicalUrl('/llms-full.txt', siteUrl),
      aiKnowledgeGraphJson: buildCanonicalUrl('/api/ai-context', siteUrl),
      xmlSitemap: buildCanonicalUrl('/sitemap.xml', siteUrl),
      humansTxt: buildCanonicalUrl('/humans.txt', siteUrl),
    },
    entitySummary: {
      brandName: researchConfig.brand.name,
      tagline: researchConfig.brand.tagline,
      initiativeSummary: researchConfig.brand.initiativeSummary,
      projectTitle: researchConfig.project.title,
      projectSubtitle: researchConfig.project.subtitle,
      researchQuestion: researchConfig.project.researchQuestion,
      programme: researchConfig.project.context,
      academicSession: researchConfig.project.academicSession,
      focalTheme: researchConfig.project.focalTheme,
      subTheme: researchConfig.project.subTheme,
      researchSubFocus: researchConfig.project.researchSubFocus,
      studyCropCommonName: researchConfig.project.studyCropCommon,
      studyCropScientificName: researchConfig.project.studyCropScientific,
      studyType: researchConfig.project.studyType,
      contactEmail: researchConfig.brand.contactEmail,
    },
    people: {
      studentResearcher: {
        name: researchConfig.people.researcher.name,
        role: researchConfig.people.researcher.roleLabel,
        classLevel: researchConfig.people.researcher.classLevel,
        academicLevel: researchConfig.people.researcher.academicLevel,
        institution: researchConfig.people.researcher.institution,
        location: researchConfig.people.researcher.location,
        email: researchConfig.people.researcher.email,
        responsibilities: researchConfig.people.researcher.note,
      },
      mentorTeacher: {
        name: researchConfig.people.mentor.name,
        role: researchConfig.people.mentor.roleLabel,
        academicLevel: researchConfig.people.mentor.academicLevel,
        institution: researchConfig.people.mentor.institution,
        location: researchConfig.people.mentor.location,
        responsibilities: researchConfig.people.mentor.note,
      },
    },
    scientificTransparencyStatus: {
      currentPhase: researchConfig.status.phase,
      statusLabel: researchConfig.status.label,
      dataCollected: researchConfig.status.dataCollected,
      experimentCompleted: researchConfig.status.experimentCompleted,
      lastUpdatedNote: researchConfig.status.lastUpdatedNote,
      transparencyStatement: researchConfig.status.transparencyStatement,
    },
    experimentalDesign: {
      proposedTotalPots: researchConfig.experiment.proposedTotalPots,
      proposedPotsPerGroup: researchConfig.experiment.proposedPotsPerGroup,
      proposedDuration: researchConfig.experiment.proposedDurationLabel,
      groupA: researchConfig.experiment.groupA,
      groupB: researchConfig.experiment.groupB,
      independentVariable: methodologyContent.independentVariable,
      dependentVariables: methodologyContent.dependentVariables,
      controlledVariables: methodologyContent.controlledVariables,
      materials: methodologyContent.materials,
      methodologySteps: methodologyContent.steps,
    },
    scientificFormulas: {
      potCumulativeWaterMl: 'W_pot = sum(w_i) for all recorded watering events i on that pot',
      groupMeanWaterMl: 'Mean_Group = (1 / n) * sum(W_pot) across n valid replicate pots in the group',
      relativeWaterReductionPercent:
        'WaterReduction(%) = ((Mean_GroupA - Mean_GroupB) / Mean_GroupA) * 100',
    },
    researchFramework: {
      objectives: researchContent.objectives,
      hypotheses: researchContent.hypotheses,
      abstractParagraphs: researchContent.abstractAndConclusion.abstractParagraphs,
      provisionalConclusion: researchContent.abstractAndConclusion.provisionalConclusion,
      limitations: researchContent.discussionAndLimitations.limitations,
      futureScope: researchContent.discussionAndLimitations.futureScope,
    },
    verifiedLiteratureCitations: literatureReferences,
    frequentlyAskedQuestions: RESEARCH_FAQS,
    canonicalPages: [
      {
        path: '/',
        url: buildCanonicalUrl('/', siteUrl),
        title: 'Farm Origlena — Soil-Moisture Farm Irrigation Research',
      },
      {
        path: '/research',
        url: buildCanonicalUrl('/research', siteUrl),
        title: 'Research Question, NCSC Alignment & Literature Review',
      },
      {
        path: '/experiment',
        url: buildCanonicalUrl('/experiment', siteUrl),
        title: 'Controlled Pot Experimental Design & 9-Step Methodology',
      },
      {
        path: '/data',
        url: buildCanonicalUrl('/data', siteUrl),
        title: 'Irrigation Data Tables, Formulas & Results Framework',
      },
      {
        path: '/journal',
        url: buildCanonicalUrl('/journal', siteUrl),
        title: 'Transparent Chronological Research Journal',
      },
      {
        path: '/resources',
        url: buildCanonicalUrl('/resources', siteUrl),
        title: 'Project Abstract, Archive Checklist & Official References',
      },
      {
        path: '/about',
        url: buildCanonicalUrl('/about', siteUrl),
        title: 'About Farm Origlena — Jarjish Alam (Class X) & Mentor Arnab Poddar',
      },
    ],
    keywords: SITE_DEFAULT_KEYWORDS,
    schemaOrgJsonLdGraph: buildRootJsonLdGraph(siteUrl),
  };

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400',
      'X-Robots-Tag': 'index, follow',
    },
  });
}
