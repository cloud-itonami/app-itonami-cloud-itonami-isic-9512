import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmDeviceReturn {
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
    finalCost: {
      displayName: 'FinalCost';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isReturnConfirmed: {
      displayName: 'IsReturnConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    returnCondition: {
      displayName: 'ReturnCondition';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    returnMethod: {
      displayName: 'ReturnMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    returnTimestamp: {
      displayName: 'ReturnTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Records the return of a repaired device to its owner, finalizing cost and confirming receipt.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalCost: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReturnConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly returnCondition?: ActionParam.PrimitiveType<'string'> | null;

    readonly returnMethod: ActionParam.PrimitiveType<'string'>;

    readonly returnTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the return of a repaired device to its owner, finalizing cost and confirming receipt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmDeviceReturn.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmDeviceReturn.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the return of a repaired device to its owner, finalizing cost and confirming receipt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} finalCost
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReturnConfirmed]
 * @param {ActionParam.PrimitiveType<"string">} [returnCondition]
 * @param {ActionParam.PrimitiveType<"string">} returnMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} returnTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface confirmDeviceReturn extends ActionDefinition<confirmDeviceReturn.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmDeviceReturn';
    description: 'Records the return of a repaired device to its owner, finalizing cost and confirming receipt.';
    displayName: 'Confirm Device Return';
    modifiedEntities: {
      DeviceReturn: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmDeviceReturn.ParamsDefinition;
    rid: 'ri.action.confirm-device-return';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-device-return';

    signatures: confirmDeviceReturn.Signatures;
  };
  apiName: 'confirmDeviceReturn';
  type: 'action';
  unsanitizedApiName: 'confirm-device-return';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmDeviceReturn: confirmDeviceReturn = {
  apiName: 'confirmDeviceReturn',
  type: 'action',
  unsanitizedApiName: 'confirm-device-return',
  osdkMetadata: $osdkMetadata,
};
