import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  AMENDMENTS,
  ARCHITECTURE,
  CONFLICTS,
  JURISDICTIONS,
  UNVERIFIED,
  getObligations,
  resolveSource,
} from "@/lib/demo-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LexForge — Compliance-engineering dashboard (demo)" },
      { name: "description", content: "Map a product feature to fictional demo clauses: obligations, conflicts, architecture and amendments." },
      { property: "og:title", content: "LexForge — Compliance-engineering dashboard" },
      { property: "og:description", content: "Prototype dashboard using fictional demo clauses only." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SECTIONS = [
  { id: "obligations", label: "Obligations" },
  { id: "conflicts", label: "Conflict Matrix" },
  { id: "architecture", label: "Architecture Draft" },
  { id: "amendments", label: "Amendment Check" },
] as const;
type SectionId = (typeof SECTIONS)[number]["id"];

function Source({ clauseId }: { clauseId: string | null }) {
  const c = resolveSource(clauseId);
  if (!c)
    return (
      <p className="mt-2 rounded-md border border-dashed border-warn/50 bg-warn-soft px-3 py-2 text-xs font-medium text-warn">
        {UNVERIFIED}
      </p>
    );
  return (
    <blockquote className="mt-2 rounded-md border-l-2 border-teal bg-teal-soft/60 px-3 py-2 text-xs text-foreground/80">
      <span className="font-mono text-[11px] font-medium text-teal">{c.id}</span>
      <span className="ml-1 text-muted-foreground">· {c.law} · FICTIONAL DEMO CLAUSE</span>
      <p className="mt-1 italic">“{c.text}”</p>
    </blockquote>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`rounded-xl border bg-card p-4 shadow-card ${className}`}>{children}</div>;
}

function Index() {
  const [feature, setFeature] = useState("Cross-border payments ledger with customer profiles");
  const [jurisdiction, setJurisdiction] = useState("multi");
  const [ran, setRan] = useState<{ feature: string; jurisdiction: string } | null>(null);
  const [running, setRunning] = useState(false);
  const [active, setActive] = useState<SectionId>("obligations");

  const run = () => {
    setRunning(true);
    window.setTimeout(() => {
      setRan({ feature: feature.trim() || "Untitled feature", jurisdiction });
      setActive("obligations");
      setRunning(false);
    }, 450);
  };

  const jLabel = JURISDICTIONS.find((j) => j.id === ran?.jurisdiction)?.label ?? "";

  return (
    <div className="min-h-screen font-sans">
      <header className="bg-hero text-navy-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-6 sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal font-display text-lg font-bold text-navy">L</span>
              <span className="font-display text-xl font-semibold tracking-tight">LexForge</span>
            </div>
            <span className="rounded-full border border-navy-foreground/20 px-3 py-1 text-xs text-navy-foreground/80">Prototype · local demo data</span>
          </div>
          <div
            role="alert"
            className="mt-6 rounded-lg border border-teal/50 bg-navy-foreground/10 px-4 py-3 text-sm font-semibold backdrop-blur-sm"
          >
            ⚠ Compliance-engineering draft only. Not formal legal advice.
            <span className="mt-0.5 block text-xs font-normal text-navy-foreground/75">
              All laws and clauses shown are fictional. Nothing here guarantees or certifies compliance.
            </span>
          </div>
          <h1 className="mt-8 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl">
            Turn a product feature into an engineering-ready compliance draft.
          </h1>
        </div>
      </header>

      <main className="mx-auto -mt-16 max-w-6xl px-4 pb-16 sm:px-6">
        <Card className="p-5">
          <form
            className="grid gap-4 md:grid-cols-[minmax(0,1fr)_260px_auto] md:items-end"
            onSubmit={(e) => {
              e.preventDefault();
              run();
            }}
          >
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
              Product feature
              <input
                value={feature}
                onChange={(e) => setFeature(e.target.value)}
                className="h-11 rounded-lg border border-input bg-background px-3 font-normal outline-hidden transition focus:border-teal focus:ring-3 focus:ring-teal/20"
                placeholder="e.g. Customer analytics export"
              />
            </label>
            <label className="grid min-w-0 gap-1.5 text-sm font-medium">
              Jurisdiction
              <select
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                className="h-11 w-full min-w-0 rounded-lg border border-input bg-background px-3 font-normal outline-hidden focus:border-teal focus:ring-3 focus:ring-teal/20"
              >
                {JURISDICTIONS.map((j) => (
                  <option key={j.id} value={j.id}>{j.label}</option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              disabled={running}
              className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:-translate-y-px hover:bg-primary/90 disabled:opacity-60"
            >
              {running ? "Running…" : "Run demo"}
            </button>
          </form>
        </Card>

        {!ran ? (
          <p className="mt-10 text-center text-sm text-muted-foreground">
            Enter a feature, pick a fictional jurisdiction and press <strong>Run demo</strong>.
          </p>
        ) : (
          <div key={`${ran.feature}-${ran.jurisdiction}`} className="mt-8 grid animate-rise gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
            <nav aria-label="Result sections" className="flex gap-2 overflow-x-auto lg:sticky lg:top-6 lg:flex-col lg:self-start">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  aria-current={active === s.id}
                  className={`shrink-0 rounded-lg px-3 py-2 text-left text-sm font-medium transition ${
                    active === s.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </nav>

            <section key={active} className="min-w-0 animate-rise">
              <div className="mb-4">
                <h2 className="font-display text-2xl font-semibold">{SECTIONS.find((s) => s.id === active)?.label}</h2>
                <p className="text-sm text-muted-foreground">“{ran.feature}” · {jLabel}</p>
              </div>

              {active === "obligations" && (
                <div className="grid gap-3 md:grid-cols-2">
                  {getObligations(ran.jurisdiction).map((o) => (
                    <Card key={o.title}>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold">{o.title}</h3>
                        {o.mandatory && (
                          <span className="shrink-0 rounded-full bg-navy px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy-foreground">Mandatory</span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{o.detail}</p>
                      <Source clauseId={o.clauseId} />
                    </Card>
                  ))}
                </div>
              )}

              {active === "conflicts" && (
                <div className="grid gap-3">
                  {CONFLICTS.map((c) => (
                    <Card key={c.a + c.b}>
                      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2">
                        <h3 className="min-w-0 font-semibold">{c.a} <span className="text-muted-foreground">×</span> {c.b}</h3>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                            c.level === "conflict" ? "bg-destructive/10 text-destructive" : c.level === "tension" ? "bg-warn-soft text-warn" : "bg-teal-soft text-teal"
                          }`}
                        >
                          {c.level}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{c.note}</p>
                      <div className="grid gap-2 md:grid-cols-2">
                        <Source clauseId={c.clauseIds[0]} />
                        <Source clauseId={c.clauseIds[1]} />
                      </div>
                      {c.level === "conflict" && (
                        <p className="mt-3 text-sm"><span className="font-semibold text-teal">Technical workaround →</span> in-country audit gateway. See Architecture Draft.</p>
                      )}
                    </Card>
                  ))}
                </div>
              )}

              {active === "architecture" && (
                <ol className="grid gap-3">
                  {ARCHITECTURE.map((s, i) => (
                    <Card key={s.layer}>
                      <div className="flex gap-3">
                        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-teal-soft font-mono text-xs text-teal">{i + 1}</span>
                        <div className="min-w-0">
                          <h3 className="font-semibold">{s.layer}</h3>
                          <p className="mt-1 text-sm text-muted-foreground">{s.design}</p>
                          <Source clauseId={s.clauseId} />
                        </div>
                      </div>
                    </Card>
                  ))}
                  <p className="text-xs text-muted-foreground">Draft design for engineering discussion. Workarounds reduce, but do not remove, the need for qualified legal review.</p>
                </ol>
              )}

              {active === "amendments" && (
                <div className="grid gap-3">
                  {AMENDMENTS.map((a) => (
                    <Card key={a.clauseId}>
                      <h3 className="font-semibold">{a.change}</h3>
                      <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                        <div className="rounded-lg bg-secondary px-3 py-2"><span className="text-xs text-muted-foreground">Current</span><p className="font-medium">{a.before}</p></div>
                        <div className="rounded-lg bg-teal-soft px-3 py-2"><span className="text-xs text-muted-foreground">Proposed</span><p className="font-medium">{a.after}</p></div>
                      </div>
                      <p className="mt-3 text-sm text-muted-foreground">{a.impact}</p>
                      <Source clauseId={a.clauseId} />
                    </Card>
                  ))}
                  <Card>
                    <h3 className="font-semibold">Erasure deadline unchanged by pending amendments</h3>
                    <Source clauseId={null} />
                  </Card>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
