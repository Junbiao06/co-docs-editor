import { ListCollapseIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";

import { LINE_HEIGHTS } from "./constants";

export const LineHeightButton = () => {
  const { editor } = useEditorStore();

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
                  aria-label="Line height"
                >
                  <ListCollapseIcon className="size-4" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent
          align="center"
          className={"w-full flex flex-col gap-y-1"}
        >
          {LINE_HEIGHTS.map(({ label, value }) => (
            <DropdownMenuItem
              key={value}
              className={cn(
                "flex items-center p-2 gap-x-3",
                editor?.isActive("textStyle", { lineHeight: value }) &&
                  "bg-primary text-primary-foreground hover:bg-primary/80",
              )}
              onClick={() =>
                editor
                  ?.chain()
                  .focus()
                  .toggleTextStyle({ lineHeight: value })
                  .run()
              }
            >
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Line height
      </TooltipContent>
    </Tooltip>
  );
};
