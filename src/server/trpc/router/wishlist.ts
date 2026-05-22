import { z } from "zod";
import { router, publicProcedure } from "../index";

export const wishlistRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.wishlistItem.findMany({
      where: { userId: "placeholder" },
      include: { product: { include: { images: true } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  add: publicProcedure
    .input(z.object({ productId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.wishlistItem.upsert({
        where: { userId_productId: { userId: "placeholder", productId: input.productId } },
        update: {},
        create: { userId: "placeholder", productId: input.productId },
      });
    }),

  remove: publicProcedure
    .input(z.object({ productId: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.wishlistItem.delete({
        where: { userId_productId: { userId: "placeholder", productId: input.productId } },
      });
    }),

  isWishlisted: publicProcedure
    .input(z.object({ productId: z.string() }))
    .query(async ({ input, ctx }) => {
      const item = await ctx.db.wishlistItem.findUnique({
        where: { userId_productId: { userId: "placeholder", productId: input.productId } },
      });
      return !!item;
    }),
});