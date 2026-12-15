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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4669 under ADR-2608130100 and ADR-0093.",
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

export const objWasteOrder = defineObject({
  apiName: "WasteOrder",
  displayName: "Waste Order",
  pluralDisplayName: "Waste Orders",
  description: "An incoming order for a specific waste or scrap material stream placed by a counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    materialCategory: str(),
    quantityTonnes: dbl(),
    requestedDeliveryDate: ts(),
    isTransboundary: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyDossier = defineObject({
  apiName: "CounterpartyDossier",
  displayName: "Counterparty Dossier",
  pluralDisplayName: "Counterparty Dossiers",
  description: "Regulatory and credit profile for a trading counterparty including sanctions screening and contract-on-file status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dossierId: str(),
    legalEntityName: str(),
    jurisdictionCode: str(),
    sanctionsScreeningPassed: bool(),
    contractOnFile: bool(),
    creditRating: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriorInformedConsentRecord = defineObject({
  apiName: "PriorInformedConsentRecord",
  displayName: "Prior Informed Consent Record",
  pluralDisplayName: "Prior Informed Consent Records",
  description: "PIC verification record for transboundary hazardous-waste movement under the Basel Convention framework.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    picReference: str(),
    baselConventionCode: str(),
    consentStatus: str(),
    issuingAuthority: str(),
    validUntil: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWasteDispatch = defineObject({
  apiName: "WasteDispatch",
  displayName: "Waste Dispatch",
  pluralDisplayName: "Waste Dispatchs",
  description: "A dispatched shipment of waste or scrap material linked to an approved order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchId: str(),
    carrierName: str(),
    dispatchedQuantityTonnes: dbl(),
    dispatchedAt: ts(),
    isDelivered: bool(),
    trackingReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "Financial settlement record for a completed waste/scrap dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    settlementAmount: dbl(),
    currencyCode: str(),
    paymentStatus: str(),
    settledAt: ts(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryVerification = defineObject({
  apiName: "RegulatoryVerification",
  displayName: "Regulatory Verification",
  pluralDisplayName: "Regulatory Verifications",
  description: "A verification event capturing jurisdiction-specific regulatory checks for a counterparty or order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationId: str(),
    verificationType: str(),
    result: str(),
    verifiedAt: ts(),
    verifiedBy: str(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderHasCounterparty = defineLink({
  apiName: "orderHasCounterparty",
  one: {
    object: objWasteOrder,
    metadata: {
      apiName: "counterpartyDossiers",
      displayName: "counterpartyDossiers",
      pluralDisplayName: "counterpartyDossiers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyDossier,
    metadata: {
      apiName: "wasteOrders",
      displayName: "wasteOrders",
      pluralDisplayName: "wasteOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyRequiresPic = defineLink({
  apiName: "counterpartyRequiresPic",
  one: {
    object: objCounterpartyDossier,
    metadata: {
      apiName: "picRecords",
      displayName: "picRecords",
      pluralDisplayName: "picRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriorInformedConsentRecord,
    metadata: {
      apiName: "counterpartyDossiers",
      displayName: "counterpartyDossiers",
      pluralDisplayName: "counterpartyDossiers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchedAs = defineLink({
  apiName: "orderDispatchedAs",
  one: {
    object: objWasteOrder,
    metadata: {
      apiName: "wasteDispatches",
      displayName: "wasteDispatches",
      pluralDisplayName: "wasteDispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWasteDispatch,
    metadata: {
      apiName: "wasteOrder",
      displayName: "wasteOrder",
      pluralDisplayName: "wasteOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchSettledBy = defineLink({
  apiName: "dispatchSettledBy",
  one: {
    object: objWasteDispatch,
    metadata: {
      apiName: "invoiceSettlements",
      displayName: "invoiceSettlements",
      pluralDisplayName: "invoiceSettlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "wasteDispatch",
      displayName: "wasteDispatch",
      pluralDisplayName: "wasteDispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyVerifiedBy = defineLink({
  apiName: "counterpartyVerifiedBy",
  one: {
    object: objCounterpartyDossier,
    metadata: {
      apiName: "regulatoryVerifications",
      displayName: "regulatoryVerifications",
      pluralDisplayName: "regulatoryVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryVerification,
    metadata: {
      apiName: "counterpartyDossier",
      displayName: "counterpartyDossier",
      pluralDisplayName: "counterpartyDossier",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeWasteOrder = defineCreateObjectAction({
  objectType: objWasteOrder,
  apiName: "intake-waste-order",
  displayName: "Intake Waste Order",
  description: "Create a new waste order record from an incoming counterparty request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    materialCategory: reqStr(),
    quantityTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterpartySanctions = defineCreateObjectAction({
  objectType: objCounterpartyDossier,
  apiName: "screen-counterparty-sanctions",
  displayName: "Screen Counterparty Sanctions",
  description: "Trigger or update sanctions screening status for a counterparty dossier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dossierId: reqStr(),
    legalEntityName: reqStr(),
    jurisdictionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyPriorInformedConsent = defineCreateObjectAction({
  objectType: objPriorInformedConsentRecord,
  apiName: "verify-prior-informed-consent",
  displayName: "Verify Prior Informed Consent",
  description: "Validate and mark a PIC record as internally verified for transboundary movement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    picReference: reqStr(),
    baselConventionCode: reqStr(),
    consentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchWasteShipment = defineCreateObjectAction({
  objectType: objWasteDispatch,
  apiName: "dispatch-waste-shipment",
  displayName: "Dispatch Waste Shipment",
  description: "Initiate a waste/scrap dispatch linked to an approved order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchId: reqStr(),
    carrierName: reqStr(),
    dispatchedQuantityTonnes: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Record payment settlement against an invoice for a completed dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    settlementAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogRegulatoryVerification = defineCreateObjectAction({
  objectType: objRegulatoryVerification,
  apiName: "log-regulatory-verification",
  displayName: "Log Regulatory Verification",
  description: "Append a new regulatory verification event to a counterparty's audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationId: reqStr(),
    verificationType: reqStr(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
