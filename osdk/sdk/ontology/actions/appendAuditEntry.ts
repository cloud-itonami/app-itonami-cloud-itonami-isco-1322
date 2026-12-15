import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionPerformed: {
      displayName: 'ActionPerformed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    approvalId: {
      displayName: 'ApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    concernId: {
      displayName: 'ConcernId';
      multiplicity: false;
      nullable: true;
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
    entryId: {
      displayName: 'EntryId';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApprovalId: {
      displayName: 'GovernorApprovalId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    targetObjectType: {
      displayName: 'TargetObjectType';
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
   * Appends an immutable entry to the audit ledger. Only the governor-gated actor pipeline can invoke this action. Entries are append-only and cannot be modified.
   */
  export interface Params {
    readonly actionPerformed: ActionParam.PrimitiveType<'string'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly approvalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly concernId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly targetObjectType?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable entry to the audit ledger. Only the governor-gated actor pipeline can invoke this action. Entries are append-only and cannot be modified.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable entry to the audit ledger. Only the governor-gated actor pipeline can invoke this action. Entries are append-only and cannot be modified.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionPerformed
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"string">} [approvalId]
 * @param {ActionParam.PrimitiveType<"string">} [concernId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"string">} [targetObjectType]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendAuditEntry extends ActionDefinition<appendAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendAuditEntry';
    description: 'Appends an immutable entry to the audit ledger. Only the governor-gated actor pipeline can invoke this action. Entries are append-only and cannot be modified.';
    displayName: 'Append Audit Ledger Entry';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-audit-entry';

    signatures: appendAuditEntry.Signatures;
  };
  apiName: 'appendAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendAuditEntry: appendAuditEntry = {
  apiName: 'appendAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-audit-entry',
  osdkMetadata: $osdkMetadata,
};
