"use client";

export default function UpgradePromptModal({
  onClose,
  onUpgrade,
  currentPlan,
}: {
  onClose: () => void;
  onUpgrade: () => void;
  currentPlan: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/70 px-4 backdrop-blur-sm">
      <div className="w-full max-w-xl overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-2xl shadow-slate-950/20">
        <div className="bg-gradient-to-r from-sky-500 via-cyan-500 to-emerald-500 px-6 py-6 text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
            Plan upgrade
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">
            Upgrade to Pro
          </h2>
          <p className="mt-2 max-w-lg text-sm leading-6 text-white/85">
            Move from the {currentPlan} tier into a richer writing workspace
            with unlimited publishing and better visibility in the feed.
          </p>
        </div>

        <div className="space-y-4 px-6 py-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1.5rem] border border-border bg-muted/35 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Current
              </div>
              <div className="mt-2 text-lg font-semibold capitalize">
                {currentPlan}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Read, browse, and manage your existing drafts.
              </p>
            </div>

            <div className="rounded-[1.5rem] border border-sky-200 bg-sky-50/80 p-4 shadow-sm shadow-sky-500/10">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.18em] text-sky-700">
                    Unlock
                  </div>
                  <div className="mt-2 text-lg font-semibold text-slate-900">
                    Pro tier
                  </div>
                </div>
                <div className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-sky-700 shadow-sm">
                  $20
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Unlimited posts, priority support, featured placement, and the
                full create workspace.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t border-border/60 px-6 py-5">
          <button
            className="rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-slate-400"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
            onClick={onUpgrade}
          >
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
}
