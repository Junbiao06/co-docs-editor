"use client";

import { Authenticated, usePaginatedQuery } from "convex/react";

import { ModeToggle } from "@/components/mode-toggle";

import { api } from "../../../convex/_generated/api";
import Navbar from "./_components/navbar/navbar";
import TemplatesGallery from "./_components/templates-gallery/templates-gallery";
import DocumentsTable from "./_components/documents-table/documents-table";

export default function Home() {
  return (
    <div className="">
      <Navbar />
      <TemplatesGallery />
      <Authenticated>
        <DocumentsList />
      </Authenticated>
      <ModeToggle />
    </div>
  );
}

function DocumentsList() {
  const { results, status, loadMore } = usePaginatedQuery(
    api.documents.get,
    {},
    { initialNumItems: 5 },
  );

  return (
    <>
      <DocumentsTable documents={results} status={status} loadMore={loadMore} />
    </>
  );
}
