import { z } from "zod";
import { router, publicProcedure } from "../index";

export const blogRouter = router({
  list: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(10) }))
    .query(async ({ input, ctx }) => {
      const { page, limit } = input;
      const [posts, total] = await Promise.all([
        ctx.db.blogPost.findMany({
          where: { isPublished: true },
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { publishedAt: "desc" },
        }),
        ctx.db.blogPost.count({ where: { isPublished: true } }),
      ]);
      return { posts, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  bySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      return ctx.db.blogPost.findUnique({ where: { slug: input.slug } });
    }),

  adminList: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(20) }))
    .query(async ({ input, ctx }) => {
      const { page, limit } = input;
      const [posts, total] = await Promise.all([
        ctx.db.blogPost.findMany({ skip: (page - 1) * limit, take: limit, orderBy: { createdAt: "desc" } }),
        ctx.db.blogPost.count(),
      ]);
      return { posts, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  create: publicProcedure
    .input(
      z.object({
        title: z.string(),
        slug: z.string(),
        content: z.string(),
        excerpt: z.string().optional(),
        coverImage: z.string().optional(),
        isPublished: z.boolean().default(false),
        seoTitle: z.string().optional(),
        seoDescription: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const data = { ...input };
      if (input.isPublished) (data as Record<string, unknown>).publishedAt = new Date();
      return ctx.db.blogPost.create({ data });
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          title: z.string().optional(),
          slug: z.string().optional(),
          content: z.string().optional(),
          excerpt: z.string().optional(),
          coverImage: z.string().optional(),
          isPublished: z.boolean().optional(),
          seoTitle: z.string().optional(),
          seoDescription: z.string().optional(),
        }),
      })
    )
    .mutation(async ({ input, ctx }) => {
      const data = { ...input.data };
      if (input.data.isPublished) (data as Record<string, unknown>).publishedAt = new Date();
      return ctx.db.blogPost.update({ where: { id: input.id }, data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.blogPost.delete({ where: { id: input.id } });
    }),
});