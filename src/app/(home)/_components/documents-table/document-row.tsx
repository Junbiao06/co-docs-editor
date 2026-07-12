import { format } from "date-fns";
import { Building2Icon, CircleUserIcon, FileText } from "lucide-react";
import { useState } from "react";

import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";

import { Doc } from "../../../../../convex/_generated/dataModel";
import DocumentMenu from "./document-menu";

interface DocumentRowProps {
  document: Doc<"documents">;
  onDeleted?: () => void;
}

const DocumentRow = ({ document, onDeleted }: DocumentRowProps) => {
  const [isMenuHovered, setIsMenuHovered] = useState(false);

  return (
    <TableRow
      onClick={() => (window.open(`/document/${document._id}`))}
      className={cn("cursor-pointer", isMenuHovered && "hover:bg-transparent")}
    >
      <TableCell className="w-12">
        <FileText className="size-6 fill-blue-500 " />
      </TableCell>
      <TableCell className="font-medium md:w-1/3">{document.title}</TableCell>
      <TableCell className="text-muted-foreground hidden md:flex items-center gap-2">
        {document.organizationId ? (
          <Building2Icon className="size-4" />
        ) : (
          <CircleUserIcon className="size-4" />
        )}
        {document.organizationId ? "Organization" : "Personal"}
      </TableCell>
      <TableCell className="text-muted-foreground hidden md:table-cell">
        {format(new Date(document._creationTime), "MMM dd, yyyy")}
      </TableCell>
      <TableCell className="flex justify-end">
        <DocumentMenu
          documentId={document._id}
          title={document.title}
          onHoverChange={setIsMenuHovered}
          onNewTab={() => window.open(`/document/${document._id}`, "_blank")}
          onDeleted={onDeleted}
        />
      </TableCell>
    </TableRow>
  );
};

export default DocumentRow;
