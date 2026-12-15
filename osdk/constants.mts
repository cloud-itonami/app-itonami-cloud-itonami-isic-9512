export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9512" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-951-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.commrepairisic9512" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9512" as const;
export const ONTOLOGY_DISPLAY_NAME = "Communication Equipment Repair Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.5 9512 repair of communication equipment, covering device intake, regulatory assessment, safety screening, consent verification, and device return." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/commrepair-isic-9512-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairDevice": "entityId",
  "RegulatoryAssessment": "entityId",
  "SafetyScreening": "entityId",
  "ConsentRecord": "entityId",
  "RepairOperation": "entityId",
  "DeviceReturn": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-device-intake": {
    "objectType": "RepairDevice",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "perform-safety-screening": {
    "objectType": "SafetyScreening",
    "primaryKey": "entityId"
  },
  "verify-data-consent": {
    "objectType": "ConsentRecord",
    "primaryKey": "entityId"
  },
  "complete-repair-operation": {
    "objectType": "RepairOperation",
    "primaryKey": "entityId"
  },
  "confirm-device-return": {
    "objectType": "DeviceReturn",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
