import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WasteOrder } from './WasteOrder.js';
import type { PriorInformedConsentRecord } from './PriorInformedConsentRecord.js';
import type { RegulatoryVerification } from './RegulatoryVerification.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CounterpartyDossier {
  export type PropertyKeys =
    | 'contractOnFile'
    | 'createdAt'
    | 'creditRating'
    | 'dossierId'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jurisdictionCode'
    | 'legalEntityName'
    | 'sanctionsScreeningPassed'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly picRecords: PriorInformedConsentRecord.ObjectSet;
    readonly regulatoryVerifications: RegulatoryVerification.ObjectSet;
    readonly wasteOrders: $SingleLinkAccessor<WasteOrder>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContractOnFile'
     */
    readonly contractOnFile: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreditRating'
     */
    readonly creditRating: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DossierId'
     */
    readonly dossierId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JurisdictionCode'
     */
    readonly jurisdictionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LegalEntityName'
     */
    readonly legalEntityName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SanctionsScreeningPassed'
     */
    readonly sanctionsScreeningPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CounterpartyDossier, CounterpartyDossier.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CounterpartyDossier.Props = keyof CounterpartyDossier.Props,
  > = $Osdk.Instance<CounterpartyDossier, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CounterpartyDossier.Props = keyof CounterpartyDossier.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CounterpartyDossier extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CounterpartyDossier';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CounterpartyDossier.ObjectSet;
    props: CounterpartyDossier.Props;
    linksType: CounterpartyDossier.Links;
    strictProps: CounterpartyDossier.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CounterpartyDossier';
    description: 'Regulatory and credit profile for a trading counterparty including sanctions screening and contract-on-file status.';
    displayName: 'Counterparty Dossier';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      picRecords: $ObjectMetadata.Link<PriorInformedConsentRecord, true>;
      regulatoryVerifications: $ObjectMetadata.Link<RegulatoryVerification, true>;
      wasteOrders: $ObjectMetadata.Link<WasteOrder, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContractOnFile'
       */
      contractOnFile: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreditRating'
       */
      creditRating: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DossierId'
       */
      dossierId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JurisdictionCode'
       */
      jurisdictionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LegalEntityName'
       */
      legalEntityName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SanctionsScreeningPassed'
       */
      sanctionsScreeningPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CounterpartyDossier';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CounterpartyDossier = {
  type: 'object',
  apiName: 'CounterpartyDossier',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CounterpartyDossier',
  },
} satisfies CounterpartyDossier & { internalDoNotUseMetadata: { rid: string } } as CounterpartyDossier;
