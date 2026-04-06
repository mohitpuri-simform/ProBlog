"use client";

export default function CongratulationsModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/70 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[2rem] border border-border/70 bg-card p-6 text-center shadow-2xl shadow-slate-950/20">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-2xl text-emerald-600">
          ✓
        </div>
        <h2 className="mt-4 text-lg font-semibold">Congratulations!</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Your account has been upgraded to Pro.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <button
            className="rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-slate-400"
            onClick={onClose}
          >
            Close
          </button>
          <button
            className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
            onClick={onCreate}
          >
            Create Blog
          </button>
        </div>
      </div>
    </div>
  );
}
