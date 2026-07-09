import { HighlighterIcon } from "lucide-react";
import { type ColorResult, SketchPicker } from "react-color";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useEditorStore } from "@/stores/editor-store";

export const TextColorButton = () => {
  const { editor } = useEditorStore();

  const value = editor?.getAttributes("textStyle")?.color || "#000000";

  const onChange = (color: ColorResult) => {
    editor?.chain().focus().setColor(color.hex).run();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant={"outline"}
            className={"flex flex-col items-center justify-center gap-0"}
          >
            <span className="truncate">A</span>
            <div className="h-1 w-full" style={{ backgroundColor: value }} />
          </Button>
        }
      />
      <DropdownMenuContent className={"w-full p-0 flex flex-col gap-y-1"}>
        <SketchPicker color={value} onChange={onChange} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export const HighlightColorButton = () => {
  const { editor } = useEditorStore();

  const value = editor?.getAttributes("highlight")?.color || "#ffffff";

  const onChange = (color: ColorResult) => {
    editor?.chain().focus().setHighlight({ color: color.hex }).run();
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant={"outline"} size="icon">
            <HighlighterIcon className="size-4" style={{ fill: value }} />
          </Button>
        }
      />
      <DropdownMenuContent className={"w-full p-0 flex flex-col gap-y-1"}>
        <SketchPicker color={value} onChange={onChange} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

