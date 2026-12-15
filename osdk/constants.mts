export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4669" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-466-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.wastescrapwholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4669" as const;
export const ONTOLOGY_DISPLAY_NAME = "Waste & Scrap Wholesale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4669 waste/scrap wholesale operations covering order intake, counterparty diligence, sanctions screening, prior-informed-consent verification, dispatch, and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/waste-scrap-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WasteOrder": "entityId",
  "CounterpartyDossier": "entityId",
  "PriorInformedConsentRecord": "entityId",
  "WasteDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "RegulatoryVerification": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-waste-order": {
    "objectType": "WasteOrder",
    "primaryKey": "entityId"
  },
  "screen-counterparty-sanctions": {
    "objectType": "CounterpartyDossier",
    "primaryKey": "entityId"
  },
  "verify-prior-informed-consent": {
    "objectType": "PriorInformedConsentRecord",
    "primaryKey": "entityId"
  },
  "dispatch-waste-shipment": {
    "objectType": "WasteDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "log-regulatory-verification": {
    "objectType": "RegulatoryVerification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
