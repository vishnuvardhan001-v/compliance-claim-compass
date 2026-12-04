import { describe, it, expect } from "vitest";
import { resolveSource, getObligations, ARCHITECTURE } from "@/lib/demo-data";

describe("source pairing", () => {
  it("returns the exact clause for a known id", () => {
    expect(resolveSource("DEMO-NDPA-§9.1")?.text).toContain("30 days");
  });
  it("returns null (shown as Unverified) for missing or unknown ids", () => {
    expect(resolveSource(null)).toBeNull();
    expect(resolveSource("DEMO-NOPE")).toBeNull();
  });
  it("keeps erasure and breach-notification duties for Northvale", () => {
    const ids = getObligations("northvale").map((o) => o.clauseId);
    expect(ids).toContain("DEMO-NDPA-§9.1");
    expect(ids).toContain("DEMO-NDPA-§11.3");
  });
  it("every non-null architecture clause id resolves", () => {
    for (const s of ARCHITECTURE) if (s.clauseId) expect(resolveSource(s.clauseId)).not.toBeNull();
  });
});
