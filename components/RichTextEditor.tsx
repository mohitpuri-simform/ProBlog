"use client";

import dynamic from "next/dynamic";
import QuillToolbarIcon, {
  quillIconMarkup,
} from "@/components/QuillToolbarIcon";

const ReactQuill = dynamic(
  async () => {
    const mod = await import("react-quill");
    const icons = mod.Quill.import("ui/icons") as Record<string, unknown>;

    icons.bold = quillIconMarkup.bold;
    icons.italic = quillIconMarkup.italic;
    icons.underline = quillIconMarkup.underline;
    icons.strike = quillIconMarkup.strike;
    icons.blockquote = quillIconMarkup.blockquote;
    icons["code-block"] = quillIconMarkup["code-block"];
    icons.script = quillIconMarkup.script;
    icons.list = quillIconMarkup.list;
    icons.indent = quillIconMarkup.indent;
    icons.align = quillIconMarkup.align;
    icons.header = {
      ...(icons.header as Record<string, unknown>),
      ...quillIconMarkup.header,
    };

    return mod.default;
  },
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-80 items-center justify-center rounded-[1.25rem] bg-background/60 px-4 text-sm text-muted-foreground">
        Loading editor...
      </div>
    ),
  },
);

const quillModules = {
  toolbar: {
    container: "#blog-quill-toolbar",
    handlers: {
      table(this: {
        quill: {
          focus: () => void;
          getModule: (
            name: string,
          ) =>
            | { insertTable?: (rows: number, columns: number) => void }
            | undefined;
        };
      }) {
        this.quill.focus();
        this.quill.getModule("table")?.insertTable?.(3, 3);
      },
    },
  },
  table: true,
  history: {
    delay: 1000,
    maxStack: 500,
    userOnly: true,
  },
};

const quillFormats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "color",
  "script",
  "list",
  "indent",
  "align",
  "blockquote",
  "code-block",
  "table",
];

type RichTextEditorProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function RichTextEditor({
  value,
  onChange,
  placeholder,
}: RichTextEditorProps) {
  return (
    <div className="overflow-hidden rounded-[1.5rem] border border-border/70 bg-background/85 shadow-sm">
      <div
        id="blog-quill-toolbar"
        className="blog-quill-toolbar ql-toolbar ql-snow"
      >
        <span className="ql-formats">
          <button
            className="ql-header"
            value="1"
            type="button"
            aria-label="Heading 1"
          />
          <button
            className="ql-header"
            value="2"
            type="button"
            aria-label="Heading 2"
          />
          <button
            className="ql-header"
            value="3"
            type="button"
            aria-label="Heading 3"
          />
        </span>

        <span className="ql-formats">
          <button className="ql-bold" type="button" aria-label="Bold" />
          <button className="ql-italic" type="button" aria-label="Italic" />
          <button
            className="ql-underline"
            type="button"
            aria-label="Underline"
          />
          <button className="ql-strike" type="button" aria-label="Strike" />
        </span>

        <span className="ql-formats">
          <select className="ql-color" defaultValue="" />
        </span>

        <span className="ql-formats">
          <button
            className="ql-script"
            value="sub"
            type="button"
            aria-label="Subscript"
          />
          <button
            className="ql-script"
            value="super"
            type="button"
            aria-label="Superscript"
          />
        </span>

        <span className="ql-formats">
          <button
            className="ql-list"
            value="ordered"
            type="button"
            aria-label="Ordered list"
          />
          <button
            className="ql-list"
            value="bullet"
            type="button"
            aria-label="Bullet list"
          />
          <button
            className="ql-indent"
            value="-1"
            type="button"
            aria-label="Decrease indent"
          />
          <button
            className="ql-indent"
            value="+1"
            type="button"
            aria-label="Increase indent"
          />
        </span>

        <span className="ql-formats">
          <button className="ql-align" type="button" aria-label="Align left" />
          <button
            className="ql-align"
            value="center"
            type="button"
            aria-label="Align center"
          />
          <button
            className="ql-align"
            value="right"
            type="button"
            aria-label="Align right"
          />
          <button
            className="ql-blockquote"
            type="button"
            aria-label="Blockquote"
          />
          <button
            className="ql-code-block"
            type="button"
            aria-label="Code block"
          />
          <button className="ql-table" type="button" aria-label="Insert table">
            <QuillToolbarIcon icon="table" />
          </button>
        </span>
      </div>

      <ReactQuill
        className="blog-quill"
        formats={quillFormats}
        modules={quillModules}
        onChange={onChange}
        placeholder={placeholder}
        theme="snow"
        value={value}
      />
    </div>
  );
}
