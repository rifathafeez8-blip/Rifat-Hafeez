export interface DiagnosticAssay {
  id: string;
  code: string;
  name: string;
  category: 'Preventive Panels' | 'Cardiometabolic' | 'Hormone & Thyroid' | 'Genetics' | 'Microbiology';
  specimen: string;
  fasting: string;
  turnaroundHours: number;
  priceUsd: number;
  biomarkerCount: number;
  methodology: string;
  summary: string;
  includedMarkers: string[];
}

export interface QualityBenchmark {
  code: string;
  assayName: string;
  methodology: string;
  analyticalCv: string;
  medianTat: string;
  accreditation: string;
}

export interface CollectionHub {
  id: string;
  name: string;
  address: string;
  hours: string;
  walkInSupport: boolean;
}

export const DIAGNOSTIC_ASSAYS: DiagnosticAssay[] = [
  {
    id: 'assay-comp-metabolic',
    code: 'MD-104',
    name: 'Comprehensive Baseline Health Panel',
    category: 'Preventive Panels',
    specimen: 'Serum + Whole Blood (EDTA)',
    fasting: '8–10 hrs fasting',
    turnaroundHours: 8,
    priceUsd: 95,
    biomarkerCount: 42,
    methodology: 'Photometric Chemistry & Flow Cytometry',
    summary:
      'Complete blood count with 5-part differential, hepatic and renal function enzymes, electrolytes, fasting glucose, and lipid fractionation.',
    includedMarkers: [
      'CBC with 5-Part Differential',
      'ALT, AST, ALP & Total Bilirubin',
      'eGFR, Creatinine & BUN',
      'Total Cholesterol, LDL-C, HDL-C, Triglycerides',
      'Fasting Glucose & HbA1c',
    ],
  },
  {
    id: 'assay-cardio-advanced',
    code: 'MD-218',
    name: 'Advanced Lipid & ApoB Cardiometabolic Panel',
    category: 'Cardiometabolic',
    specimen: 'Serum (SST)',
    fasting: '10–12 hrs fasting',
    turnaroundHours: 12,
    priceUsd: 135,
    biomarkerCount: 14,
    methodology: 'Immunoturbidimetry & NMR Lipoprotein',
    summary:
      'Quantifies atherogenic particle burden via Apolipoprotein B, Lipoprotein(a), high-sensitivity CRP, and insulin resistance index.',
    includedMarkers: [
      'Apolipoprotein B (ApoB)',
      'Lipoprotein(a) [Lp(a)]',
      'High-Sensitivity C-Reactive Protein (hs-CRP)',
      'Fasting Insulin & HOMA-IR Calculation',
      'LDL Particle Number & Small Dense LDL',
    ],
  },
  {
    id: 'assay-thyroid-full',
    code: 'MD-309',
    name: 'Complete Thyroid & Autoimmune Axis',
    category: 'Hormone & Thyroid',
    specimen: 'Serum (SST)',
    fasting: 'No fasting required (morning draw advised)',
    turnaroundHours: 6,
    priceUsd: 110,
    biomarkerCount: 6,
    methodology: 'Electrochemiluminescence Immunoassay (ECLIA)',
    summary:
      'Evaluates central pituitary signaling, bioavailable peripheral hormones, and thyroid peroxidase/thyroglobulin autoantibodies.',
    includedMarkers: [
      'TSH (3rd Generation)',
      'Free Thyroxine (Free T4)',
      'Free Triiodothyronine (Free T3)',
      'Reverse T3',
      'Thyroid Peroxidase (TPO) & Thyroglobulin Antibodies',
    ],
  },
  {
    id: 'assay-endocrine-repro',
    code: 'MD-342',
    name: 'Endocrine & Adrenal Vitality Profile',
    category: 'Hormone & Thyroid',
    specimen: 'Serum (Morning Draw 07:30–09:30)',
    fasting: '8 hrs fasting',
    turnaroundHours: 14,
    priceUsd: 165,
    biomarkerCount: 11,
    methodology: 'LC-MS/MS Tandem Mass Spectrometry',
    summary:
      'High-sensitivity steroid hormone quantitation using liquid chromatography–tandem mass spectrometry for diurnal and gonadal balance.',
    includedMarkers: [
      'Total & Free Testosterone (LC-MS/MS)',
      'Estradiol (Sensitive LC-MS/MS)',
      'SHBG & Albumin',
      'DHEA-Sulfate & Morning Cortisol',
      'LH, FSH & Prolactin',
    ],
  },
  {
    id: 'assay-hereditary-onco',
    code: 'MD-501',
    name: 'Hereditary Cardiomyopathy & Oncology NGS Panel',
    category: 'Genetics',
    specimen: 'Whole Blood (EDTA) or Saliva',
    fasting: 'No fasting required',
    turnaroundHours: 168,
    priceUsd: 420,
    biomarkerCount: 78,
    methodology: 'Illumina Short-Read Next-Generation Sequencing',
    summary:
      'Targeted exon sequencing of 78 clinically actionable ACMG secondary-finding genes with board-certified geneticist sign-off.',
    includedMarkers: [
      'BRCA1 / BRCA2 & Lynch Syndrome Genes',
      'LDLR, APOB & PCSK9 Familial Hypercholesterolemia',
      'MYBPC3, MYH7 & SCN5A Arrhythmia Loci',
      'Copy Number Variant (CNV) Detection',
    ],
  },
  {
    id: 'assay-pgx-meds',
    code: 'MD-519',
    name: 'Pharmacogenomics (PGx) Medication Response',
    category: 'Genetics',
    specimen: 'Buccal Swab or Whole Blood (EDTA)',
    fasting: 'No fasting required',
    turnaroundHours: 120,
    priceUsd: 245,
    biomarkerCount: 24,
    methodology: 'Real-Time qPCR & Allelic Discrimination',
    summary:
      'Maps CYP450 metabolic phenotypes across 24 drug-gene pairs guiding dosing for statins, SSRIs, anticoagulants, and analgesics.',
    includedMarkers: [
      'CYP2C19, CYP2D6, CYP2C9 & CYP3A5',
      'SLCO1B1 Statin Myopathy Risk',
      'VKORC1 & Factor V Leiden',
      'CPIC Guideline Dosing Summary',
    ],
  },
  {
    id: 'assay-micronutrient',
    code: 'MD-148',
    name: 'Essential Micronutrient & Iron Kinetics Panel',
    category: 'Preventive Panels',
    specimen: 'Serum + Whole Blood (EDTA)',
    fasting: '8–10 hrs fasting',
    turnaroundHours: 12,
    priceUsd: 120,
    biomarkerCount: 10,
    methodology: 'ICP-MS & Chemiluminescence',
    summary:
      'Assesses cellular iron stores, oxygen transport cofactors, bone metabolism, and methylated B-vitamin status.',
    includedMarkers: [
      'Ferritin, Serum Iron & TIBC',
      '25-Hydroxy Vitamin D (D2 + D3)',
      'Vitamin B12 & Folate',
      'RBC Magnesium & Serum Zinc',
      'Calcium & Parathyroid Hormone (PTH)',
    ],
  },
  {
    id: 'assay-respiratory-pcr',
    code: 'MD-612',
    name: 'Multiplex Respiratory Pathogen RT-PCR',
    category: 'Microbiology',
    specimen: 'Nasopharyngeal Swab',
    fasting: 'No fasting required',
    turnaroundHours: 4,
    priceUsd: 140,
    biomarkerCount: 22,
    methodology: 'Multiplex Real-Time RT-PCR',
    summary:
      'Simultaneous nucleic acid amplification identifying 18 viral and 4 atypical bacterial respiratory pathogens from a single swab.',
    includedMarkers: [
      'Influenza A (H1/H3) & Influenza B',
      'SARS-CoV-2 & RSV A/B',
      'Adenovirus, Rhinovirus & Parainfluenza 1–4',
      'Mycoplasma pneumoniae & Bordetella pertussis',
    ],
  },
];

export const QUALITY_BENCHMARKS: QualityBenchmark[] = [
  {
    code: 'CHEM-8000',
    assayName: 'Automated Clinical Chemistry',
    methodology: 'Spectrophotometry & ISE',
    analyticalCv: '0.84%',
    medianTat: '4.2 hrs',
    accreditation: 'CAP / ISO 15189',
  },
  {
    code: 'HEMA-XN9',
    assayName: 'Flow Cytometry Hematology',
    methodology: 'Fluorescence Flow',
    analyticalCv: '1.12%',
    medianTat: '2.5 hrs',
    accreditation: 'CAP / CLIA',
  },
  {
    code: 'LCMS-6500',
    assayName: 'Steroid & Peptide Mass Spec',
    methodology: 'LC-MS/MS Triple Quad',
    analyticalCv: '2.35%',
    medianTat: '11.8 hrs',
    accreditation: 'CDC HoSt Certified',
  },
  {
    code: 'PCR-Q96',
    assayName: 'Multiplex Pathogen RT-PCR',
    methodology: 'TaqMan Real-Time PCR',
    analyticalCv: '0.95%',
    medianTat: '3.6 hrs',
    accreditation: 'FDA EUA / CAP',
  },
  {
    code: 'NGS-NV6K',
    assayName: 'Targeted Exome Genomics',
    methodology: 'Illumina Sequencing-by-Synthesis',
    analyticalCv: '99.92% PPA',
    medianTat: '144 hrs',
    accreditation: 'CAP Molecular / NY CLEP',
  },
];

export const COLLECTION_HUBS: CollectionHub[] = [
  {
    id: 'hub-central',
    name: 'Central Reference Lab & Draw Suite',
    address: '420 Cedar Avenue, Suite 100',
    hours: 'Mon–Sat · 06:30 – 19:00',
    walkInSupport: true,
  },
  {
    id: 'hub-westside',
    name: 'Westside Medical Pavilion Hub',
    address: '1180 Harbor Boulevard, Floor 2',
    hours: 'Mon–Fri · 07:00 – 17:30',
    walkInSupport: true,
  },
  {
    id: 'hub-north',
    name: 'Northgate Outpatient Clinic',
    address: '890 Oakridge Parkway, Unit B',
    hours: 'Mon–Sat · 07:00 – 15:00',
    walkInSupport: false,
  },
];
