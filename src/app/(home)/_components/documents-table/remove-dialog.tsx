"use client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Id } from "../../../../../convex/_generated/dataModel";
import { api } from "../../../../../convex/_generated/api";
import { useMutation } from "convex/react";
import { useState } from "react";
import { toast } from "react-hot-toast";

interface RemoveDialogProps {
  documentId: Id<"documents">;
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onDeleted?: () => void;
}

export function RemoveDialog({
  documentId,
  children,
  open,
  onOpenChange,
  onDeleted,
}: RemoveDialogProps) {
  const remove = useMutation(api.documents.removeByDocumentId);
  const [isRemoving, setIsRemoving] = useState(false);

  const handleRemove = async () => {
    setIsRemoving(true);

    try {
      await remove({ documentId });
      onDeleted?.();
      toast.success("Document deleted");
      onOpenChange?.(false);
    } catch {
      toast.error("Failed to delete document");
    } finally {
      setIsRemoving(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      {children && (
        <AlertDialogTrigger
          asChild
          className="cursor-pointer disabled:pointer-events-auto! disabled:cursor-not-allowed!"
        >
          {children}
        </AlertDialogTrigger>
      )}
      <AlertDialogContent onClick={(e) => e.stopPropagation()}>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the
            document.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="cursor-pointer"
            onClick={(e) => e.stopPropagation()}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={isRemoving}
            className="cursor-pointer disabled:pointer-events-auto! disabled:cursor-not-allowed!"
            onClick={(e) => {
              e.stopPropagation();
              void handleRemove();
            }}
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
