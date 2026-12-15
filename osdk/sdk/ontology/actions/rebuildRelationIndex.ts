import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace rebuildRelationIndex {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    predicate: {
      displayName: 'Predicate';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationId: {
      displayName: 'RelationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    relationLabel: {
      displayName: 'RelationLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceCelex: {
      displayName: 'SourceCelex';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetCelex: {
      displayName: 'TargetCelex';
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
   * Rebuild the relations.edn index from all current LegalRelation records, updating cross-references.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly predicate: ActionParam.PrimitiveType<'string'>;

    readonly relationId: ActionParam.PrimitiveType<'string'>;

    readonly relationLabel: ActionParam.PrimitiveType<'string'>;

    readonly sourceCelex: ActionParam.PrimitiveType<'string'>;

    readonly targetCelex?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Rebuild the relations.edn index from all current LegalRelation records, updating cross-references.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: rebuildRelationIndex.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<rebuildRelationIndex.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Rebuild the relations.edn index from all current LegalRelation records, updating cross-references.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} predicate
 * @param {ActionParam.PrimitiveType<"string">} relationId
 * @param {ActionParam.PrimitiveType<"string">} relationLabel
 * @param {ActionParam.PrimitiveType<"string">} sourceCelex
 * @param {ActionParam.PrimitiveType<"string">} [targetCelex]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface rebuildRelationIndex extends ActionDefinition<rebuildRelationIndex.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'rebuildRelationIndex';
    description: 'Rebuild the relations.edn index from all current LegalRelation records, updating cross-references.';
    displayName: 'Rebuild Relation Index';
    modifiedEntities: {
      LegalRelation: {
        created: true;
        modified: false;
      };
    };
    parameters: rebuildRelationIndex.ParamsDefinition;
    rid: 'ri.action.rebuild-relation-index';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'rebuild-relation-index';

    signatures: rebuildRelationIndex.Signatures;
  };
  apiName: 'rebuildRelationIndex';
  type: 'action';
  unsanitizedApiName: 'rebuild-relation-index';
  osdkMetadata: typeof $osdkMetadata;
}

export const rebuildRelationIndex: rebuildRelationIndex = {
  apiName: 'rebuildRelationIndex',
  type: 'action',
  unsanitizedApiName: 'rebuild-relation-index',
  osdkMetadata: $osdkMetadata,
};
