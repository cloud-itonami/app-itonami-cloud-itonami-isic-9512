import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRegulatoryAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataProtectionStatus: {
      displayName: 'DataProtectionStatus';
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
    entityId: {
      displayName: 'EntityId';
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requiresCertification: {
      displayName: 'RequiresCertification';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    safetyRating: {
      displayName: 'SafetyRating';
      multiplicity: false;
      nullable: false;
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
   * Records a jurisdiction-specific safety and data-protection regulatory evaluation for a repair job.
   */
  export interface Params {
    readonly assessmentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataProtectionStatus: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly requiresCertification?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly safetyRating: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a jurisdiction-specific safety and data-protection regulatory evaluation for a repair job.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRegulatoryAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRegulatoryAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a jurisdiction-specific safety and data-protection regulatory evaluation for a repair job.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [assessmentTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dataProtectionStatus
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresCertification]
 * @param {ActionParam.PrimitiveType<"string">} safetyRating
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRegulatoryAssessment extends ActionDefinition<submitRegulatoryAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRegulatoryAssessment';
    description: 'Records a jurisdiction-specific safety and data-protection regulatory evaluation for a repair job.';
    displayName: 'Submit Regulatory Assessment';
    modifiedEntities: {
      RegulatoryAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRegulatoryAssessment.ParamsDefinition;
    rid: 'ri.action.submit-regulatory-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-regulatory-assessment';

    signatures: submitRegulatoryAssessment.Signatures;
  };
  apiName: 'submitRegulatoryAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-regulatory-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRegulatoryAssessment: submitRegulatoryAssessment = {
  apiName: 'submitRegulatoryAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-regulatory-assessment',
  osdkMetadata: $osdkMetadata,
};
