import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DirectiveFullText } from './DirectiveFullText.js';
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

export namespace LegalInstrument {
  export type PropertyKeys =
    | 'adoptionDate'
    | 'celexNumber'
    | 'createdAt'
    | 'egressPermitted'
    | 'eli'
    | 'englishTitle'
    | 'entryIntoForceDate'
    | 'executionMode'
    | 'governanceStatus'
    | 'instrumentType'
    | 'isCurrentlyInForce'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fullTextRecords: DirectiveFullText.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AdoptionDate'
     */
    readonly adoptionDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CelexNumber'
     */
    readonly celexNumber: $PropType['string'];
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
     *   display name: 'Eli'
     */
    readonly eli: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnglishTitle'
     */
    readonly englishTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntryIntoForceDate'
     */
    readonly entryIntoForceDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'InstrumentType'
     */
    readonly instrumentType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrentlyInForce'
     */
    readonly isCurrentlyInForce: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LegalInstrument, LegalInstrument.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalInstrument.Props = keyof LegalInstrument.Props,
  > = $Osdk.Instance<LegalInstrument, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LegalInstrument.Props = keyof LegalInstrument.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LegalInstrument extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LegalInstrument';
  primaryKeyApiName: 'celexNumber';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LegalInstrument.ObjectSet;
    props: LegalInstrument.Props;
    linksType: LegalInstrument.Links;
    strictProps: LegalInstrument.StrictProps;
    requiredProps: 'celexNumber';
    apiName: 'LegalInstrument';
    description: 'A single EU legal instrument (directive, regulation, decision, etc.) identified by CELEX number, with metadata about its type, dates, and ELI.';
    displayName: 'EU Legal Instrument';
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
    links: {
      fullTextRecords: $ObjectMetadata.Link<DirectiveFullText, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'celexNumber';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AdoptionDate'
       */
      adoptionDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CelexNumber'
       */
      celexNumber: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'Eli'
       */
      eli: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnglishTitle'
       */
      englishTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntryIntoForceDate'
       */
      entryIntoForceDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'InstrumentType'
       */
      instrumentType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrentlyInForce'
       */
      isCurrentlyInForce: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.LegalInstrument';
    status: 'ACTIVE';
    titleProperty: 'celexNumber';
    type: 'object';
    visibility: undefined;
  };
}

export const LegalInstrument = {
  type: 'object',
  apiName: 'LegalInstrument',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'celexNumber',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LegalInstrument',
  },
} satisfies LegalInstrument & { internalDoNotUseMetadata: { rid: string } } as LegalInstrument;
