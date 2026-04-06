"use client";

export default function ConfirmChargeModal({
  onClose,
  onConfirm,
  amount,
}: {
  onClose: () => void;
  onConfirm: () => void;
  amount: number;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/70 px-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-[2rem] border border-border/70 bg-card p-6 shadow-2xl shadow-slate-950/20">
        <h2 className="text-lg font-semibold">Confirm charge</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          We will charge ${amount} to your account. This is a demo charge (no
          real transaction).
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            className="rounded-full border border-border px-4 py-2 text-sm font-medium transition hover:border-slate-400"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="rounded-full bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sky-600/20 transition hover:bg-sky-700"
            onClick={onConfirm}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
