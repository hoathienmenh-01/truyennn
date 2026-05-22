import { z } from "zod";
import { router, publicProcedure } from "../index";

export const orderRouter = router({
  list: publicProcedure
    .input(
      z.object({
        page: z.number().default(1),
        limit: z.number().default(10),
        status: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const { page, limit, status } = input;
      const where: Record<string, unknown> = { userId: "placeholder" };
      if (status) where.status = status;
      const [orders, total] = await Promise.all([
        ctx.db.order.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: "desc" },
          include: { items: true },
        }),
        ctx.db.order.count({ where }),
      ]);
      return { orders, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  byId: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      return ctx.db.order.findUnique({
        where: { id: input.id },
        include: { items: { include: { product: true } }, coupon: true },
      });
    }),

  create: publicProcedure
    .input(
      z.object({
        shippingAddress: z.any(),
        paymentMethod: z.string(),
        couponCode: z.string().optional(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      // Placeholder: create order from cart
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      return ctx.db.order.create({
        data: {
          orderNumber,
          userId: "placeholder",
          status: "PENDING",
          paymentMethod: input.paymentMethod as any,
          paymentStatus: "PENDING",
          subtotal: 0,
          shippingFee: 0,
          discount: 0,
          tax: 0,
          total: 0,
          shippingAddress: input.shippingAddress,
          notes: input.notes,
        },
      });
    }),

  cancel: publicProcedure
    .input(z.object({ id: z.string(), reason: z.string().optional() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.order.update({
        where: { id: input.id },
        data: { status: "CANCELLED", cancelledAt: new Date(), cancelReason: input.reason },
      });
    }),
});