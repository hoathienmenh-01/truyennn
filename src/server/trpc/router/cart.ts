import { z } from "zod";
import { router, publicProcedure } from "../index";

export const cartRouter = router({
  get: publicProcedure.query(async ({ ctx }) => {
    // Placeholder: get cart for current user
    return ctx.db.cartItem.findMany({
      include: { product: { include: { images: true } }, variant: true },
    });
  }),

  addItem: publicProcedure
    .input(z.object({ productId: z.string(), variantId: z.string().optional(), quantity: z.number().min(1).default(1) }))
    .mutation(async ({ input, ctx }) => {
      // Placeholder: add to cart for current user
      return ctx.db.cartItem.upsert({
        where: {
          userId_productId_variantId: {
            userId: "placeholder",
            productId: input.productId,
            variantId: input.variantId || "",
          },
        },
        update: { quantity: { increment: input.quantity } },
        create: {
          userId: "placeholder",
          productId: input.productId,
          variantId: input.variantId,
          quantity: input.quantity,
        },
      });
    }),

  updateItem: publicProcedure
    .input(z.object({ id: z.string(), quantity: z.number().min(1) }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.cartItem.update({ where: { id: input.id }, data: { quantity: input.quantity } });
    }),

  removeItem: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.cartItem.delete({ where: { id: input.id } });
    }),

  clear: publicProcedure.mutation(async ({ ctx }) => {
    // Placeholder: clear cart for current user
    return ctx.db.cartItem.deleteMany({ where: { userId: "placeholder" } });
  }),
});