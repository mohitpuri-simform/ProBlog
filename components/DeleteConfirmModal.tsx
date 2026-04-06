"use client";

export default function DeleteConfirmModal({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-card text-card-foreground rounded-xl p-6 w-full max-w-md shadow-lg border border-border">
        <h2 className="text-lg font-semibold">Delete blog</h2>
        <p className="mt-2 text-muted-foreground">
          Are you sure you want to delete this blog? This action cannot be
          undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <button
            className="px-4 py-2 rounded-lg text-sm text-foreground hover:bg-muted transition"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm transition"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
