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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-cri under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An incorporated business entity (cofog, isco, unspsc, or ISIC fork) that seeks to enter the Costa Rican public-procurement market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    cedulaJuridica: str(),
    registrationType: str(),
    incorporationDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "SICOP Procurement Registration",
  pluralDisplayName: "SICOP Procurement Registrations",
  description: "A registration record filed with SICOP (Sistema de Compras y Contrataciones Públicas) for public-procurement eligibility.",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    status: str(),
    submittedAt: ts(),
    reviewedAt: ts(),
    complianceScore: dbl(),
    isValid: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistration = defineObject({
  apiName: "TaxRegistration",
  displayName: "Tax & Business Registration",
  pluralDisplayName: "Tax & Business Registrations",
  description: "A registration record with Registro Nacional or Registro Mercantil for local business and tax obligations.",
  primaryKeyPropertyApiName: "taxRegId",
  titlePropertyApiName: "taxRegId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRegId: str(),
    registryBody: str(),
    taxIdNumber: str(),
    filingDate: ts(),
    annualRevenue: dbl(),
    isCompliant: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceCheck = defineObject({
  apiName: "ComplianceCheck",
  displayName: "Governor Compliance Check",
  pluralDisplayName: "Governor Compliance Checks",
  description: "A single evaluation performed by the Market-Entry Compliance Governor against a proposal or filing.",
  primaryKeyPropertyApiName: "checkId",
  titlePropertyApiName: "checkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkId: str(),
    checkNumber: int(),
    checkType: str(),
    result: str(),
    evaluatedAt: ts(),
    confidence: dbl(),
    registrationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingDraft = defineObject({
  apiName: "FilingDraft",
  displayName: "Filing Draft",
  pluralDisplayName: "Filing Drafts",
  description: "A draft filing prepared by the MarketEntry-LLM Compliance Advisor for submission to a government body.",
  primaryKeyPropertyApiName: "draftId",
  titlePropertyApiName: "draftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    draftId: str(),
    targetBody: str(),
    draftContent: str(),
    isSubmitted: bool(),
    revisionCount: int(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentRule = defineObject({
  apiName: "LocalContentRule",
  displayName: "Local-Content Rule",
  pluralDisplayName: "Local-Content Rules",
  description: "A regulatory rule governing local-content requirements for government contracts in Costa Rica.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleCode: str(),
    minimumLocalRatio: dbl(),
    applicableSectors: str(),
    effectiveDate: ts(),
    isEnforced: bool(),
    draftId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorHasRegistration = defineLink({
  apiName: "operatorHasRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorHasTaxRegistration = defineLink({
  apiName: "operatorHasTaxRegistration",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistration,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistrationEvaluatedByCheck = defineLink({
  apiName: "registrationEvaluatedByCheck",
  one: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "complianceChecks",
      displayName: "complianceChecks",
      pluralDisplayName: "complianceChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceCheck,
    metadata: {
      apiName: "procurementRegistration",
      displayName: "procurementRegistration",
      pluralDisplayName: "procurementRegistration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registrationId",
});

export const linkOperatorDraftsFiling = defineLink({
  apiName: "operatorDraftsFiling",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "filingDrafts",
      displayName: "filingDrafts",
      pluralDisplayName: "filingDrafts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingDraft,
    metadata: {
      apiName: "operatorEntity",
      displayName: "operatorEntity",
      pluralDisplayName: "operatorEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFilingSubjectToRule = defineLink({
  apiName: "filingSubjectToRule",
  one: {
    object: objFilingDraft,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "filingDraft",
      displayName: "filingDraft",
      pluralDisplayName: "filingDraft",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "draftId",
});

export const actionRegisterOperatorEntity = defineCreateObjectAction({
  objectType: objOperatorEntity,
  apiName: "register-operator-entity",
  displayName: "Register Operator Entity",
  description: "Create a new operator entity record with legal name, cédula jurídica, and registration type.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalName: reqStr(),
    cedulaJuridica: reqStr(),
    registrationType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSicopRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "submit-sicop-registration",
  displayName: "Submit SICOP Registration",
  description: "File a new procurement registration with SICOP and set status to pending.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    status: reqStr(),
    submittedAt: reqTs(),
    reviewedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateComplianceCheck = defineCreateObjectAction({
  objectType: objComplianceCheck,
  apiName: "evaluate-compliance-check",
  displayName: "Evaluate Compliance Check",
  description: "Run a single governor compliance check against a registration and record the result.",
  status: "active",
  parameterConfiguration: {
    checkId: reqStr(),
    checkNumber: reqInt(),
    checkType: reqStr(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftFilingForBody = defineCreateObjectAction({
  objectType: objFilingDraft,
  apiName: "draft-filing-for-body",
  displayName: "Draft Filing for Government Body",
  description: "Generate a new filing draft targeting a specific government body for the operator.",
  status: "active",
  parameterConfiguration: {
    draftId: reqStr(),
    targetBody: reqStr(),
    draftContent: reqStr(),
    isSubmitted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateLocalContentRule = defineCreateObjectAction({
  objectType: objLocalContentRule,
  apiName: "update-local-content-rule",
  displayName: "Update Local-Content Rule",
  description: "Update the minimum local-content ratio or enforcement status of a regulatory rule.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleCode: reqStr(),
    minimumLocalRatio: reqDbl(),
    applicableSectors: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
