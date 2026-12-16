<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-eu.europa.eur-lex — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-eu-europa-eur-lex-v1`
- **Display Name**: EU Legal Dependency Graph
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `euLexLegalGraphToRepositoryAnchor` -> `gov.RepositoryAnchor`, `euLexLegalGraphToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LegalInstrument` (PK: `entityId`) — A single EU legal instrument (directive, regulation, decision, etc.) identified by CELEX number, with metadata from EUR-Lex SPARQL extraction.
- `LegalRelation` (PK: `entityId`) — A directed edge between two legal instruments extracted from EUR-Lex RDF predicates (amends, based-on, implements, etc.).
- `DirectiveFullText` (PK: `entityId`) — Full text content of an EU directive retrieved from Cellar, with language and media-type metadata.
- `SourceCatalogEntry` (PK: `entityId`) — Custody record for a single source file tracked in raw/source-catalog.edn, binding file identity to SHA-256 digest.
- `SparqlQueryBatch` (PK: `entityId`) — A batch of SPARQL queries executed against the EUR-Lex endpoint, producing metadata or relation extractions.
- `IndexEntry` (PK: `entityId`) — A navigable index entry in index/laws.edn or index/relations.edn for consumer-facing lookup.
