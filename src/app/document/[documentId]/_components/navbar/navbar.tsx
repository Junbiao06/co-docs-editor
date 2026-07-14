"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import type { Doc } from "../../../../../../convex/_generated/dataModel";

import { Logo } from "@/components/logo";
import { RemoveDialog } from "@/components/documents/remove-dialog";
import { RenameDialog } from "@/components/documents/rename-dialog";
import {
  ClerkAuthControls,
  ClerkAuthControlsFallback,
} from "@/app/(home)/_components/navbar/clerk-auth-controls";

import DocumentInput from "./document-input";
import NavMenubar from "./nav-menubar";
import { Avatars } from "./avators";

interface NavbarProps {
  data: Doc<"documents">;
}

const Navbar = ({ data }: NavbarProps) => {
  const router = useRouter();
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = useState(false);

  return (
    <>
      <RenameDialog
        documentId={data._id}
        title={data.title}
        open={isRenameDialogOpen}
        onOpenChange={setIsRenameDialogOpen}
      />
      <RemoveDialog
        documentId={data._id}
        open={isRemoveDialogOpen}
        onOpenChange={setIsRemoveDialogOpen}
        onDeleted={() => router.replace("/")}
      />
      <nav className="flex items-center justify-between bg-navbar-background shadow-xl shadow-black/10 dark:shadow-black/35 border-b border-paper-border print:hidden h-16">
        <div className="flex min-w-0 items-center gap-4 px-2">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex min-w-0 flex-col pt-2">
            <DocumentInput
              title={data.title}
              onRename={() => setIsRenameDialogOpen(true)}
            />
            <NavMenubar
              title={data.title}
              onRename={() => setIsRenameDialogOpen(true)}
              onRemove={() => setIsRemoveDialogOpen(true)}
            />
          </div>
        </div>
        <div className="flex items-center pr-4">
          <Avatars />
          <Suspense fallback={<ClerkAuthControlsFallback />}>
            <ClerkAuthControls />
          </Suspense>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
