import { ListIcon, ListOrderedIcon, ListTodoIcon } from "lucide-react";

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

const useList = () => {
  const { editor } = useEditorStore();

  return [
    {
      label: "Bullet List",
      value: "bulletList",
      icon: ListIcon,
      isActive: () => editor?.isActive("bulletList"),
      onClick: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Ordered List",
      value: "orderedList",
      icon: ListOrderedIcon,
      isActive: () => editor?.isActive("orderedList"),
      onClick: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Task List",
      value: "taskList",
      icon: ListTodoIcon,
      isActive: () => editor?.isActive("taskList"),
      onClick: () => editor?.chain().focus().toggleTaskList().run(),
    },
  ];
};

export const ListButton = () => {
  const lists = useList();

  return (
    <Tooltip>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <TooltipTrigger
              render={
                <Button variant={"outline"} size="icon" aria-label="List">
                  <ListIcon className="size-4" />
                </Button>
              }
            />
          }
        />
        <DropdownMenuContent
          align="center"
          className={"w-full flex flex-col gap-y-1"}
        >
          {lists.map(({ label, value, icon: Icon, isActive, onClick }) => (
            <DropdownMenuItem
              key={value}
              className={cn(
                "flex items-center p-2 gap-x-3",
                isActive() &&
                  "bg-primary text-primary-foreground hover:bg-primary/80",
              )}
              onClick={onClick}
            >
              <Icon className="size-4" />
              {label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <TooltipContent side="bottom" sideOffset={8}>
        List
      </TooltipContent>
    </Tooltip>
  );
};
