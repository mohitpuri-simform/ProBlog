import { renderToStaticMarkup } from "react-dom/server";
import {
  MdFormatBold,
  MdFormatItalic,
  MdStrikethroughS,
  MdFormatUnderlined,
  MdFormatQuote,
  MdFormatAlignLeft,
  MdFormatAlignCenter,
  MdFormatAlignRight,
  MdFormatListNumbered,
  MdFormatListBulleted,
  MdKeyboardArrowRight,
} from "react-icons/md";
import { BsTypeH1, BsTypeH2, BsTypeH3 } from "react-icons/bs";
import { FaSuperscript, FaSubscript } from "react-icons/fa";
import { AiOutlineTable, AiFillHtml5 } from "react-icons/ai";
import { JSX } from "react";

type QuillToolbarIconName =
  | "bold"
  | "italic"
  | "strikethrough"
  | "underline"
  | "headingOne"
  | "headingTwo"
  | "headingThree"
  | "blockquote"
  | "superscript"
  | "subscript"
  | "alignLeft"
  | "alignCenter"
  | "alignRight"
  | "orderedList"
  | "unorderedList"
  | "indentLeft"
  | "indentRight"
  | "table"
  | "insertHtml";

const iconList = {
  bold: <MdFormatBold size={18} />,
  italic: <MdFormatItalic size={18} />,
  strikethrough: <MdStrikethroughS size={18} />,
  underline: <MdFormatUnderlined size={18} />,
  headingOne: <BsTypeH1 size={18} />,
  headingTwo: <BsTypeH2 size={18} />,
  headingThree: <BsTypeH3 size={18} />,
  blockquote: <MdFormatQuote size={18} />,
  superscript: <FaSuperscript size={14} />,
  subscript: <FaSubscript size={14} />,
  alignLeft: <MdFormatAlignLeft size={18} />,
  alignCenter: <MdFormatAlignCenter size={18} />,
  alignRight: <MdFormatAlignRight size={18} />,
  orderedList: <MdFormatListNumbered size={18} />,
  unorderedList: <MdFormatListBulleted size={18} />,
  indentLeft: <MdKeyboardArrowRight size={18} className="rotate-180" />,
  indentRight: <MdKeyboardArrowRight size={18} />,
  table: <AiOutlineTable size={18} />,
  insertHtml: <AiFillHtml5 size={18} />,
} satisfies Record<QuillToolbarIconName, JSX.Element>;

export const quillIconMarkup = {
  bold: renderToStaticMarkup(iconList.bold),
  italic: renderToStaticMarkup(iconList.italic),
  underline: renderToStaticMarkup(iconList.underline),
  strike: renderToStaticMarkup(iconList.strikethrough),
  blockquote: renderToStaticMarkup(iconList.blockquote),
  "code-block": renderToStaticMarkup(iconList.insertHtml),
  script: {
    sub: renderToStaticMarkup(iconList.subscript),
    super: renderToStaticMarkup(iconList.superscript),
  },
  list: {
    ordered: renderToStaticMarkup(iconList.orderedList),
    bullet: renderToStaticMarkup(iconList.unorderedList),
  },
  indent: {
    "+1": renderToStaticMarkup(iconList.indentRight),
    "-1": renderToStaticMarkup(iconList.indentLeft),
  },
  align: {
    "": renderToStaticMarkup(iconList.alignLeft),
    center: renderToStaticMarkup(iconList.alignCenter),
    right: renderToStaticMarkup(iconList.alignRight),
    justify: renderToStaticMarkup(iconList.alignRight),
  },
  header: {
    1: renderToStaticMarkup(iconList.headingOne),
    2: renderToStaticMarkup(iconList.headingTwo),
    3: renderToStaticMarkup(iconList.headingThree),
  },
};

export default function QuillToolbarIcon({
  icon,
}: {
  icon: QuillToolbarIconName;
}) {
  return <span className="blog-quill-icon">{iconList[icon]}</span>;
}
