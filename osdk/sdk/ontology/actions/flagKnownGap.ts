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
    adoptionDate: {
      displayName: 'AdoptionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCurrentlyInForce: {
      displayName: 'IsCurrentlyInForce';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Mark a legal instrument as having a known coverage gap (e.g. missing full text) per the source catalog.
   */
  export interface Params {
    readonly adoptionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly celexNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eli: ActionParam.PrimitiveType<'string'>;

    readonly englishTitle: ActionParam.PrimitiveType<'string'>;

    readonly entryIntoForceDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instrumentType: ActionParam.PrimitiveType<'string'>;

    readonly isCurrentlyInForce?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a legal instrument as having a known coverage gap (e.g. missing full text) per the source catalog.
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
 * Mark a legal instrument as having a known coverage gap (e.g. missing full text) per the source catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [adoptionDate]
 * @param {ActionParam.PrimitiveType<"string">} celexNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eli
 * @param {ActionParam.PrimitiveType<"string">} englishTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [entryIntoForceDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instrumentType
 * @param {ActionParam.PrimitiveType<"boolean">} [isCurrentlyInForce]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagKnownGap extends ActionDefinition<flagKnownGap.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagKnownGap';
    description: 'Mark a legal instrument as having a known coverage gap (e.g. missing full text) per the source catalog.';
    displayName: 'Flag Known Gap';
    modifiedEntities: {
      LegalInstrument: {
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
