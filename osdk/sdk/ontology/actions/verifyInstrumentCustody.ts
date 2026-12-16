import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyInstrumentCustody {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoptionDate: {
      displayName: 'AdoptionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    celexNumber: {
      displayName: 'CelexNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    eli: {
      displayName: 'Eli';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    englishTitle: {
      displayName: 'EnglishTitle';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entryIntoForceDate: {
      displayName: 'EntryIntoForceDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    instrumentType: {
      displayName: 'InstrumentType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Verify that all associated SourceCatalogEntry SHA-256 digests match expected values, confirming custody integrity for the instrument's source files.
   */
  export interface Params {
    readonly adoptionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly celexNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eli: ActionParam.PrimitiveType<'string'>;

    readonly englishTitle?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly entryIntoForceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verify that all associated SourceCatalogEntry SHA-256 digests match expected values, confirming custody integrity for the instrument's source files.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyInstrumentCustody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyInstrumentCustody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verify that all associated SourceCatalogEntry SHA-256 digests match expected values, confirming custody integrity for the instrument's source files.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [adoptionDate]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} celexNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eli
 * @param {ActionParam.PrimitiveType<"string">} [englishTitle]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryIntoForceDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentType
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyInstrumentCustody extends ActionDefinition<verifyInstrumentCustody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyInstrumentCustody';
    description: "Verify that all associated SourceCatalogEntry SHA-256 digests match expected values, confirming custody integrity for the instrument's source files.";
    displayName: 'Verify Instrument Custody';
    modifiedEntities: {
      LegalInstrument: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyInstrumentCustody.ParamsDefinition;
    rid: 'ri.action.verify-instrument-custody';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-instrument-custody';

    signatures: verifyInstrumentCustody.Signatures;
  };
  apiName: 'verifyInstrumentCustody';
  type: 'action';
  unsanitizedApiName: 'verify-instrument-custody';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyInstrumentCustody: verifyInstrumentCustody = {
  apiName: 'verifyInstrumentCustody',
  type: 'action',
  unsanitizedApiName: 'verify-instrument-custody',
  osdkMetadata: $osdkMetadata,
};
