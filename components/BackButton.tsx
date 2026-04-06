"use client";

import { useRouter } from "next/navigation";

export default function BackButton({
  fallback = "/blogs",
}: {
  fallback?: string;
}) {
  const router = useRouter();

  function goBack() {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.push(fallback);
  }

  return (
    <button
      onClick={goBack}
      aria-label="Go back"
      className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      ← Back
    </button>
  );
}
