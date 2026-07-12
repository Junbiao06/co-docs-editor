import { ChevronDownIcon } from "lucide-react";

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

import { HEADING_LEVELS } from "./constants";

export const HeadingLevelButton = () => {
  const { editor } = useEditorStore();

  const getCurrentHeading = () => {
    for (let level = 1; level <= 6; level++) {
      if (editor?.isActive("heading", { level })) {
        return `Heading ${level}`;
      }
    }
    return "Normal text";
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
                  aria-label="Heading level"
                  className="flex justify-between w-32"
                >
                  <span className="truncate">{getCurrentHeading()}</span>
                  <ChevronDownIcon className="ml-2 size-4 shrink-0" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent className={"flex flex-col gap-y-1 px-1 py-2"}>
          {HEADING_LEVELS.map(({ label, value, fontSize }) => (
            <DropdownMenuItem
              key={value}
              style={{ fontSize: fontSize }}
              className={cn(
                "flex items-center py-2",
                (value === 0 && !editor?.isActive("heading")) ||
                  (editor?.isActive("heading", { level: value }) &&
                    "bg-primary text-primary-foreground hover:bg-primary/80"),
              )}
              onClick={() => {
                if (value === 0) {
                  editor?.chain().focus().setParagraph().run();
                } else {
                  editor
                    ?.chain()
                    .focus()
                    .toggleHeading({ level: value as 1 | 2 | 3 | 4 | 5 | 6 })
                    .run();
                }
              }}
            >
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Heading level
      </TooltipContent>
    </Tooltip>
  );
};
