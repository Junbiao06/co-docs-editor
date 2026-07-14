"use client";

import { ModeToggle } from "@/components/mode-toggle";
import { Separator } from "@/components/ui/separator";
import { KeyboardShortcutsButton } from "./keyboard-shortcuts-button";

import {
  AlignButton,
  FontFamilyButton,
  FontSizeButton,
  HeadingLevelButton,
  HighlightColorButton,
  ImageButton,
  LineHeightButton,
  LinkButton,
  ListButton,
  TextColorButton,
  ToolbarButton,
  useToolbarSections,
} from "./index";

const Toolbar = () => {
  const sections = useToolbarSections();

  return (
    <div className="flex w-9/10 mx-auto h-15 min-h-10 gap-x-2 items-center rounded-full border border-paper-border bg-toolbar-background p-4 shadow-xl shadow-black/10 dark:shadow-black/35 backdrop-blur-xl backdrop-saturate-150 print:hidden overflow-x-auto overflow-y-clip [&_button:not(:disabled)]:cursor-pointer">
      <ModeToggle />
      <KeyboardShortcutsButton />
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
      {sections[0].map((item) => (
        <ToolbarButton key={item.label} {...item} />
      ))}
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
      <FontFamilyButton />
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
      <HeadingLevelButton />
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
      <FontSizeButton />
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
      {sections[1].map((item) => (
        <ToolbarButton key={item.label} {...item} />
      ))}
      <TextColorButton />
      <HighlightColorButton />
      <Separator orientation="vertical" className="h-15 bg-border mx-2" />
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
