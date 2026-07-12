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

import { FONT_FAMILIES } from "./constants";

export const FontFamilyButton = () => {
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
                  aria-label="Font family"
                  className={"flex justify-between w-32"}
                >
                  <span className="truncate">
                    {editor?.getAttributes("textStyle")?.fontFamily ||
                      "Outfit"}
                  </span>
                  <ChevronDownIcon className="ml-2 size-4 shrink-0" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent className={"flex flex-col gap-y-1 px-1 py-2"}>
          {FONT_FAMILIES.map(({ label, value }) => (
            <DropdownMenuItem
              key={value}
              className={cn(
                "flex items-center py-2",
                editor?.getAttributes("textStyle")?.fontFamily === value &&
                  "bg-primary text-primary-foreground hover:bg-primary/80",
              )}
              style={{ fontFamily: value }}
              onClick={() => editor?.chain().focus().setFontFamily(value).run()}
            >
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Font family
      </TooltipContent>
    </Tooltip>
  );
};
