"use client";

import {
  BoldIcon,
  Columns3Icon,
  Columns4Icon,
  FileJsonIcon,
  FilePenIcon,
  FileTextIcon,
  FileTypeCorner,
  GlobeIcon,
  Grid2X2Icon,
  HouseIcon,
  ItalicIcon,
  Printer,
  Redo2Icon,
  RemoveFormattingIcon,
  Rows3Icon,
  Save,
  StrikethroughIcon,
  TableIcon,
  Trash2Icon,
  TypeIcon,
  UnderlineIcon,
  Undo2Icon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "@/components/ui/menubar";
import { useEditorStore } from "@/stores/editor-store";

interface NavMenubarProps {
  onRename: () => void;
  onRemove: () => void;
}

const NavMenubar = ({ onRename, onRemove }: NavMenubarProps) => {
  const router = useRouter();
  const { editor } = useEditorStore();
  const [menuValue, setMenuValue] = useState("");

  const handleBackToHome = () => {
    setMenuValue("");
    router.push("/");
  };

  const handleRename = () => {
    setMenuValue("");
    window.setTimeout(onRename, 0);
  };

  const handleRemove = () => {
    setMenuValue("");
    window.setTimeout(onRemove, 0);
  };

  const insertTable = (
    rows: number,
    cols: number,
    withHeaderRow: boolean = true,
  ) => {
    editor?.chain().focus().insertTable({ rows, cols, withHeaderRow }).run();
  };

  const onDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const onSaveJSON = () => {
    if (!editor) return;

    const content = editor.getJSON();
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });

    // TODO: Use Document Name
    onDownload(blob, "document.json");
  };

  const onSaveHTML = () => {
    if (!editor) return;

    const content = editor.getHTML();
    const blob = new Blob([content], {
      type: "text/html",
    });

    // TODO: Use Document Name
    onDownload(blob, "document.html");
  };

  const onSaveText = () => {
    if (!editor) return;

    const content = editor.getText();
    const blob = new Blob([content], {
      type: "text/plain",
    });

    // TODO: Use Document Name
    onDownload(blob, "document.txt");
  };

  const onSavePDF = () => {
    setMenuValue("");

    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <Menubar
      value={menuValue}
      onValueChange={setMenuValue}
      className="border-none bg-transparent p-0 shadow-none"
    >
      {/* File */}
      <MenubarMenu value="file">
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            File
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={handleBackToHome}>
            <HouseIcon className="size-4" />
            <span>Back to Home</span>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarSub>
            <MenubarSubTrigger className="flex items-center gap-2">
              <Save className="size-4" />
              <span>Save</span>
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={onSaveJSON}>
                <FileJsonIcon className="size-4" />
                <span>JSON</span>
              </MenubarItem>
              <MenubarItem onClick={onSaveHTML}>
                <GlobeIcon className="size-4" />
                <span>HTML</span>
              </MenubarItem>
              <MenubarItem onClick={onSaveText}>
                <FileTypeCorner className="size-4" />
                <span>Text</span>
              </MenubarItem>
              <MenubarItem onClick={onSavePDF}>
                <FileTextIcon className="size-4" />
                <span>PDF</span>
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem onClick={handleRename}>
            <FilePenIcon className="size-4" />
            <span>Rename</span>
          </MenubarItem>
          <MenubarItem onClick={handleRemove}>
            <Trash2Icon className="size-4" />
            <span>Remove</span>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem onClick={onSavePDF}>
            <Printer className="size-4" />
            <span>Print</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘P
            </MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Edit */}
      <MenubarMenu value="edit">
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            Edit
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => editor?.chain().focus().undo().run()}>
            <Undo2Icon className="size-4" />
            <span>Undo</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘Z
            </MenubarShortcut>
          </MenubarItem>
          <MenubarItem onClick={() => editor?.chain().focus().redo().run()}>
            <Redo2Icon className="size-4" />
            <span>Redo</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘Y
            </MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Insert */}
      <MenubarMenu value="insert">
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            Insert
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger className="flex items-center gap-2">
              <TableIcon className="size-4" />
              <span>Table</span>
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem onClick={() => insertTable(2, 2)}>
                <Grid2X2Icon className="size-4" />
                <span>2 x 2</span>
              </MenubarItem>
              <MenubarItem onClick={() => insertTable(3, 3)}>
                <Columns3Icon className="size-4" />
                <span>3 x 3</span>
              </MenubarItem>
              <MenubarItem onClick={() => insertTable(4, 4)}>
                <Rows3Icon className="size-4" />
                <span>4 x 4</span>
              </MenubarItem>
              <MenubarItem onClick={() => insertTable(5, 3)}>
                <Columns4Icon className="size-4" />
                <span>5 x 3</span>
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>

      {/* Format */}
      <MenubarMenu value="format">
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            Format
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger className="flex items-center gap-2">
              <TypeIcon className="size-4" />
              <span>Text</span>
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem
                onClick={() => editor?.chain().focus().toggleBold().run()}
              >
                <BoldIcon className="size-4" />
                <span>Bold</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘B
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                onClick={() => editor?.chain().focus().toggleItalic().run()}
              >
                <ItalicIcon className="size-4" />
                <span>Italic</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘I
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                onClick={() => editor?.chain().focus().toggleUnderline().run()}
              >
                <UnderlineIcon className="size-4" />
                <span>Underline</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘U
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem
                onClick={() => editor?.chain().focus().toggleStrike().run()}
              >
                <StrikethroughIcon className="size-4" />
                <span>Strikethrough</span>
              </MenubarItem>
            </MenubarSubContent>
            <MenubarItem
              onClick={() => editor?.chain().focus().unsetAllMarks().run()}
            >
              <RemoveFormattingIcon className="size-4" />
              <span>Clear formatting</span>
            </MenubarItem>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
};

export default NavMenubar;
