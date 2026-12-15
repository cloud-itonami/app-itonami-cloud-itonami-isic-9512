import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDataConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consentStatus: {
      displayName: 'ConsentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentTimestamp: {
      displayName: 'ConsentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataProcessingScope: {
      displayName: 'DataProcessingScope';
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
    isDataSovereigntyCompliant: {
      displayName: 'IsDataSovereigntyCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    retentionPeriodDays: {
      displayName: 'RetentionPeriodDays';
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
   * Captures or updates customer-data-consent status and scope for a repair engagement.
   */
  export interface Params {
    readonly consentStatus: ActionParam.PrimitiveType<'string'>;

    readonly consentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataProcessingScope: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDataSovereigntyCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly retentionPeriodDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Captures or updates customer-data-consent status and scope for a repair engagement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDataConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDataConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Captures or updates customer-data-consent status and scope for a repair engagement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} consentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} dataProcessingScope
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDataSovereigntyCompliant]
 * @param {ActionParam.PrimitiveType<"integer">} [retentionPeriodDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyDataConsent extends ActionDefinition<verifyDataConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDataConsent';
    description: 'Captures or updates customer-data-consent status and scope for a repair engagement.';
    displayName: 'Verify Data Consent';
    modifiedEntities: {
      ConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDataConsent.ParamsDefinition;
    rid: 'ri.action.verify-data-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-data-consent';

    signatures: verifyDataConsent.Signatures;
  };
  apiName: 'verifyDataConsent';
  type: 'action';
  unsanitizedApiName: 'verify-data-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDataConsent: verifyDataConsent = {
  apiName: 'verifyDataConsent',
  type: 'action',
  unsanitizedApiName: 'verify-data-consent',
  osdkMetadata: $osdkMetadata,
};
