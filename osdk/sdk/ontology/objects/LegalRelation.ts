import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LegalRelation {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'predicate'
    | 'relationId'
    | 'relationLabel'
    | 'sourceCelex'
    | 'targetCelex'
    | 'updatedAt'
    | 'validationDigest';

  export type Links = {};

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Predicate'
     */
    readonly predicate: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelationId'
     */
    readonly relationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RelationLabel'
     */
    readonly relationLabel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceCelex'
     */
    readonly sourceCelex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetCelex'
     */
    readonly targetCelex: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LegalRelation, LegalRelation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalRelation.Props = keyof LegalRelation.Props,
  > = $Osdk.Instance<LegalRelation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalRelation.Props = keyof LegalRelation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LegalRelation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LegalRelation';
  primaryKeyApiName: 'relationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LegalRelation.ObjectSet;
    props: LegalRelation.Props;
    linksType: LegalRelation.Links;
    strictProps: LegalRelation.StrictProps;
    requiredProps: 'relationId';
    apiName: 'LegalRelation';
    description: 'A directed structural edge between two legal instruments, extracted from EUR-Lex RDF predicates (amends, repeals, based-on, etc.).';
    displayName: 'Legal Relation Edge';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {};
    pluralDisplayName: '';
    primaryKeyApiName: 'relationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Predicate'
       */
      predicate: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationId'
       */
      relationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelationLabel'
       */
      relationLabel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceCelex'
       */
      sourceCelex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetCelex'
       */
      targetCelex: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LegalRelation';
    status: 'ACTIVE';
    titleProperty: 'relationId';
    type: 'object';
    visibility: undefined;
  };
}

export const LegalRelation = {
  type: 'object',
  apiName: 'LegalRelation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'relationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LegalRelation',
  },
} satisfies LegalRelation & { internalDoNotUseMetadata: { rid: string } } as LegalRelation;
