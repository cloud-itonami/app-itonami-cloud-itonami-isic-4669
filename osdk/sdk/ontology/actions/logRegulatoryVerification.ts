import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logRegulatoryVerification {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    result: {
      displayName: 'Result';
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
    verificationId: {
      displayName: 'VerificationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationType: {
      displayName: 'VerificationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    verifiedBy: {
      displayName: 'VerifiedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Append a new regulatory verification event to a counterparty's audit trail.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly result: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationId: ActionParam.PrimitiveType<'string'>;

    readonly verificationType: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly verifiedBy?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new regulatory verification event to a counterparty's audit trail.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logRegulatoryVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logRegulatoryVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new regulatory verification event to a counterparty's audit trail.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} result
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationId
 * @param {ActionParam.PrimitiveType<"string">} verificationType
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} [verifiedBy]
 */
export interface logRegulatoryVerification extends ActionDefinition<logRegulatoryVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logRegulatoryVerification';
    description: "Append a new regulatory verification event to a counterparty's audit trail.";
    displayName: 'Log Regulatory Verification';
    modifiedEntities: {
      RegulatoryVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: logRegulatoryVerification.ParamsDefinition;
    rid: 'ri.action.log-regulatory-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-regulatory-verification';

    signatures: logRegulatoryVerification.Signatures;
  };
  apiName: 'logRegulatoryVerification';
  type: 'action';
  unsanitizedApiName: 'log-regulatory-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const logRegulatoryVerification: logRegulatoryVerification = {
  apiName: 'logRegulatoryVerification',
  type: 'action',
  unsanitizedApiName: 'log-regulatory-verification',
  osdkMetadata: $osdkMetadata,
};
