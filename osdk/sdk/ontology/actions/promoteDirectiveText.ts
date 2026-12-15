import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteDirectiveText {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    detectedLanguage: {
      displayName: 'DetectedLanguage';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    mediaType: {
      displayName: 'MediaType';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    metaSha256: {
      displayName: 'MetaSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    textSha256: {
      displayName: 'TextSha256';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    textSizeBytes: {
      displayName: 'TextSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Promote a directive full text record from raw storage to the index layer, updating the index entry.
   */
  export interface Params {
    readonly celexNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedLanguage: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mediaType?: ActionParam.PrimitiveType<'string'> | null;

    readonly metaSha256: ActionParam.PrimitiveType<'string'>;

    readonly textSha256: ActionParam.PrimitiveType<'string'>;

    readonly textSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a directive full text record from raw storage to the index layer, updating the index entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteDirectiveText.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteDirectiveText.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a directive full text record from raw storage to the index layer, updating the index entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} celexNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} detectedLanguage
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [mediaType]
 * @param {ActionParam.PrimitiveType<"string">} metaSha256
 * @param {ActionParam.PrimitiveType<"string">} textSha256
 * @param {ActionParam.PrimitiveType<"integer">} [textSizeBytes]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteDirectiveText extends ActionDefinition<promoteDirectiveText.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteDirectiveText';
    description: 'Promote a directive full text record from raw storage to the index layer, updating the index entry.';
    displayName: 'Promote Directive Text';
    modifiedEntities: {
      DirectiveFullText: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteDirectiveText.ParamsDefinition;
    rid: 'ri.action.promote-directive-text';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-directive-text';

    signatures: promoteDirectiveText.Signatures;
  };
  apiName: 'promoteDirectiveText';
  type: 'action';
  unsanitizedApiName: 'promote-directive-text';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteDirectiveText: promoteDirectiveText = {
  apiName: 'promoteDirectiveText',
  type: 'action',
  unsanitizedApiName: 'promote-directive-text',
  osdkMetadata: $osdkMetadata,
};
