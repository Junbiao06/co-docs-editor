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
import {
  BoldIcon,
  Columns3Icon,
  FileJsonIcon,
  GlobeIcon,
  Grid2X2Icon,
  ItalicIcon,
  Save,
  FileTextIcon,
  FileTypeCorner,
  FilePenIcon,
  Trash2Icon,
  FilePlusIcon,
  Printer,
  Redo2Icon,
  RemoveFormattingIcon,
  Rows3Icon,
  StrikethroughIcon,
  TableIcon,
  TypeIcon,
  UnderlineIcon,
  Undo2Icon,
  Columns4Icon,
} from "lucide-react";

const NavMenubar = () => {
  return (
    <Menubar className="border-none bg-transparent p-0 shadow-none">
      {/* File */}
      <MenubarMenu>
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            File
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarSub>
            <MenubarSubTrigger className="flex items-center gap-2">
              <Save className="size-4" />
              <span>Save</span>
            </MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>
                <FileJsonIcon className="size-4" />
                <span>JSON</span>
              </MenubarItem>
              <MenubarItem>
                <GlobeIcon className="size-4" />
                <span>HTML</span>
              </MenubarItem>
              <MenubarItem>
                <FileTypeCorner className="size-4" />
                <span>Text</span>
              </MenubarItem>
              <MenubarItem>
                <FileTextIcon className="size-4" />
                <span>PDF</span>
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarItem>
            <FilePlusIcon className="size-4" />
            <span>New Document</span>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <FilePenIcon className="size-4" />
            <span>Rename</span>
          </MenubarItem>
          <MenubarItem>
            <Trash2Icon className="size-4" />
            <span>Remove</span>
          </MenubarItem>
          <MenubarSeparator />
          <MenubarItem>
            <Printer className="size-4" />
            <span>Print</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘P
            </MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Edit */}
      <MenubarMenu>
        <MenubarTrigger className="cursor-pointer" asChild>
          <Button variant={"ghost"} size={"sm"} className={"px-2"}>
            Edit
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            <Undo2Icon className="size-4" />
            <span>Undo</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘Z
            </MenubarShortcut>
          </MenubarItem>
          <MenubarItem>
            <Redo2Icon className="size-4" />
            <span>Redo</span>
            <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
              ⌘Y
            </MenubarShortcut>
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>

      {/* Insert */}
      <MenubarMenu>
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
              <MenubarItem>
                <Grid2X2Icon className="size-4" />
                <span>2 x 2</span>
              </MenubarItem>
              <MenubarItem>
                <Columns3Icon className="size-4" />
                <span>3 x 3</span>
              </MenubarItem>
              <MenubarItem>
                <Rows3Icon className="size-4" />
                <span>4 x 4</span>
              </MenubarItem>
              <MenubarItem>
                <Columns4Icon className="size-4" />
                <span>5 x 3</span>
              </MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
        </MenubarContent>
      </MenubarMenu>

      {/* Format */}
      <MenubarMenu>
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
              <MenubarItem>
                <BoldIcon className="size-4" />
                <span>Bold</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘B
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                <ItalicIcon className="size-4" />
                <span>Italic</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘I
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                <UnderlineIcon className="size-4" />
                <span>Underline</span>
                <MenubarShortcut className="min-w-8 text-right font-mono tracking-normal">
                  ⌘U
                </MenubarShortcut>
              </MenubarItem>
              <MenubarItem>
                <StrikethroughIcon className="size-4" />
                <span>Strikethrough</span>
              </MenubarItem>
            </MenubarSubContent>
            <MenubarItem>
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
