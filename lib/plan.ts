export type PlanTier = "free" | "pro";

const PLAN_KEY = "plan";

export function getStoredPlan(): PlanTier {
  if (typeof window === "undefined") return "free";

  try {
    return localStorage.getItem(PLAN_KEY) === "pro" ? "pro" : "free";
  } catch {
    return "free";
  }
}

export function setStoredPlan(plan: PlanTier) {
  if (typeof window === "undefined") return;

  try {
    if (plan === "pro") {
      localStorage.setItem(PLAN_KEY, plan);
      return;
    }

    localStorage.removeItem(PLAN_KEY);
  } catch {}
}
