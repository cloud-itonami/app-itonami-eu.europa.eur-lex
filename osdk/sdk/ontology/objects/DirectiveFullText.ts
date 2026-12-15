import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { LegalInstrument } from './LegalInstrument.js';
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

export namespace DirectiveFullText {
  export type PropertyKeys =
    | 'celexNumber'
    | 'createdAt'
    | 'detectedLanguage'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'mediaType'
    | 'metaSha256'
    | 'textSha256'
    | 'textSizeBytes'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly instrument: $SingleLinkAccessor<LegalInstrument>;
  }

  export interface Props {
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
     *   display name: 'DetectedLanguage'
     */
    readonly detectedLanguage: $PropType['string'] | undefined;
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
     *   display name: 'MediaType'
     */
    readonly mediaType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetaSha256'
     */
    readonly metaSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TextSha256'
     */
    readonly textSha256: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TextSizeBytes'
     */
    readonly textSizeBytes: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DirectiveFullText, DirectiveFullText.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DirectiveFullText.Props = keyof DirectiveFullText.Props,
  > = $Osdk.Instance<DirectiveFullText, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DirectiveFullText.Props = keyof DirectiveFullText.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DirectiveFullText extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DirectiveFullText';
  primaryKeyApiName: 'celexNumber';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DirectiveFullText.ObjectSet;
    props: DirectiveFullText.Props;
    linksType: DirectiveFullText.Links;
    strictProps: DirectiveFullText.StrictProps;
    requiredProps: 'celexNumber';
    apiName: 'DirectiveFullText';
    description: 'The complete text of a currently-in-force EU Directive, stored as XHTML from Cellar with language and media-type metadata.';
    displayName: 'Directive Full Text';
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
      instrument: $ObjectMetadata.Link<LegalInstrument, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'celexNumber';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'DetectedLanguage'
       */
      detectedLanguage: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MediaType'
       */
      mediaType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetaSha256'
       */
      metaSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TextSha256'
       */
      textSha256: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TextSizeBytes'
       */
      textSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.DirectiveFullText';
    status: 'ACTIVE';
    titleProperty: 'celexNumber';
    type: 'object';
    visibility: undefined;
  };
}

export const DirectiveFullText = {
  type: 'object',
  apiName: 'DirectiveFullText',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'celexNumber',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DirectiveFullText',
  },
} satisfies DirectiveFullText & { internalDoNotUseMetadata: { rid: string } } as DirectiveFullText;
