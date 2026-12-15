import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeWasteOrder {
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
    isTransboundary: {
      displayName: 'IsTransboundary';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderCode: {
      displayName: 'OrderCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityTonnes: {
      displayName: 'QuantityTonnes';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    requestedDeliveryDate: {
      displayName: 'RequestedDeliveryDate';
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
   * Create a new waste order record from an incoming counterparty request.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTransboundary?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly orderCode: ActionParam.PrimitiveType<'string'>;

    readonly quantityTonnes: ActionParam.PrimitiveType<'double'>;

    readonly requestedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new waste order record from an incoming counterparty request.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeWasteOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeWasteOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new waste order record from an incoming counterparty request.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isTransboundary]
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"string">} orderCode
 * @param {ActionParam.PrimitiveType<"double">} quantityTonnes
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeWasteOrder extends ActionDefinition<intakeWasteOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeWasteOrder';
    description: 'Create a new waste order record from an incoming counterparty request.';
    displayName: 'Intake Waste Order';
    modifiedEntities: {
      WasteOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeWasteOrder.ParamsDefinition;
    rid: 'ri.action.intake-waste-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-waste-order';

    signatures: intakeWasteOrder.Signatures;
  };
  apiName: 'intakeWasteOrder';
  type: 'action';
  unsanitizedApiName: 'intake-waste-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeWasteOrder: intakeWasteOrder = {
  apiName: 'intakeWasteOrder',
  type: 'action',
  unsanitizedApiName: 'intake-waste-order',
  osdkMetadata: $osdkMetadata,
};
