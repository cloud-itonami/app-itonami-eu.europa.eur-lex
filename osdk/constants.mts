export const REPO_FULL_NAME = "cloud-itonami/app-itonami-eu.europa.eur-lex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-eu-europa-eur-lex-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eulexlegalgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEuEuropaEurLex" as const;
export const ONTOLOGY_DISPLAY_NAME = "EU Legal Dependency Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving and querying the full dependency graph of EU legislation and the full text of currently-in-force Directives, sourced from EUR-Lex via SPARQL." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/eu-lex-legal-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalInstrument": "celexNumber",
  "LegalRelation": "relationId",
  "DirectiveFullText": "celexNumber",
  "SourceCatalogEntry": "filePath",
  "SparqlQueryBatch": "batchId",
  "IndexEntry": "entryKey"
} as const;
export const ACTION_BINDINGS = {
  "verify-instrument-custody": {
    "objectType": "LegalInstrument",
    "primaryKey": "celexNumber"
  },
  "refresh-sparql-batch": {
    "objectType": "SparqlQueryBatch",
    "primaryKey": "batchId"
  },
  "promote-directive-text": {
    "objectType": "DirectiveFullText",
    "primaryKey": "celexNumber"
  },
  "flag-known-gap": {
    "objectType": "LegalInstrument",
    "primaryKey": "celexNumber"
  },
  "rebuild-relation-index": {
    "objectType": "LegalRelation",
    "primaryKey": "relationId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
