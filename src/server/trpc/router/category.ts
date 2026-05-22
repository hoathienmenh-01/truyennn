import { z } from "zod";
import { router, publicProcedure } from "../index";

export const categoryRouter = router({
  tree: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.category.findMany({
      where: { isActive: true },
      include: { children: true },
      orderBy: { sortOrder: "asc" },
    });
  }),

  bySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      return ctx.db.category.findUnique({
        where: { slug: input.slug },
        include: { children: true, parent: true },
      });
    }),

  create: publicProcedure
    .input(z.object({ name: z.string(), slug: z.string(), description: z.string().optional(), parentId: z.string().optional(), image: z.string().optional() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.category.create({ data: input });
    }),

  update: publicProcedure
    .input(z.object({ id: z.string(), data: z.object({ name: z.string().optional(), slug: z.string().optional(), description: z.string().optional(), parentId: z.string().optional(), image: z.string().optional(), isActive: z.boolean().optional() }) }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.category.update({ where: { id: input.id }, data: input.data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.category.update({ where: { id: input.id }, data: { isActive: false } });
    }),
});