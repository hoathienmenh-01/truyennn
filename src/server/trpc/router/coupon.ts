import { z } from "zod";
import { router, publicProcedure } from "../index";

export const couponRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.coupon.findMany({ orderBy: { createdAt: "desc" } });
  }),

  validate: publicProcedure
    .input(z.object({ code: z.string(), orderTotal: z.number() }))
    .query(async ({ input, ctx }) => {
      const coupon = await ctx.db.coupon.findUnique({ where: { code: input.code } });
      if (!coupon) throw new Error("Mã giảm giá không tồn tại");
      if (!coupon.isActive) throw new Error("Mã giảm giá đã hết hiệu lực");
      if (new Date() < coupon.startDate) throw new Error("Mã giảm giá chưa có hiệu lực");
      if (new Date() > coupon.endDate) throw new Error("Mã giảm giá đã hết hạn");
      if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) throw new Error("Mã giảm giá đã hết lượt sử dụng");
      if (coupon.minOrderValue && input.orderTotal < Number(coupon.minOrderValue)) throw new Error(`Đơn hàng tối thiểu ${coupon.minOrderValue}đ`);
      let discount = 0;
      if (coupon.discountType === "PERCENTAGE") {
        discount = (input.orderTotal * Number(coupon.discountValue)) / 100;
        if (coupon.maxDiscount) discount = Math.min(discount, Number(coupon.maxDiscount));
      } else {
        discount = Number(coupon.discountValue);
      }
      return { valid: true, discount, coupon };
    }),

  create: publicProcedure
    .input(
      z.object({
        code: z.string(),
        description: z.string().optional(),
        discountType: z.enum(["PERCENTAGE", "FIXED"]),
        discountValue: z.number(),
        minOrderValue: z.number().optional(),
        maxDiscount: z.number().optional(),
        usageLimit: z.number().optional(),
        startDate: z.date(),
        endDate: z.date(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return ctx.db.coupon.create({ data: input });
    }),

  update: publicProcedure
    .input(z.object({ id: z.string(), data: z.object({ isActive: z.boolean().optional(), description: z.string().optional(), usageLimit: z.number().optional(), startDate: z.date().optional(), endDate: z.date().optional() }) }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.coupon.update({ where: { id: input.id }, data: input.data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.coupon.delete({ where: { id: input.id } });
    }),
});