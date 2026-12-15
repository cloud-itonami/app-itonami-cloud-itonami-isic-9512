import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDeviceIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deviceModel: {
      displayName: 'DeviceModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    deviceSerial: {
      displayName: 'DeviceSerial';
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
    faultCategory: {
      displayName: 'FaultCategory';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    repairCostEstimate: {
      displayName: 'RepairCostEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Registers a new communication device for repair intake, capturing model, serial, fault category, and cost estimate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deviceModel: ActionParam.PrimitiveType<'string'>;

    readonly deviceSerial: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly faultCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repairCostEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new communication device for repair intake, capturing model, serial, fault category, and cost estimate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDeviceIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDeviceIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new communication device for repair intake, capturing model, serial, fault category, and cost estimate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} deviceModel
 * @param {ActionParam.PrimitiveType<"string">} deviceSerial
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [faultCategory]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"double">} [repairCostEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDeviceIntake extends ActionDefinition<registerDeviceIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDeviceIntake';
    description: 'Registers a new communication device for repair intake, capturing model, serial, fault category, and cost estimate.';
    displayName: 'Register Device Intake';
    modifiedEntities: {
      RepairDevice: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDeviceIntake.ParamsDefinition;
    rid: 'ri.action.register-device-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-device-intake';

    signatures: registerDeviceIntake.Signatures;
  };
  apiName: 'registerDeviceIntake';
  type: 'action';
  unsanitizedApiName: 'register-device-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDeviceIntake: registerDeviceIntake = {
  apiName: 'registerDeviceIntake',
  type: 'action',
  unsanitizedApiName: 'register-device-intake',
  osdkMetadata: $osdkMetadata,
};
