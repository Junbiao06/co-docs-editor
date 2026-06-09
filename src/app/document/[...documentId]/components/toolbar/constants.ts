import {
  AlignCenterIcon,
  AlignJustifyIcon,
  AlignLeftIcon,
  AlignRightIcon,
} from "lucide-react";

export const FONT_FAMILIES = [
  { label: "Outfit", value: "Outfit" },
  { label: "Arial", value: "Arial" },
  { label: "Times New Roman", value: "Times New Roman" },
  { label: "Courier New", value: "Courier New" },
  { label: "Georgia", value: "Georgia" },
  { label: "Verdana", value: "Verdana" },
  { label: "Roboto", value: "Roboto" },
];

export const HEADING_LEVELS = [
  { label: "Normal text", value: 0, fontSize: "1rem" },
  { label: "Heading 1", value: 1, fontSize: "1.4rem" },
  { label: "Heading 2", value: 2, fontSize: "1.2rem" },
  { label: "Heading 3", value: 3, fontSize: "1.1rem" },
  { label: "Heading 4", value: 4, fontSize: "1rem" },
  { label: "Heading 5", value: 5, fontSize: "1rem" },
  { label: "Heading 6", value: 6, fontSize: "1rem" },
];

export const ALIGNMENTS = [
  {
    label: "Align Left",
    value: "left",
    icon: AlignLeftIcon,
  },
  {
    label: "Align Center",
    value: "center",
    icon: AlignCenterIcon,
  },
  {
    label: "Align Right",
    value: "right",
    icon: AlignRightIcon,
  },
  {
    label: "Align Justify",
    value: "justify",
    icon: AlignJustifyIcon,
  },
];

export const LINE_HEIGHTS = [
  { label: "Default", value: "1" },
  { label: "1.25", value: "1.25" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
];
