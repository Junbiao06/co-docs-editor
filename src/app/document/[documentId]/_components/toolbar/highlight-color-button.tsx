import { HighlighterIcon } from "lucide-react";
import { type ColorResult, SketchPicker } from "react-color";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEditorStore } from "@/stores/editor-store";

export const HighlightColorButton = () => {
  const { editor } = useEditorStore();

  const value = editor?.getAttributes("highlight")?.color || "#ffffff";

  const onChange = (color: ColorResult) => {
    editor?.chain().focus().setHighlight({ color: color.hex }).run();
  };

  return (
    <Tooltip>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <TooltipTrigger
              render={
                <Button
                  variant={"outline"}
                  size="icon"
                  aria-label="Highlight color"
                  className="h-8 min-w-7 flex items-center justify-center rounded-lg cursor-pointer"
                >
                  <HighlighterIcon
                    className="size-4 text-black"
                    style={{ fill: value }}
                  />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent className={"w-full p-0 flex flex-col gap-y-1"}>
          <SketchPicker color={value} onChange={onChange} />
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Highlight color
      </TooltipContent>
    </Tooltip>
  );
};
