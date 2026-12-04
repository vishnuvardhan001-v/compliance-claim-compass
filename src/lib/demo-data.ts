// All laws, clauses and jurisdictions below are FICTIONAL demo content.

export type Clause = { id: string; law: string; text: string };

export const UNVERIFIED = "Unverified—source required.";

export const CLAUSES: Record<string, Clause> = {
  "DEMO-NDPA-§4.2": {
    id: "DEMO-NDPA-§4.2",
    law: "Northvale Data Protection Act (fictional)",
    text: "Personal data of Northvale residents shall be stored and processed on infrastructure located within Northvale.",
  },
  "DEMO-NDPA-§9.1": {
    id: "DEMO-NDPA-§9.1",
    law: "Northvale Data Protection Act (fictional)",
    text: "A data subject may request erasure of their personal data; the controller shall erase it without undue delay and no later than 30 days after the request.",
  },
  "DEMO-NDPA-§11.3": {
    id: "DEMO-NDPA-§11.3",
    law: "Northvale Data Protection Act (fictional)",
    text: "The controller shall notify the Northvale Data Authority of a personal data breach within 72 hours of becoming aware of it.",
  },
  "DEMO-AFSC-§7": {
    id: "DEMO-AFSC-§7",
    law: "Asteria Financial Supervision Code (fictional)",
    text: "Supervised entities shall make complete transaction records available to the Asteria Audit Office upon request, including through remote access from Asteria.",
  },
  "DEMO-AFSC-§12": {
    id: "DEMO-AFSC-§12",
    law: "Asteria Financial Supervision Code (fictional)",
    text: "Security incidents affecting customer funds or data shall be reported to the supervisor within 24 hours.",
  },
  "DEMO-MUDR-Art.5": {
    id: "DEMO-MUDR-Art.5",
    law: "Meridian Union Data Regulation (fictional)",
    text: "Access logs for systems processing personal data shall be retained for at least 12 months and protected against alteration.",
  },
  "DEMO-MUDR-Art.17": {
    id: "DEMO-MUDR-Art.17",
    law: "Meridian Union Data Regulation (fictional)",
    text: "Data subjects have the right to obtain erasure of personal data within one month of a valid request.",
  },
  "DEMO-MUDR-Art.33": {
    id: "DEMO-MUDR-Art.33",
    law: "Meridian Union Data Regulation (fictional)",
    text: "A personal data breach shall be notified to the supervisory authority within 72 hours after becoming aware of it.",
  },
  "DEMO-NDPA-§14.2-AMD": {
    id: "DEMO-NDPA-§14.2-AMD",
    law: "Northvale Data Protection (Amendment) Bill 2026 (fictional)",
    text: "§11.3 is amended to require breach notification within 48 hours, and to additionally notify affected data subjects within 7 days.",
  },
};

/** Returns the exact clause backing a claim, or null when it has no demo source. */
export function resolveSource(clauseId: string | null | undefined): Clause | null {
  if (!clauseId) return null;
  return CLAUSES[clauseId] ?? null;
}

export type Jurisdiction = { id: string; label: string };
export const JURISDICTIONS: Jurisdiction[] = [
  { id: "northvale", label: "Northvale (fictional)" },
  { id: "asteria", label: "Asteria (fictional)" },
  { id: "meridian", label: "Meridian Union (fictional)" },
  { id: "multi", label: "Northvale + Asteria (fictional, cross-border)" },
];

export type Obligation = { title: string; detail: string; clauseId: string | null; mandatory: boolean };

const OBLIGATIONS: Record<string, Obligation[]> = {
  northvale: [
    { title: "Store resident data in-country", detail: "Primary storage and processing must run in Northvale regions.", clauseId: "DEMO-NDPA-§4.2", mandatory: true },
    { title: "Erasure within 30 days", detail: "Delete across primary stores, replicas and backups on request.", clauseId: "DEMO-NDPA-§9.1", mandatory: true },
    { title: "Breach notice within 72 hours", detail: "Notify the authority from the moment of awareness.", clauseId: "DEMO-NDPA-§11.3", mandatory: true },
    { title: "Encrypt data at rest with AES-256", detail: "Commonly assumed requirement with no demo clause behind it.", clauseId: null, mandatory: false },
  ],
  asteria: [
    { title: "Remote audit access to transaction records", detail: "Records must be producible to the Audit Office, including remotely.", clauseId: "DEMO-AFSC-§7", mandatory: true },
    { title: "Incident report within 24 hours", detail: "Applies to incidents affecting customer funds or data.", clauseId: "DEMO-AFSC-§12", mandatory: true },
    { title: "Records kept for 7 years", detail: "Retention period not found in any demo clause.", clauseId: null, mandatory: false },
  ],
  meridian: [
    { title: "Tamper-evident access logs (12 months)", detail: "Retain and protect logs against alteration.", clauseId: "DEMO-MUDR-Art.5", mandatory: true },
    { title: "Erasure within one month", detail: "Honour valid erasure requests end-to-end.", clauseId: "DEMO-MUDR-Art.17", mandatory: true },
    { title: "Breach notice within 72 hours", detail: "Notify the supervisory authority.", clauseId: "DEMO-MUDR-Art.33", mandatory: true },
    { title: "Appoint a local representative", detail: "No demo clause supports this.", clauseId: null, mandatory: false },
  ],
};

export function getObligations(j: string): Obligation[] {
  if (j === "multi") return [...(OBLIGATIONS["northvale"] ?? []), ...(OBLIGATIONS["asteria"] ?? [])];
  return OBLIGATIONS[j] ?? [];
}

export type ConflictCell = { a: string; b: string; level: "conflict" | "tension" | "aligned"; note: string; clauseIds: [string, string] };

export const CONFLICTS: ConflictCell[] = [
  { a: "Data localization", b: "Cross-border audit", level: "conflict", note: "In-country storage vs. remote audit access from Asteria.", clauseIds: ["DEMO-NDPA-§4.2", "DEMO-AFSC-§7"] },
  { a: "Erasure (30 days)", b: "Audit record completeness", level: "tension", note: "Erasing personal data may remove fields auditors expect.", clauseIds: ["DEMO-NDPA-§9.1", "DEMO-AFSC-§7"] },
  { a: "Breach notice (72h)", b: "Incident report (24h)", level: "tension", note: "Two clocks; the 24h deadline arrives first. Both still apply.", clauseIds: ["DEMO-NDPA-§11.3", "DEMO-AFSC-§12"] },
  { a: "Breach notice (72h)", b: "Access logs (12 months)", level: "aligned", note: "Tamper-evident logs support breach investigation.", clauseIds: ["DEMO-MUDR-Art.33", "DEMO-MUDR-Art.5"] },
];

export type ArchStep = { layer: string; design: string; clauseId: string | null };

export const ARCHITECTURE: ArchStep[] = [
  { layer: "Storage", design: "Personal data stays in a Northvale-region primary database; no replicas outside Northvale.", clauseId: "DEMO-NDPA-§4.2" },
  { layer: "Audit gateway (workaround)", design: "Asteria auditors get read-only, session-recorded access via a Northvale-hosted audit portal. Queries run in-country; only rendered views leave, with direct identifiers pseudonymised unless the auditor triggers a logged re-identification step.", clauseId: "DEMO-AFSC-§7" },
  { layer: "Erasure pipeline", design: "Erasure job fans out to DB, search index, caches and backup tombstones; SLA alarm at day 21, hard deadline day 30. Audit ledger keeps a hashed placeholder, not the personal data.", clauseId: "DEMO-NDPA-§9.1" },
  { layer: "Incident response", design: "Single detection timestamp starts parallel clocks: 24h supervisor report and 72h authority notice. Neither clock is merged or extended.", clauseId: "DEMO-AFSC-§12" },
  { layer: "Key management", design: "Hold encryption keys in an in-country HSM managed by an independent key custodian.", clauseId: null },
];

export type Amendment = { clauseId: string; change: string; impact: string; before: string; after: string };

export const AMENDMENTS: Amendment[] = [
  {
    clauseId: "DEMO-NDPA-§14.2-AMD",
    change: "Breach-notification deadline shortened and data-subject notice added",
    impact: "Incident runbook needs a 48h authority clock and a 7-day subject notice step. Status: proposed bill, not in force.",
    before: "72h authority notice",
    after: "48h authority + 7-day subject notice",
  },
];
