import { FieldConfig } from "./types";

export const DOMAIN_LABELS: Record<number, string> = {
  1: "Study Identification",
  2: "Population & Data",
  3: "AMR Outcomes",
  4: "AI/ML Methods",
  5: "Performance & Validation",
  6: "Interpretability",
  7: "Equity & Bias",
  8: "Clinical Implementation",
};

export const FIELD_CONFIGS: FieldConfig[] = [
  // Domain 1
  { key: "first_author", label: "First Author", type: "string", domain: 1 },
  { key: "year", label: "Year", type: "number", domain: 1 },
  { key: "title", label: "Title", type: "string", domain: 1 },
  { key: "journal", label: "Journal", type: "string", domain: 1 },
  { key: "doi", label: "DOI", type: "string", domain: 1 },
  { key: "country", label: "Country", type: "string", domain: 1 },
  { key: "who_region", label: "WHO Region", type: "enum", domain: 1, options: ["AFR", "AMR", "SEAR", "EUR", "EMR", "WPR"] },
  { key: "income", label: "Income", type: "enum", domain: 1, options: ["HIC", "UMIC", "LMIC", "LIC", "Mixed"] },
  { key: "design", label: "Study Design", type: "string", domain: 1 },
  { key: "multicentre", label: "Multicentre", type: "boolean", domain: 1 },
  { key: "sample_size", label: "Sample Size", type: "number", domain: 1 },
  { key: "study_period_start", label: "Period Start", type: "number", domain: 1 },
  { key: "study_period_end", label: "Period End", type: "number", domain: 1 },
  { key: "funding_type", label: "Funding", type: "enum", domain: 1, options: ["public", "industry", "mixed", "none", "NR"] },
  // Domain 2
  { key: "data_types", label: "Data Types", type: "array", domain: 2 },
  { key: "specimen_type", label: "Specimen Type", type: "string", domain: 2 },
  { key: "infection_type", label: "Infection Type", type: "string", domain: 2 },
  // Domain 3
  { key: "pathogens", label: "Pathogens", type: "array", domain: 3 },
  { key: "pathogen_gram", label: "Gram", type: "enum", domain: 3, options: ["positive", "negative", "both", "mycobacteria", "fungi", "mixed"] },
  { key: "drug_classes", label: "Drug Classes", type: "array", domain: 3 },
  { key: "antibiotics", label: "Antibiotics", type: "array", domain: 3 },
  { key: "resistance_type", label: "Resistance Type", type: "string", domain: 3 },
  // Domain 4
  { key: "ai_task", label: "AI Task", type: "enum", domain: 4, options: ["resistance-prediction", "diagnosis", "treatment-outcome", "drug-discovery", "surveillance", "AMP-design", "dosing", "risk-stratification", "species-ID", "AST-automation", "ARG-annotation", "other"] },
  { key: "models", label: "ML Models", type: "array", domain: 4 },
  { key: "best_model", label: "Best Model", type: "string", domain: 4 },
  { key: "n_models", label: "N Models", type: "number", domain: 4 },
  // Domain 5
  { key: "validation", label: "Validation", type: "enum", domain: 5, options: ["internal-only", "external", "both", "none", "NR"] },
  { key: "prospective", label: "Prospective", type: "boolean", domain: 5 },
  { key: "auroc", label: "AUROC", type: "number", domain: 5 },
  { key: "accuracy", label: "Accuracy", type: "number", domain: 5 },
  { key: "sensitivity", label: "Sensitivity", type: "number", domain: 5 },
  { key: "specificity", label: "Specificity", type: "number", domain: 5 },
  { key: "f1", label: "F1", type: "number", domain: 5 },
  { key: "auprc", label: "AUPRC", type: "number", domain: 5 },
  // Domain 6
  { key: "interpretability_addressed", label: "Interpretability", type: "boolean", domain: 6 },
  { key: "xai_methods", label: "XAI Methods", type: "array", domain: 6 },
  { key: "code_available", label: "Code Available", type: "boolean", domain: 6 },
  { key: "data_available", label: "Data Available", type: "boolean", domain: 6 },
  { key: "reporting_guideline", label: "Guideline", type: "string", domain: 6 },
  // Domain 7
  { key: "equity_discussed", label: "Equity Discussed", type: "boolean", domain: 7 },
  // Domain 8
  { key: "maturity_level", label: "Maturity Level", type: "number", domain: 8 },
  { key: "maturity_label", label: "Maturity Label", type: "enum", domain: 8, options: ["proof-of-concept", "internal-validation", "external-validation", "prospective-evaluation", "CDS-integration", "routine-use"] },
];

export function getFieldsByDomain(domain: number): FieldConfig[] {
  return FIELD_CONFIGS.filter((f) => f.domain === domain);
}
