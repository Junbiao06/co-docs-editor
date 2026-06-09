import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";
import { AlignLeftIcon, ListCollapseIcon } from "lucide-react";
import { LINE_HEIGHTS } from "./constants";

export const LineHeightButton = () => {
  const { editor } = useEditorStore();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant={"outline"} size="icon">
            <ListCollapseIcon className="size-4" />
          </Button>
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
              editor?.isActive("textStyle", { lineHeight: label }) &&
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
  );
};
