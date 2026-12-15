import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1322 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objShiftSchedule = defineObject({
  apiName: "ShiftSchedule",
  displayName: "Shift Schedule",
  pluralDisplayName: "Shift Schedules",
  description: "A scheduled shift record for a mining crew, managed by the administrative coordination robot under governor approval.",
  primaryKeyPropertyApiName: "scheduleId",
  titlePropertyApiName: "scheduleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scheduleId: str(),
    shiftDate: ts(),
    shiftStart: ts(),
    shiftEnd: ts(),
    crewSize: int(),
    isApproved: bool(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionLog = defineObject({
  apiName: "ProductionLog",
  displayName: "Production Log Entry",
  pluralDisplayName: "Production Log Entrys",
  description: "A logged record of production data for tracking purposes only — not an operational directive or extraction target.",
  primaryKeyPropertyApiName: "logId",
  titlePropertyApiName: "logId",
  implementsInterfaces: interfaceMapping,
  properties: {
    logId: str(),
    logTimestamp: ts(),
    materialType: str(),
    quantity: dbl(),
    unitOfMeasure: str(),
    sourceShiftId: str(),
    isVerified: bool(),
    scheduleId: str(),
    orderId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceOrder = defineObject({
  apiName: "MaintenanceOrder",
  displayName: "Maintenance Order",
  pluralDisplayName: "Maintenance Orders",
  description: "A coordination record for equipment maintenance scheduling — administrative tracking only, not an operational maintenance directive.",
  primaryKeyPropertyApiName: "orderId",
  titlePropertyApiName: "orderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    orderId: str(),
    equipmentId: str(),
    scheduledDate: ts(),
    priority: str(),
    estimatedDurationHours: int(),
    isCompleted: bool(),
    technicianNotes: str(),
    scheduleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyConcern = defineObject({
  apiName: "SafetyConcern",
  displayName: "Safety Concern Flag",
  pluralDisplayName: "Safety Concern Flags",
  description: "A flagged safety concern that is always escalated to human review — the robot never resolves safety issues autonomously.",
  primaryKeyPropertyApiName: "concernId",
  titlePropertyApiName: "concernId",
  implementsInterfaces: interfaceMapping,
  properties: {
    concernId: str(),
    reportedAt: ts(),
    severity: str(),
    location: str(),
    description: str(),
    isEscalatedToHuman: bool(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorApproval = defineObject({
  apiName: "GovernorApproval",
  displayName: "Governor Approval Record",
  pluralDisplayName: "Governor Approval Records",
  description: "An audit record of governor decisions gating administrative actions — the governor approves or blocks each action before execution.",
  primaryKeyPropertyApiName: "approvalId",
  titlePropertyApiName: "approvalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    approvalId: str(),
    actionType: str(),
    decision: str(),
    decidedAt: ts(),
    rationale: str(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only record in the audit ledger capturing every administrative action taken by the coordination robot.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    recordedAt: ts(),
    actorId: str(),
    actionPerformed: str(),
    targetObjectType: str(),
    governorApprovalId: str(),
    isImmutable: bool(),
    approvalId: str(),
    concernId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkShiftHasProductionLog = defineLink({
  apiName: "shiftHasProductionLog",
  one: {
    object: objShiftSchedule,
    metadata: {
      apiName: "productionLogs",
      displayName: "productionLogs",
      pluralDisplayName: "productionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionLog,
    metadata: {
      apiName: "sourceShift",
      displayName: "sourceShift",
      pluralDisplayName: "sourceShift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkShiftHasMaintenanceOrder = defineLink({
  apiName: "shiftHasMaintenanceOrder",
  one: {
    object: objShiftSchedule,
    metadata: {
      apiName: "maintenanceOrders",
      displayName: "maintenanceOrders",
      pluralDisplayName: "maintenanceOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "sourceShift",
      displayName: "sourceShift",
      pluralDisplayName: "sourceShift",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scheduleId",
});

export const linkGovernorApprovalGatesAction = defineLink({
  apiName: "governorApprovalGatesAction",
  one: {
    object: objGovernorApproval,
    metadata: {
      apiName: "gatedLedgerEntries",
      displayName: "gatedLedgerEntries",
      pluralDisplayName: "gatedLedgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governingApproval",
      displayName: "governingApproval",
      pluralDisplayName: "governingApproval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "approvalId",
});

export const linkSafetyConcernEscalatedToLedger = defineLink({
  apiName: "safetyConcernEscalatedToLedger",
  one: {
    object: objSafetyConcern,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "sourceConcern",
      displayName: "sourceConcern",
      pluralDisplayName: "sourceConcern",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "concernId",
});

export const linkMaintenanceOrderLinkedToProductionLog = defineLink({
  apiName: "maintenanceOrderLinkedToProductionLog",
  one: {
    object: objMaintenanceOrder,
    metadata: {
      apiName: "relatedProductionLogs",
      displayName: "relatedProductionLogs",
      pluralDisplayName: "relatedProductionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionLog,
    metadata: {
      apiName: "maintenanceOrder",
      displayName: "maintenanceOrder",
      pluralDisplayName: "maintenanceOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "orderId",
});

export const actionCreateShiftSchedule = defineCreateObjectAction({
  objectType: objShiftSchedule,
  apiName: "create-shift-schedule",
  displayName: "Create Shift Schedule",
  description: "Creates a new shift schedule record. Requires governor approval before execution. Blocked if the schedule conflicts with existing shifts for the same crew.",
  status: "active",
  parameterConfiguration: {
    scheduleId: reqStr(),
    shiftDate: reqTs(),
    shiftStart: reqTs(),
    shiftEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogProductionData = defineCreateObjectAction({
  objectType: objProductionLog,
  apiName: "log-production-data",
  displayName: "Log Production Data",
  description: "Appends a new production log entry for tracking purposes. Requires governor approval. Does not set or modify any extraction targets.",
  status: "active",
  parameterConfiguration: {
    logId: reqStr(),
    logTimestamp: reqTs(),
    materialType: reqStr(),
    quantity: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenance = defineCreateObjectAction({
  objectType: objMaintenanceOrder,
  apiName: "schedule-maintenance",
  displayName: "Schedule Maintenance",
  description: "Creates a maintenance coordination order for equipment. Requires governor approval. Administrative scheduling only — not an operational maintenance directive.",
  status: "active",
  parameterConfiguration: {
    orderId: reqStr(),
    equipmentId: reqStr(),
    scheduledDate: reqTs(),
    priority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSafetyConcern = defineCreateObjectAction({
  objectType: objSafetyConcern,
  apiName: "flag-safety-concern",
  displayName: "Flag Safety Concern",
  description: "Creates a safety concern flag. Always escalates to human review. The robot never autonomously resolves safety concerns. Governor approval is required to create the record.",
  status: "active",
  parameterConfiguration: {
    concernId: reqStr(),
    reportedAt: reqTs(),
    severity: reqStr(),
    location: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorApproval,
  apiName: "approve-governor-decision",
  displayName: "Record Governor Decision",
  description: "Records a governor approval or block decision for a pending administrative action. Creates an immutable audit trail entry.",
  status: "active",
  parameterConfiguration: {
    approvalId: reqStr(),
    actionType: reqStr(),
    decision: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Appends an immutable entry to the audit ledger. Only the governor-gated actor pipeline can invoke this action. Entries are append-only and cannot be modified.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    recordedAt: reqTs(),
    actorId: reqStr(),
    actionPerformed: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
