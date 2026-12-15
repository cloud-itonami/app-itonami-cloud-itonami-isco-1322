import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logProductionData {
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    logId: {
      displayName: 'LogId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    logTimestamp: {
      displayName: 'LogTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    materialType: {
      displayName: 'MaterialType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceShiftId: {
      displayName: 'SourceShiftId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    unitOfMeasure: {
      displayName: 'UnitOfMeasure';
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
   * Appends a new production log entry for tracking purposes. Requires governor approval. Does not set or modify any extraction targets.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly logId: ActionParam.PrimitiveType<'string'>;

    readonly logTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly materialType: ActionParam.PrimitiveType<'string'>;

    readonly orderId?: ActionParam.PrimitiveType<'string'> | null;

    readonly quantity: ActionParam.PrimitiveType<'double'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceShiftId?: ActionParam.PrimitiveType<'string'> | null;

    readonly unitOfMeasure?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new production log entry for tracking purposes. Requires governor approval. Does not set or modify any extraction targets.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logProductionData.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logProductionData.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new production log entry for tracking purposes. Requires governor approval. Does not set or modify any extraction targets.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} logId
 * @param {ActionParam.PrimitiveType<"timestamp">} logTimestamp
 * @param {ActionParam.PrimitiveType<"string">} materialType
 * @param {ActionParam.PrimitiveType<"string">} [orderId]
 * @param {ActionParam.PrimitiveType<"double">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"string">} [sourceShiftId]
 * @param {ActionParam.PrimitiveType<"string">} [unitOfMeasure]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logProductionData extends ActionDefinition<logProductionData.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logProductionData';
    description: 'Appends a new production log entry for tracking purposes. Requires governor approval. Does not set or modify any extraction targets.';
    displayName: 'Log Production Data';
    modifiedEntities: {
      ProductionLog: {
        created: true;
        modified: false;
      };
    };
    parameters: logProductionData.ParamsDefinition;
    rid: 'ri.action.log-production-data';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-production-data';

    signatures: logProductionData.Signatures;
  };
  apiName: 'logProductionData';
  type: 'action';
  unsanitizedApiName: 'log-production-data';
  osdkMetadata: typeof $osdkMetadata;
}

export const logProductionData: logProductionData = {
  apiName: 'logProductionData',
  type: 'action',
  unsanitizedApiName: 'log-production-data',
  osdkMetadata: $osdkMetadata,
};
