import {
  ExternalLinkIcon,
  MoreVertical,
  PencilIcon,
  TrashIcon,
} from "lucide-react";
import { type MouseEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { RemoveDialog } from "@/app/(home)/_components/documents-table/remove-dialog";
import { RenameDialog } from "@/app/(home)/_components/documents-table/rename-dialog";

import { Id } from "../../../../../convex/_generated/dataModel";

interface DocumentMenuProps {
  documentId: Id<"documents">;
  title: string;
  onHoverChange?: (isHovered: boolean) => void;
  onNewTab: (id: Id<"documents">) => void;
  onDeleted?: () => void;
}

const DocumentMenu = ({
  documentId,
  title,
  onHoverChange,
  onNewTab,
  onDeleted,
}: DocumentMenuProps) => {
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);
  const menuItemClassName =
    "flex h-11 w-full cursor-pointer justify-start gap-3 px-3 py-2 text-sm";

  const stopRowClick = (event: MouseEvent<HTMLElement>) => {
    event.stopPropagation();
  };

  const handleNewTab = () => {
    onNewTab(documentId);
  };

  return (
    <div onClick={stopRowClick}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              onMouseEnter={() => onHoverChange?.(true)}
              onMouseLeave={() => onHoverChange?.(false)}
              type="button"
              variant="ghost"
              aria-label={`Open menu for ${title}`}
            >
              <MoreVertical className="size-5" />
            </Button>
          }
        />
        <DropdownMenuContent
          onClick={(e) => e.stopPropagation()}
          align="end"
          className="w-56 p-2"
        >
          <DropdownMenuItem
            onClick={handleNewTab}
            className={menuItemClassName}
          >
            <ExternalLinkIcon className="size-5" />
            Open in new tab
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setIsRenameDialogOpen(true)}
            className={menuItemClassName}
          >
            <PencilIcon className="size-5" />
            Rename
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setIsRemoveDialogOpen(true)}
            className={menuItemClassName}
          >
            <TrashIcon className="size-5" />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <RenameDialog
        documentId={documentId}
        title={title}
        open={isRenameDialogOpen}
        onOpenChange={setIsRenameDialogOpen}
      />
      <RemoveDialog
        documentId={documentId}
        open={isRemoveDialogOpen}
        onOpenChange={setIsRemoveDialogOpen}
        onDeleted={onDeleted}
      />
    </div>
  );
};

export default DocumentMenu;
