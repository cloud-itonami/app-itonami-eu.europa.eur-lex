import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLegalInstrument = defineObject({
  apiName: "LegalInstrument",
  displayName: "Legal Instrument",
  pluralDisplayName: "Legal Instruments",
  description: "A single EU legal instrument (directive, regulation, decision, etc.) identified by CELEX number, with metadata from EUR-Lex SPARQL extraction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    celexNumber: str(),
    instrumentType: str(),
    eli: str(),
    englishTitle: str(),
    adoptionDate: ts(),
    entryIntoForceDate: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLegalRelation = defineObject({
  apiName: "LegalRelation",
  displayName: "Legal Relation",
  pluralDisplayName: "Legal Relations",
  description: "A directed edge between two legal instruments extracted from EUR-Lex RDF predicates (amends, based-on, implements, etc.).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    predicate: str(),
    predicateLabel: str(),
    sourceCelex: str(),
    targetCelex: str(),
    extractionBatchId: str(),
    extractionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDirectiveFullText = defineObject({
  apiName: "DirectiveFullText",
  displayName: "Directive Full Text",
  pluralDisplayName: "Directive Full Texts",
  description: "Full text content of an EU directive retrieved from Cellar, with language and media-type metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    celexNumber: str(),
    detectedLanguage: str(),
    mediaType: str(),
    sha256Digest: str(),
    cellarUri: str(),
    retrievedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSourceCatalogEntry = defineObject({
  apiName: "SourceCatalogEntry",
  displayName: "Source Catalog Entry",
  pluralDisplayName: "Source Catalog Entrys",
  description: "Custody record for a single source file tracked in raw/source-catalog.edn, binding file identity to SHA-256 digest.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    sha256Digest: str(),
    fileSizeBytes: int(),
    catalogedAt: ts(),
    isGap: bool(),
    gapDescription: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSparqlQueryBatch = defineObject({
  apiName: "SparqlQueryBatch",
  displayName: "SPARQL Query Batch",
  pluralDisplayName: "SPARQL Query Batchs",
  description: "A batch of SPARQL queries executed against the EUR-Lex endpoint, producing metadata or relation extractions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchLabel: str(),
    queryPurpose: str(),
    resultCount: int(),
    executedAt: ts(),
    endpointUrl: str(),
    isComplete: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndexEntry = defineObject({
  apiName: "IndexEntry",
  displayName: "Index Entry",
  pluralDisplayName: "Index Entrys",
  description: "A navigable index entry in index/laws.edn or index/relations.edn for consumer-facing lookup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    indexFile: str(),
    celexNumber: str(),
    displayTitle: str(),
    relationCount: int(),
    lastIndexedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAmendsOrBasedOn = defineLink({
  apiName: "amendsOrBasedOn",
  one: {
    object: objLegalInstrument,
    metadata: {
      apiName: "outgoingRelations",
      displayName: "outgoingRelations",
      pluralDisplayName: "outgoingRelations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalRelation,
    metadata: {
      apiName: "sourceInstrument",
      displayName: "sourceInstrument",
      pluralDisplayName: "sourceInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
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
      apiName: "parentInstrument",
      displayName: "parentInstrument",
      pluralDisplayName: "parentInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogedSourceFile = defineLink({
  apiName: "catalogedSourceFile",
  one: {
    object: objSourceCatalogEntry,
    metadata: {
      apiName: "catalogedTexts",
      displayName: "catalogedTexts",
      pluralDisplayName: "catalogedTexts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDirectiveFullText,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProducedByBatch = defineLink({
  apiName: "producedByBatch",
  one: {
    object: objLegalRelation,
    metadata: {
      apiName: "relations",
      displayName: "relations",
      pluralDisplayName: "relations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSparqlQueryBatch,
    metadata: {
      apiName: "producingBatch",
      displayName: "producingBatch",
      pluralDisplayName: "producingBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIndexedAs = defineLink({
  apiName: "indexedAs",
  one: {
    object: objLegalInstrument,
    metadata: {
      apiName: "indexEntries",
      displayName: "indexEntries",
      pluralDisplayName: "indexEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndexEntry,
    metadata: {
      apiName: "indexedInstrument",
      displayName: "indexedInstrument",
      pluralDisplayName: "indexedInstrument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "euLexLegalGraphToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "euLexLegalGraphGovernedRecords",
      displayName: "euLexLegalGraphGovernedRecords",
      pluralDisplayName: "euLexLegalGraphGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalInstrument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "euLexLegalGraphToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "euLexLegalGraphDomainItems",
      displayName: "euLexLegalGraphDomainItems",
      pluralDisplayName: "euLexLegalGraphDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLegalInstrument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionFlagKnownGap = defineCreateObjectAction({
  objectType: objSourceCatalogEntry,
  apiName: "flag-known-gap",
  displayName: "Flag Known Gap",
  description: "Mark a SourceCatalogEntry as a known coverage gap with a description, recording what is missing (e.g. regulation full text).",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    filePath: reqStr(),
    sha256Digest: reqStr(),
    fileSizeBytes: reqInt(),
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
  description: "Promote a retrieved DirectiveFullText record to verified status by confirming SHA-256 digest matches the SourceCatalogEntry custody record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    celexNumber: reqStr(),
    detectedLanguage: reqStr(),
    mediaType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRebuildRelationIndex = defineCreateObjectAction({
  objectType: objIndexEntry,
  apiName: "rebuild-relation-index",
  displayName: "Rebuild Relation Index",
  description: "Trigger a rebuild of the relations.edn index entries from the current LegalRelation edges, updating relationCount and lastIndexedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    indexFile: reqStr(),
    celexNumber: reqStr(),
    displayTitle: reqStr(),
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
  description: "Re-execute a SPARQL query batch against the EUR-Lex endpoint and update resultCount, executedAt, and isComplete status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchLabel: reqStr(),
    queryPurpose: reqStr(),
    resultCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyInstrumentCustody = defineCreateObjectAction({
  objectType: objLegalInstrument,
  apiName: "verify-instrument-custody",
  displayName: "Verify Instrument Custody",
  description: "Verify that all associated SourceCatalogEntry SHA-256 digests match expected values, confirming custody integrity for the instrument's source files.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    celexNumber: reqStr(),
    instrumentType: reqStr(),
    eli: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
