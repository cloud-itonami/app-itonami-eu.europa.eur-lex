import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagKnownGap {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    catalogedAt: {
      displayName: 'CatalogedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    filePath: {
      displayName: 'FilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    gapDescription: {
      displayName: 'GapDescription';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isGap: {
      displayName: 'IsGap';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sha256Digest: {
      displayName: 'Sha256Digest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a SourceCatalogEntry as a known coverage gap with a description, recording what is missing (e.g. regulation full text).
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly catalogedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath: ActionParam.PrimitiveType<'string'>;

    readonly fileSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly gapDescription?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isGap?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sha256Digest: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a SourceCatalogEntry as a known coverage gap with a description, recording what is missing (e.g. regulation full text).
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagKnownGap.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagKnownGap.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a SourceCatalogEntry as a known coverage gap with a description, recording what is missing (e.g. regulation full text).
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [catalogedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} filePath
 * @param {ActionParam.PrimitiveType<"integer">} fileSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} [gapDescription]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isGap]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} sha256Digest
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagKnownGap extends ActionDefinition<flagKnownGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagKnownGap';
    description: 'Mark a SourceCatalogEntry as a known coverage gap with a description, recording what is missing (e.g. regulation full text).';
    displayName: 'Flag Known Gap';
    modifiedEntities: {
      SourceCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagKnownGap.ParamsDefinition;
    rid: 'ri.action.flag-known-gap';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-known-gap';

    signatures: flagKnownGap.Signatures;
  };
  apiName: 'flagKnownGap';
  type: 'action';
  unsanitizedApiName: 'flag-known-gap';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagKnownGap: flagKnownGap = {
  apiName: 'flagKnownGap',
  type: 'action',
  unsanitizedApiName: 'flag-known-gap',
  osdkMetadata: $osdkMetadata,
};
