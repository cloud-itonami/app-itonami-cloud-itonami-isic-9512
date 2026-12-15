import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performSafetyScreening {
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
    electricalSafetyScore: {
      displayName: 'ElectricalSafetyScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    rfEmissionScore: {
      displayName: 'RfEmissionScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screenedBy: {
      displayName: 'ScreenedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningResult: {
      displayName: 'ScreeningResult';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: true;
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
   * Executes post-repair electrical and RF emission safety screening on a repaired device.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electricalSafetyScore: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rfEmissionScore: ActionParam.PrimitiveType<'double'>;

    readonly screenedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningResult: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes post-repair electrical and RF emission safety screening on a repaired device.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performSafetyScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performSafetyScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes post-repair electrical and RF emission safety screening on a repaired device.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} electricalSafetyScore
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} rfEmissionScore
 * @param {ActionParam.PrimitiveType<"string">} [screenedBy]
 * @param {ActionParam.PrimitiveType<"string">} screeningResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performSafetyScreening extends ActionDefinition<performSafetyScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performSafetyScreening';
    description: 'Executes post-repair electrical and RF emission safety screening on a repaired device.';
    displayName: 'Perform Safety Screening';
    modifiedEntities: {
      SafetyScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performSafetyScreening.ParamsDefinition;
    rid: 'ri.action.perform-safety-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-safety-screening';

    signatures: performSafetyScreening.Signatures;
  };
  apiName: 'performSafetyScreening';
  type: 'action';
  unsanitizedApiName: 'perform-safety-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performSafetyScreening: performSafetyScreening = {
  apiName: 'performSafetyScreening',
  type: 'action',
  unsanitizedApiName: 'perform-safety-screening',
  osdkMetadata: $osdkMetadata,
};
