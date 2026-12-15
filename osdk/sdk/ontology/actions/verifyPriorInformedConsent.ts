import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyPriorInformedConsent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    baselConventionCode: {
      displayName: 'BaselConventionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    consentStatus: {
      displayName: 'ConsentStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    picReference: {
      displayName: 'PicReference';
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
    validUntil: {
      displayName: 'ValidUntil';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Validate and mark a PIC record as internally verified for transboundary movement.
   */
  export interface Params {
    readonly baselConventionCode: ActionParam.PrimitiveType<'string'>;

    readonly consentStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly picReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly validUntil?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Validate and mark a PIC record as internally verified for transboundary movement.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyPriorInformedConsent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyPriorInformedConsent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Validate and mark a PIC record as internally verified for transboundary movement.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} baselConventionCode
 * @param {ActionParam.PrimitiveType<"string">} consentStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"string">} picReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [validUntil]
 */
export interface verifyPriorInformedConsent extends ActionDefinition<verifyPriorInformedConsent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyPriorInformedConsent';
    description: 'Validate and mark a PIC record as internally verified for transboundary movement.';
    displayName: 'Verify Prior Informed Consent';
    modifiedEntities: {
      PriorInformedConsentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyPriorInformedConsent.ParamsDefinition;
    rid: 'ri.action.verify-prior-informed-consent';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-prior-informed-consent';

    signatures: verifyPriorInformedConsent.Signatures;
  };
  apiName: 'verifyPriorInformedConsent';
  type: 'action';
  unsanitizedApiName: 'verify-prior-informed-consent';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyPriorInformedConsent: verifyPriorInformedConsent = {
  apiName: 'verifyPriorInformedConsent',
  type: 'action',
  unsanitizedApiName: 'verify-prior-informed-consent',
  osdkMetadata: $osdkMetadata,
};
