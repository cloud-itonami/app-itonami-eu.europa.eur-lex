import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshSparqlBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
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
    endpointUrl: {
      displayName: 'EndpointUrl';
      multiplicity: false;
      nullable: true;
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
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    predicateFamily: {
      displayName: 'PredicateFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    queryTimestamp: {
      displayName: 'QueryTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    resultCount: {
      displayName: 'ResultCount';
      multiplicity: false;
      nullable: false;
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
   * Re-execute the SPARQL query for a batch against the EUR-Lex endpoint and update result counts and timestamp.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filePath?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly predicateFamily: ActionParam.PrimitiveType<'string'>;

    readonly queryTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly resultCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-execute the SPARQL query for a batch against the EUR-Lex endpoint and update result counts and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshSparqlBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshSparqlBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-execute the SPARQL query for a batch against the EUR-Lex endpoint and update result counts and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [endpointUrl]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filePath]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} predicateFamily
 * @param {ActionParam.PrimitiveType<"timestamp">} queryTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} resultCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshSparqlBatch extends ActionDefinition<refreshSparqlBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshSparqlBatch';
    description: 'Re-execute the SPARQL query for a batch against the EUR-Lex endpoint and update result counts and timestamp.';
    displayName: 'Refresh SPARQL Batch';
    modifiedEntities: {
      SparqlQueryBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshSparqlBatch.ParamsDefinition;
    rid: 'ri.action.refresh-sparql-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-sparql-batch';

    signatures: refreshSparqlBatch.Signatures;
  };
  apiName: 'refreshSparqlBatch';
  type: 'action';
  unsanitizedApiName: 'refresh-sparql-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshSparqlBatch: refreshSparqlBatch = {
  apiName: 'refreshSparqlBatch',
  type: 'action',
  unsanitizedApiName: 'refresh-sparql-batch',
  osdkMetadata: $osdkMetadata,
};
