export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-132-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco1322miningmanageradmin" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1322" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO-08 1322 Mining Manager Administrative Support" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for a mining manager's administrative coordination — shift scheduling, production logging, maintenance tracking, and safety escalation — explicitly excluding extraction decisio" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco-1322-mining-manager-admin-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ShiftSchedule": "scheduleId",
  "ProductionLog": "logId",
  "MaintenanceOrder": "orderId",
  "SafetyConcern": "concernId",
  "GovernorApproval": "approvalId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "create-shift-schedule": {
    "objectType": "ShiftSchedule",
    "primaryKey": "scheduleId"
  },
  "log-production-data": {
    "objectType": "ProductionLog",
    "primaryKey": "logId"
  },
  "schedule-maintenance": {
    "objectType": "MaintenanceOrder",
    "primaryKey": "orderId"
  },
  "flag-safety-concern": {
    "objectType": "SafetyConcern",
    "primaryKey": "concernId"
  },
  "approve-governor-decision": {
    "objectType": "GovernorApproval",
    "primaryKey": "approvalId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
