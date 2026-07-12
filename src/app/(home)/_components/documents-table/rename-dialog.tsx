"use client";

import { useMutation } from "convex/react";
import { type FormEvent, useState } from "react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import { api } from "../../../../../convex/_generated/api";
import { Id } from "../../../../../convex/_generated/dataModel";

interface RenameDialogProps {
  documentId: Id<"documents">;
  title: string;
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function RenameDialog({
  documentId,
  title,
  children,
  open,
  onOpenChange,
}: RenameDialogProps) {
  const update = useMutation(api.documents.updateByDocumentId);
  const [isRenaming, setIsRenaming] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nextTitle = String(formData.get("title") ?? "").trim();

    if (!nextTitle) {
      return;
    }

    if (nextTitle === title) {
      onOpenChange?.(false);
      return;
    }

    setIsRenaming(true);

    try {
      await update({ documentId, title: nextTitle });
      toast.success("Document renamed");
      onOpenChange?.(false);
    } catch {
      toast.error("Failed to rename document");
    } finally {
      setIsRenaming(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {children && (
        <DialogTrigger
          asChild
          className="cursor-pointer disabled:pointer-events-auto! disabled:cursor-not-allowed!"
        >
          {children}
        </DialogTrigger>
      )}
      <DialogContent onClick={(e) => e.stopPropagation()}>
        <DialogHeader>
          <DialogTitle>Rename document</DialogTitle>
          <DialogDescription>
            Enter a new name for this document.
          </DialogDescription>
        </DialogHeader>
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          <Input
            autoFocus
            key={`${open}-${title}`}
            name="title"
            defaultValue={title}
            placeholder="Document name"
            disabled={isRenaming}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                disabled={isRenaming}
                className="cursor-pointer disabled:pointer-events-auto! disabled:cursor-not-allowed!"
              >
                Cancel
              </Button>
            </DialogClose>
            <Button
              type="submit"
              disabled={isRenaming}
              className="cursor-pointer disabled:pointer-events-auto！ disabled:cursor-not-allowed！"
            >
              Save
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
