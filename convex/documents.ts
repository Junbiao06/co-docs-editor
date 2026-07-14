import { mutation, query } from "./_generated/server";
import type { QueryCtx } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";

type UserIdentity = NonNullable<
  Awaited<ReturnType<QueryCtx["auth"]["getUserIdentity"]>>
>;

const getOrganizationId = (user: UserIdentity) =>
  (user.organizationId ?? undefined) as string | undefined;

const canAccessDocument = (
  document: { ownerId: string; organizationId?: string },
  user: UserIdentity,
) => {
  const organizationId = getOrganizationId(user);

  return (
    document.ownerId === user.subject ||
    !!(document.organizationId && document.organizationId === organizationId)
  );
};

const canDeleteDocument = (
  document: { ownerId: string; organizationId?: string },
  user: UserIdentity,
) => {
  if (document.ownerId === user.subject) {
    return true;
  }

  const organizationId = getOrganizationId(user);
  const role = user.orgRole ?? user.organizationRole ?? user.documentRole;

  return (
    document.organizationId === organizationId &&
    (role === "org:admin" || role === "admin")
  );
};

export const create = mutation({
  args: {
    title: v.optional(v.string()),
    initialContent: v.optional(v.string()),
  },

  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (user === null) {
      throw new ConvexError("Unauthorized");
    }

    const organizationId = getOrganizationId(user);

    return await ctx.db.insert("documents", {
      ...args,
      title: args.title ?? "Untitled Document",
      initialContent: args.initialContent ?? "",
      ownerId: user.subject,
      organizationId,
    });
  },
});

export const get = query({
  args: {
    paginationOpts: paginationOptsValidator,
    search: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new ConvexError("Unauthorized");
    }

    const search = args.search?.trim();
    const organizationId = getOrganizationId(user);

    if (search && organizationId) {
      return await ctx.db
        .query("documents")
        .withSearchIndex("search_by_title", (q) =>
          q.search("title", search).eq("organizationId", organizationId),
        )
        .paginate(args.paginationOpts);
    }

    if (search) {
      return await ctx.db
        .query("documents")
        .withSearchIndex("search_by_title", (q) =>
          q.search("title", search).eq("ownerId", user.subject),
        )
        .paginate(args.paginationOpts);
    }

    if (organizationId) {
      return await ctx.db
        .query("documents")
        .withIndex("by_organizationId", (q) =>
          q.eq("organizationId", organizationId),
        )
        .paginate(args.paginationOpts);
    }

    return await ctx.db
      .query("documents")
      .withIndex("by_ownerId", (q) => q.eq("ownerId", user.subject))
      .paginate(args.paginationOpts);
  },
});

export const removeByDocumentId = mutation({
  args: { documentId: v.id("documents") },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new ConvexError("Unauthorized");
    }

    const document = await ctx.db.get(args.documentId);

    if (!document) {
      throw new ConvexError("Document not found");
    }

    if (!canDeleteDocument(document, user)) {
      throw new ConvexError("Unauthorized");
    }

    await ctx.db.delete(args.documentId);
  },
});

export const updateByDocumentId = mutation({
  args: {
    documentId: v.id("documents"),
    title: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new ConvexError("Unauthorized");
    }

    const document = await ctx.db.get(args.documentId);

    if (!document) {
      throw new ConvexError("Document not found");
    }

    if (!canAccessDocument(document, user)) {
      throw new ConvexError("Unauthorized");
    }

    await ctx.db.patch(args.documentId, { title: args.title });
  },
});

export const getById = query({
  args: { id: v.id("documents") },
  handler: async (ctx, { id }) => {
    const user = await ctx.auth.getUserIdentity();

    if (!user) {
      throw new ConvexError("Unauthorized");
    }

    const document = await ctx.db.get(id);

    if (!document) {
      throw new ConvexError("Document not found");
    }

    if (!canAccessDocument(document, user)) {
      throw new ConvexError("Unauthorized");
    }

    return document;
  },
});
