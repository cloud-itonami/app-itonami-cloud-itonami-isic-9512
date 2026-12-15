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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9512 under ADR-2608130100 and ADR-0093.",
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

export const objRepairDevice = defineObject({
  apiName: "RepairDevice",
  displayName: "Repair Device",
  pluralDisplayName: "Repair Devices",
  description: "A communication-equipment unit received for repair under ISIC 9512.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deviceModel: str(),
    deviceSerial: str(),
    intakeTimestamp: ts(),
    faultCategory: str(),
    repairCostEstimate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-product-safety and data-protection regulatory evaluation for a repair job.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    safetyRating: str(),
    dataProtectionStatus: str(),
    assessmentTimestamp: ts(),
    requiresCertification: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyScreening = defineObject({
  apiName: "SafetyScreening",
  displayName: "Safety Screening",
  pluralDisplayName: "Safety Screenings",
  description: "Post-repair safety verification record for a repaired communication device.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningResult: str(),
    electricalSafetyScore: dbl(),
    rfEmissionScore: dbl(),
    screeningTimestamp: ts(),
    screenedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentRecord = defineObject({
  apiName: "ConsentRecord",
  displayName: "Consent Record",
  pluralDisplayName: "Consent Records",
  description: "Customer-data-consent screening and verification record tied to a repair engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consentStatus: str(),
    dataProcessingScope: str(),
    consentTimestamp: ts(),
    retentionPeriodDays: int(),
    isDataSovereigntyCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperation = defineObject({
  apiName: "RepairOperation",
  displayName: "Repair Operation",
  pluralDisplayName: "Repair Operations",
  description: "A discrete repair operation within the commrepair pipeline, tracking phase progression and completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    currentPhase: str(),
    startedAt: ts(),
    completedAt: ts(),
    technicianId: str(),
    operationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeviceReturn = defineObject({
  apiName: "DeviceReturn",
  displayName: "Device Return",
  pluralDisplayName: "Device Returns",
  description: "Record of a repaired communication device being returned to its owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    returnTimestamp: ts(),
    returnMethod: str(),
    finalCost: dbl(),
    returnCondition: str(),
    isReturnConfirmed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeviceHasRepairOperation = defineLink({
  apiName: "deviceHasRepairOperation",
  one: {
    object: objRepairDevice,
    metadata: {
      apiName: "repairOperations",
      displayName: "repairOperations",
      pluralDisplayName: "repairOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairOperation,
    metadata: {
      apiName: "device",
      displayName: "device",
      pluralDisplayName: "device",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperationHasRegulatoryAssessment = defineLink({
  apiName: "repairOperationHasRegulatoryAssessment",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "regulatoryAssessments",
      displayName: "regulatoryAssessments",
      pluralDisplayName: "regulatoryAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "repairOperation",
      displayName: "repairOperation",
      pluralDisplayName: "repairOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperationHasSafetyScreening = defineLink({
  apiName: "repairOperationHasSafetyScreening",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "safetyScreenings",
      displayName: "safetyScreenings",
      pluralDisplayName: "safetyScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyScreening,
    metadata: {
      apiName: "repairOperation",
      displayName: "repairOperation",
      pluralDisplayName: "repairOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperationHasConsentRecord = defineLink({
  apiName: "repairOperationHasConsentRecord",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "consentRecords",
      displayName: "consentRecords",
      pluralDisplayName: "consentRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConsentRecord,
    metadata: {
      apiName: "repairOperation",
      displayName: "repairOperation",
      pluralDisplayName: "repairOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperationHasDeviceReturn = defineLink({
  apiName: "repairOperationHasDeviceReturn",
  one: {
    object: objRepairOperation,
    metadata: {
      apiName: "deviceReturns",
      displayName: "deviceReturns",
      pluralDisplayName: "deviceReturns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeviceReturn,
    metadata: {
      apiName: "repairOperation",
      displayName: "repairOperation",
      pluralDisplayName: "repairOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterDeviceIntake = defineCreateObjectAction({
  objectType: objRepairDevice,
  apiName: "register-device-intake",
  displayName: "Register Device Intake",
  description: "Registers a new communication device for repair intake, capturing model, serial, fault category, and cost estimate.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    deviceModel: reqStr(),
    deviceSerial: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Records a jurisdiction-specific safety and data-protection regulatory evaluation for a repair job.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    safetyRating: reqStr(),
    dataProtectionStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformSafetyScreening = defineCreateObjectAction({
  objectType: objSafetyScreening,
  apiName: "perform-safety-screening",
  displayName: "Perform Safety Screening",
  description: "Executes post-repair electrical and RF emission safety screening on a repaired device.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningResult: reqStr(),
    electricalSafetyScore: reqDbl(),
    rfEmissionScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDataConsent = defineCreateObjectAction({
  objectType: objConsentRecord,
  apiName: "verify-data-consent",
  displayName: "Verify Data Consent",
  description: "Captures or updates customer-data-consent status and scope for a repair engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consentStatus: reqStr(),
    dataProcessingScope: reqStr(),
    consentTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRepairOperation = defineCreateObjectAction({
  objectType: objRepairOperation,
  apiName: "complete-repair-operation",
  displayName: "Complete Repair Operation",
  description: "Marks a repair operation as completed, transitioning the phase to return-ready.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    currentPhase: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmDeviceReturn = defineCreateObjectAction({
  objectType: objDeviceReturn,
  apiName: "confirm-device-return",
  displayName: "Confirm Device Return",
  description: "Records the return of a repaired device to its owner, finalizing cost and confirming receipt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    returnTimestamp: reqTs(),
    returnMethod: reqStr(),
    finalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
