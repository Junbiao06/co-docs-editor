"use client";

import { ReactNode } from "react";
import {
  LiveblocksProvider,
  RoomProvider,
  ClientSideSuspense,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";

import { getDocuments, getUsers } from "./actions";
import type { Id } from "../../../../../../convex/_generated/dataModel";
import { DocumentLoadingSkeleton } from "./document-loading-skeleton";
import { DOCUMENT_LAYOUT } from "@/constants/document-layout";

export function Room({ children }: { children: ReactNode }) {
  const params = useParams();

  return (
    <LiveblocksProvider
      throttle={16}
      authEndpoint={"/api/liveblocks-auth"}
      resolveUsers={async ({ userIds }) => {
        const users = await getUsers();

        return userIds.map((userId) =>
          users.find((user) => user.id === userId),
        );
      }}
      resolveMentionSuggestions={async ({ text }) => {
        const users = await getUsers();
        const query = text.toLowerCase();

        return users
          .filter((user) => user.name.toLowerCase().includes(query))
          .map((user) => user.id);
      }}
      resolveRoomsInfo={async ({ roomIds }) => {
        const documents = await getDocuments(roomIds as Id<"documents">[]);

        return documents.map((document) => ({
          title: document.title,
          url: `/document/${document._id}`,
        }));
      }}
    >
      <RoomProvider
        id={params.documentId as string}
        initialStorage={{
          leftMargin: DOCUMENT_LAYOUT.defaultMargin,
          rightMargin: DOCUMENT_LAYOUT.defaultMargin,
        }}
      >
        <ClientSideSuspense fallback={<DocumentLoadingSkeleton />}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  );
}
