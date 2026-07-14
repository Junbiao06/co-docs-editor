import {
  BoldIcon,
  ItalicIcon,
  type LucideIcon,
  PrinterIcon,
  Redo2Icon,
  RemoveFormattingIcon,
  SpellCheckIcon,
  UnderlineIcon,
  Undo2Icon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useEditorStore } from "@/stores/editor-store";

export interface ToolbarButtonProps {
  label: string;
  onClick?: () => void;
  isActive?: boolean;
  icon: LucideIcon;
  className?: string;
  disabled?: boolean;
}

export type SectionProps = ToolbarButtonProps;

export const ToolbarButton = ({
  label,
  onClick,
  isActive,
  icon: Icon,
  className,
  disabled,
}: ToolbarButtonProps) => {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="outline"
            size="icon"
            aria-label={label}
            onClick={onClick}
            disabled={disabled}
            className={cn(
              "h-8 min-w-7 flex items-center justify-center rounded-lg cursor-pointer",
              isActive &&
                "bg-primary text-primary-foreground hover:bg-primary/80",
              className,
            )}
          >
            <Icon className="size-4" />
          </Button>
        }
      />
      <TooltipContent side="bottom" sideOffset={8}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
};

export const useToolbarSections = (): SectionProps[][] => {
  const { editor } = useEditorStore();

  return [
    [
      {
        label: "Undo",
        icon: Undo2Icon,
        onClick: () => editor?.chain().focus().undo().run(),
      },
      {
        label: "Redo",
        icon: Redo2Icon,
        onClick: () => editor?.chain().focus().redo().run(),
      },
      {
        label: "print",
        icon: PrinterIcon,
        onClick: () => window.print(),
      },
      {
        // TODO: Implement spell check functionality
        label: "Spell Check",
        icon: SpellCheckIcon,
        // onClick: () => {
        //   const current = editor?.view.dom.getAttribute("spellcheck");
        //   editor?.view.dom.setAttribute(
        //     "spellcheck",
        //     current === "false" ? "true" : "false",
        //   );
        // },
        disabled: true,
      },
    ],
    [
      {
        label: "Bold",
        icon: BoldIcon,
        onClick: () => editor?.chain().focus().toggleBold().run(),
        isActive: editor?.isActive("bold"),
      },
      {
        label: "Italic",
        icon: ItalicIcon,
        onClick: () => editor?.chain().focus().toggleItalic().run(),
        isActive: editor?.isActive("italic"),
      },
      {
        label: "Underline",
        icon: UnderlineIcon,
        onClick: () => editor?.chain().focus().toggleUnderline().run(),
        isActive: editor?.isActive("underline"),
      },
    ],
    [
      // {
      //   // TODO: Implement comment functionality
      //   label: "Comment",
      //   icon: MessageSquarePlusIcon,
      //   onClick: () => console.log("TODO:COMMENT"),
      //   isActive: false,
      // },
      {
        label: "Remove Formatting",
        icon: RemoveFormattingIcon,
        onClick: () =>
          editor?.chain().focus().clearNodes().unsetAllMarks().run(),
      },
    ],
  ];
};
