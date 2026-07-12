import { Link2Icon } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useEditorStore } from "@/stores/editor-store";

export const LinkButton = () => {
  const { editor } = useEditorStore();
  const [value, setValue] = useState("");

  const handleApply = (href: string) => {
    editor?.chain().focus().extendMarkRange("link").setLink({ href }).run();
    setValue("");
  };

  return (
    <Tooltip>
      <DropdownMenu
        onOpenChange={(open) =>
          open && setValue(editor?.getAttributes("link").href || "")
        }
      >
        <DropdownMenuTrigger
          render={
            <TooltipTrigger
              render={
                <Button variant={"outline"} size="icon" aria-label="Link">
                  <Link2Icon className="size-4" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent
          align="center"
          className={"flex w-80 items-center gap-4 p-2"}
        >
          <Input
            placeholder="https://example.com"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.stopPropagation()}
          />
          <Button onClick={() => handleApply(value)}>Apply</Button>
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        Link
      </TooltipContent>
    </Tooltip>
  );
};
