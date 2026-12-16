export const REPO_FULL_NAME = "cloud-itonami/app-itonami-eu.europa.eur-lex" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-eu-europa-eur-lex-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.eulexlegalgraph" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiEuEuropaEurLex" as const;
export const ONTOLOGY_DISPLAY_NAME = "EU Legal Dependency Graph" as const;
export const ONTOLOGY_SUMMARY = "Ontology for preserving EU legislation metadata, dependency edges, and full-text directives from EUR-Lex/Cellar with custody tracking and SPARQL batch provenance." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "euLexLegalGraphToRepositoryAnchor",
    "fromObject": "LegalInstrument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "euLexLegalGraphToCanonicalParent",
    "fromObject": "LegalInstrument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/eu-lex-legal-graph-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LegalInstrument": "entityId",
  "LegalRelation": "entityId",
  "DirectiveFullText": "entityId",
  "SourceCatalogEntry": "entityId",
  "SparqlQueryBatch": "entityId",
  "IndexEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "flag-known-gap": {
    "objectType": "SourceCatalogEntry",
    "primaryKey": "entityId"
  },
  "promote-directive-text": {
    "objectType": "DirectiveFullText",
    "primaryKey": "entityId"
  },
  "rebuild-relation-index": {
    "objectType": "IndexEntry",
    "primaryKey": "entityId"
  },
  "refresh-sparql-batch": {
    "objectType": "SparqlQueryBatch",
    "primaryKey": "entityId"
  },
  "verify-instrument-custody": {
    "objectType": "LegalInstrument",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
