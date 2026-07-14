"use client";

import type { Preloaded } from "convex/react";
import { usePreloadedQuery } from "convex/react";

import { api } from "../../../../convex/_generated/api";
import Editor from "./_components/editor/editor";
import { Room } from "./_components/editor/room";
import Navbar from "./_components/navbar/navbar";
import Ruler from "./_components/ruler/ruler";
import Toolbar from "./_components/toolbar/toolbar";

interface DocumentProps {
  preloadedDocument: Preloaded<typeof api.documents.getById>;
}

export function Document({ preloadedDocument }: DocumentProps) {
  const document = usePreloadedQuery(preloadedDocument);

  return (
    <Room>
      <div>
        <div className="fixed left-0 top-0 z-10 flex w-full flex-col gap-y-2">
          <Navbar data={document} />
          <Toolbar />
        </div>
        <div className="mt-36 print:mt-0">
          <Ruler />
          <Editor initialContent={document.initialContent} />
        </div>
      </div>
    </Room>
  );
}
