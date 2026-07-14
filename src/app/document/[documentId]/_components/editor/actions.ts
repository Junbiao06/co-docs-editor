"use server";

import { ConvexHttpClient } from "convex/browser";
import { auth, clerkClient, currentUser } from "@clerk/nextjs/server";

import { api } from "../../../../../../convex/_generated/api";
import type { Id } from "../../../../../../convex/_generated/dataModel";

const getColor = (value: string) => {
  const hue =
    value.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 360;

  return `hsl(${hue}, 80%, 60%)`;
};

const getAuthenticatedConvexClient = async () => {
  const { getToken, sessionClaims } = await auth.protect();
  const token = await getToken(
    sessionClaims.aud === "convex" ? undefined : { template: "convex" },
  );

  if (!token) {
    throw new Error("Unauthorized");
  }

  const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!);
  convex.setAuth(token);

  return convex;
};

export async function getDocuments(ids: Id<"documents">[]) {
  const convex = await getAuthenticatedConvexClient();

  return await Promise.all(
    ids.map((id) => convex.query(api.documents.getById, { id })),
  );
}

export async function getUsers() {
  const { orgId } = await auth.protect();

  if (!orgId) {
    const user = await currentUser();

    if (!user) {
      throw new Error("Unauthorized");
    }

    const name =
      user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Anonymous";

    return [
      {
        id: user.id,
        name,
        avatar: user.imageUrl,
        color: getColor(name),
      },
    ];
  }

  const clerk = await clerkClient();
  const response = await clerk.users.getUserList({
    organizationId: [orgId],
  });

  const users = response.data.map((user) => ({
    id: user.id,
    name:
      user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Anonymous",
    avatar: user.imageUrl,
    color: getColor(user.id),
  }));

  return users;
}
