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

export const TextColorButton = () => {
  const { editor } = useEditorStore();

  const value = editor?.getAttributes("textStyle")?.color || "#000000";

  const onChange = (color: ColorResult) => {
    editor?.chain().focus().setColor(color.hex).run();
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
                  aria-label="Text color"
                  className="h-8 min-w-7 flex flex-col items-center justify-center gap-0 rounded-lg cursor-pointer"
                >
                  <span className="text-md font-medium leading-none">A</span>
                  <span
                    aria-hidden="true"
                    className="h-0.5 w-3 rounded-full"
                    style={{ backgroundColor: value }}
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
        Text color
      </TooltipContent>
    </Tooltip>
  );
};
