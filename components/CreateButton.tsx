"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import UpgradePromptModal from "./UpgradePromptModal";
import ConfirmChargeModal from "./ConfirmChargeModal";
import CongratulationsModal from "./CongratulationsModal";
import { setStoredPlan, type PlanTier } from "@/lib/plan";

export default function CreateButton({
  user,
  onPlanChange,
}: {
  user?: { id?: string; plan?: string; name?: string };
  onPlanChange?: (plan: PlanTier) => void;
}) {
  const router = useRouter();
  const [showPrompt, setShowPrompt] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);
  const isPro = user?.plan === "pro";

  return (
    <div className="flex flex-wrap items-center justify-end gap-3">
      <span className="rounded-full border border-border bg-background/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {isPro ? "Pro tier" : "Free tier"}
      </span>

      {isPro ? (
        <button
          type="button"
          className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:border-rose-300 hover:bg-rose-100"
          onClick={() => {
            setStoredPlan("free");
            onPlanChange?.("free");
          }}
        >
          Move to free tier
        </button>
      ) : null}

      <button
        aria-label="Create"
        className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
        onClick={() => {
          if (isPro) router.push("/blogs/create");
          else setShowPrompt(true);
        }}
      >
        Create
      </button>

      {showPrompt && (
        <UpgradePromptModal
          onClose={() => setShowPrompt(false)}
          onUpgrade={() => {
            setShowPrompt(false);
            setShowConfirm(true);
          }}
          currentPlan={user?.plan ?? "free"}
        />
      )}

      {showConfirm && (
        <ConfirmChargeModal
          onClose={() => setShowConfirm(false)}
          onConfirm={() => {
            setStoredPlan("pro");
            onPlanChange?.("pro");
            setShowConfirm(false);
            setShowCongrats(true);
          }}
          amount={20}
        />
      )}

      {showCongrats && (
        <CongratulationsModal
          onClose={() => setShowCongrats(false)}
          onCreate={() => {
            setShowCongrats(false);
            router.push("/blogs/create");
          }}
        />
      )}
    </div>
  );
}
