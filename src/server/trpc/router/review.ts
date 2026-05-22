import { z } from "zod";
import { router, publicProcedure } from "../index";

export const reviewRouter = router({
  list: publicProcedure
    .input(z.object({ productId: z.string(), page: z.number().default(1), limit: z.number().default(10) }))
    .query(async ({ input, ctx }) => {
      const { productId, page, limit } = input;
      const where = { productId, isApproved: true };
      const [reviews, total] = await Promise.all([
        ctx.db.review.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: "desc" },
          include: { user: { select: { id: true, name: true, avatar: true } } },
        }),
        ctx.db.review.count({ where }),
      ]);
      return { reviews, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  create: publicProcedure
    .input(z.object({ productId: z.string(), rating: z.number().min(1).max(5), title: z.string().optional(), comment: z.string().optional(), images: z.array(z.string()).optional() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.review.create({
        data: { ...input, userId: "placeholder", isApproved: false },
      });
    }),

  update: publicProcedure
    .input(z.object({ id: z.string(), data: z.object({ rating: z.number().min(1).max(5).optional(), title: z.string().optional(), comment: z.string().optional(), images: z.array(z.string()).optional() }) }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.review.update({ where: { id: input.id }, data: input.data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.review.delete({ where: { id: input.id } });
    }),
});