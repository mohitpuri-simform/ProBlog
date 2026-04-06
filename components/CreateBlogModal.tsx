"use client";

import { useState } from "react";

export default function CreateBlogModal({
  onClose,
  onCreated,
  user,
  initial,
}: {
  onClose: () => void;
  onCreated: (b?: any) => void;
  user?: { id?: string; name?: string };
  initial?: any;
}) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [category, setCategory] = useState(
    initial?.category ?? "Uncategorized",
  );
  const [content, setContent] = useState(initial?.content ?? "");
  const [loading, setLoading] = useState(false);

  const isEdit = Boolean(initial?.id);

  function applyFormat(
    cmd: "bold" | "italic" | "underline" | "insertUnorderedList",
  ) {
    document.execCommand(cmd);
  }

  async function publish() {
    setLoading(true);
    try {
      const mod = await import("@/lib/localBlogs");
      if (isEdit && initial?.id) {
        const updated = mod.updateBlogClient(initial.id, {
          title,
          description: content.slice(0, 200),
          content,
          category,
        });
        onCreated(updated);
      } else {
        const created = mod.addBlogClient({
          title,
          description: content.slice(0, 200),
          content,
          category,
          authorId: user?.id ?? "user-1",
          author: user?.name ?? "You",
        });
        onCreated(created);
      }
    } finally {
      setLoading(false);
      onClose();
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-black/40">
      <div className="bg-white rounded-lg p-6 w-full max-w-3xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Create Blog</h2>
          <button onClick={onClose}>✕</button>
        </div>

        <div className="mt-4 space-y-3">
          <input
            className="w-full border p-2 rounded"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <input
            className="w-full border p-2 rounded"
            placeholder="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <div className="border rounded p-2">
            <div className="ql-toolbar mb-2 flex gap-2">
              <button
                type="button"
                className="rounded border px-2 py-1 text-sm"
                onClick={() => applyFormat("bold")}
              >
                B
              </button>
              <button
                type="button"
                className="rounded border px-2 py-1 text-sm italic"
                onClick={() => applyFormat("italic")}
              >
                I
              </button>
              <button
                type="button"
                className="rounded border px-2 py-1 text-sm underline"
                onClick={() => applyFormat("underline")}
              >
                U
              </button>
              <button
                type="button"
                className="rounded border px-2 py-1 text-sm"
                onClick={() => applyFormat("insertUnorderedList")}
              >
                • List
              </button>
            </div>
            <div
              className="ql-editor min-h-40 rounded border p-3"
              contentEditable
              suppressContentEditableWarning
              onInput={(e) =>
                setContent((e.target as HTMLDivElement).innerHTML)
              }
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2">
            Cancel
          </button>
          <button
            onClick={publish}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
            disabled={loading || !title}
          >
            Publish
          </button>
        </div>
      </div>
    </div>
  );
}
