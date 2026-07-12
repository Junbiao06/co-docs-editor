"use client";

import { Authenticated, usePaginatedQuery } from "convex/react";

import { ModeToggle } from "@/components/mode-toggle";

import { api } from "../../../convex/_generated/api";
import Navbar from "./_components/navbar/navbar";
import TemplatesGallery from "./_components/templates-gallery/templates-gallery";
import DocumentsTable from "./_components/documents-table/documents-table";
import { useSearchParam } from "@/hooks/use-search-param";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <TemplatesGallery />
      <Authenticated>
        <AuthenticatedDocumentsTable />
      </Authenticated>
      <ModeToggle />
    </div>
  );
}

function AuthenticatedDocumentsTable() {
  const [search] = useSearchParam("search");
  const { results, status, loadMore } = usePaginatedQuery(
    api.documents.get,
    { search },
    { initialNumItems: 5 },
  );

  return (
    <DocumentsTable documents={results} status={status} loadMore={loadMore} />
  );
}
