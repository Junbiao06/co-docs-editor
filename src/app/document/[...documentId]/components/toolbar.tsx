"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";

import {
  AlignButton,
  HighlightColorButton,
  TextColorButton,
  FontFamilyButton,
  HeadingLevelButton,
  ImageButton,
  LinkButton,
  ListButton,
  ToolbarButton,
  useToolbarSections,
  FontSizeButton,
  LineHeightButton,
} from "./toolbar/index";

const Toolbar = () => {
  const sections = useToolbarSections();

  return (
    <div className="flex h-18 mx-32 min-h-10 gap-x-2 items-center justify-center rounded-full border border-paper-border bg-toolbar-background px-4 py-4 shadow-xl shadow-black/10 dark:shadow-black/35 backdrop-blur-xl backdrop-saturate-150 print:hidden">
      <ModeToggle />
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      {sections[0].map((item) => (
        <ToolbarButton key={item.label} {...item} />
      ))}
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      <FontFamilyButton />
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      <HeadingLevelButton />
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      <FontSizeButton />
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      {sections[1].map((item) => (
        <ToolbarButton key={item.label} {...item} />
      ))}
      <TextColorButton />
      <HighlightColorButton />
      <Separator orientation="vertical" className="h-16 bg-border mx-2" />
      <LinkButton />
      <ImageButton />
      <AlignButton />
      <ListButton />
      <LineHeightButton />
      {sections[2].map((item) => (
        <ToolbarButton key={item.label} {...item} />
      ))}
    </div>
  );
};

export default Toolbar;
