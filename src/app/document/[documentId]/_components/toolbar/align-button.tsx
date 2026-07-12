import { AlignLeftIcon } from "lucide-react";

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

import { ALIGNMENTS } from "./constants";

export const AlignButton = () => {
  const { editor } = useEditorStore();

  return (
    <Tooltip>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <TooltipTrigger
              render={
                <Button variant={"outline"} size="icon" aria-label="Alignment">
                  <AlignLeftIcon className="size-4" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent
          align="center"
          className={"w-full flex flex-col gap-y-1"}
        >
          {ALIGNMENTS.map(({ label, value, icon: Icon }) => (
            <DropdownMenuItem
              key={value}
              className={cn(
                "flex items-center p-2 gap-x-3",
                editor?.isActive({ textAlign: value }) &&
                  "bg-primary text-primary-foreground hover:bg-primary/80",
              )}
              onClick={() => editor?.chain().focus().setTextAlign(value).run()}
            >
              <Icon className="size-4" />
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Alignment
      </TooltipContent>
    </Tooltip>
  );
};
