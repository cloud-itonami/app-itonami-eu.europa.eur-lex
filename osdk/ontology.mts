import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-eu.europa.eur-lex under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalInstrument = defineObject({
  apiName: "LegalInstrument",
  displayName: "EU Legal Instrument",
  pluralDisplayName: "EU Legal Instruments",
  description: "A single EU legal instrument (directive, regulation, decision, etc.) identified by CELEX number, with metadata about its type, dates, and ELI.",
  primaryKeyPropertyApiName: "celexNumber",
  titlePropertyApiName: "celexNumber",
  implementsInterfaces: interfaceMapping,
  properties: {
    celexNumber: str(),
    instrumentType: str(),
    eli: str(),
    englishTitle: str(),
    adoptionDate: ts(),
    entryIntoForceDate: ts(),
    isCurrentlyInForce: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalRelation = defineObject({
  apiName: "LegalRelation",
  displayName: "Legal Relation Edge",
  pluralDisplayName: "Legal Relation Edges",
  description: "A directed structural edge between two legal instruments, extracted from EUR-Lex RDF predicates (amends, repeals, based-on, etc.).",
  primaryKeyPropertyApiName: "relationId",
  titlePropertyApiName: "relationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    relationId: str(),
    predicate: str(),
    relationLabel: str(),
    sourceCelex: str(),
    targetCelex: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirectiveFullText = defineObject({
  apiName: "DirectiveFullText",
  displayName: "Directive Full Text",
  pluralDisplayName: "Directive Full Texts",
  description: "The complete text of a currently-in-force EU Directive, stored as XHTML from Cellar with language and media-type metadata.",
  primaryKeyPropertyApiName: "celexNumber",
  titlePropertyApiName: "celexNumber",
  implementsInterfaces: interfaceMapping,
  properties: {
    celexNumber: str(),
    textSha256: str(),
    metaSha256: str(),
    detectedLanguage: str(),
    mediaType: str(),
    textSizeBytes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "A custody record for a single file in the dataset, tracking its SHA-256 hash and storage tier (git-annex B2 vs git main).",
  primaryKeyPropertyApiName: "filePath",
  titlePropertyApiName: "filePath",
  implementsInterfaces: interfaceMapping,
  properties: {
    filePath: str(),
    sha256: str(),
    storageTier: str(),
    fileSizeBytes: int(),
    lastVerified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparqlQueryBatch = defineObject({
  apiName: "SparqlQueryBatch",
  displayName: "SPARQL Query Batch",
  pluralDisplayName: "SPARQL Query Batchs",
  description: "A batch of SPARQL query results from EUR-Lex, indexed by predicate type and batch number.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    predicateFamily: str(),
    resultCount: int(),
    queryTimestamp: ts(),
    endpointUrl: str(),
    filePath: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "A navigable index entry in laws.edn or relations.edn for consumer-facing lookup.",
  primaryKeyPropertyApiName: "entryKey",
  titlePropertyApiName: "entryKey",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryKey: str(),
    indexFile: str(),
    entryType: str(),
    displayLabel: str(),
    crossRefCelex: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasFullText = defineLink({
  apiName: "hasFullText",
  one: {
    object: objLegalInstrument,
    metadata: {
      apiName: "fullTextRecords",
      displayName: "fullTextRecords",
      pluralDisplayName: "fullTextRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirectiveFullText,
    metadata: {
      apiName: "instrument",
      displayName: "instrument",
      pluralDisplayName: "instrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "celexNumber",
});

export const linkCatalogsFile = defineLink({
  apiName: "catalogsFile",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "catalogedBatches",
      displayName: "catalogedBatches",
      pluralDisplayName: "catalogedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSparqlQueryBatch,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "filePath",
});

export const actionVerifyInstrumentCustody = defineCreateObjectAction({
  objectType: objLegalInstrument,
  apiName: "verify-instrument-custody",
  displayName: "Verify Instrument Custody",
  description: "Re-verify the SHA-256 hash and storage tier of a legal instrument's associated files against the source catalog.",
  status: "active",
  parameterConfiguration: {
    celexNumber: reqStr(),
    instrumentType: reqStr(),
    eli: reqStr(),
    englishTitle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshSparqlBatch = defineCreateObjectAction({
  objectType: objSparqlQueryBatch,
  apiName: "refresh-sparql-batch",
  displayName: "Refresh SPARQL Batch",
  description: "Re-execute the SPARQL query for a batch against the EUR-Lex endpoint and update result counts and timestamp.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    predicateFamily: reqStr(),
    resultCount: reqInt(),
    queryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteDirectiveText = defineCreateObjectAction({
  objectType: objDirectiveFullText,
  apiName: "promote-directive-text",
  displayName: "Promote Directive Text",
  description: "Promote a directive full text record from raw storage to the index layer, updating the index entry.",
  status: "active",
  parameterConfiguration: {
    celexNumber: reqStr(),
    textSha256: reqStr(),
    metaSha256: reqStr(),
    detectedLanguage: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagKnownGap = defineCreateObjectAction({
  objectType: objLegalInstrument,
  apiName: "flag-known-gap",
  displayName: "Flag Known Gap",
  description: "Mark a legal instrument as having a known coverage gap (e.g. missing full text) per the source catalog.",
  status: "active",
  parameterConfiguration: {
    celexNumber: reqStr(),
    instrumentType: reqStr(),
    eli: reqStr(),
    englishTitle: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildRelationIndex = defineCreateObjectAction({
  objectType: objLegalRelation,
  apiName: "rebuild-relation-index",
  displayName: "Rebuild Relation Index",
  description: "Rebuild the relations.edn index from all current LegalRelation records, updating cross-references.",
  status: "active",
  parameterConfiguration: {
    relationId: reqStr(),
    predicate: reqStr(),
    relationLabel: reqStr(),
    sourceCelex: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
