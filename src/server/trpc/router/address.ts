import { z } from "zod";
import { router, publicProcedure } from "../index";

export const addressRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.address.findMany({
      where: { userId: "placeholder" },
      orderBy: { createdAt: "desc" },
    });
  }),

  create: publicProcedure
    .input(
      z.object({
        name: z.string(),
        phone: z.string(),
        province: z.string(),
        district: z.string(),
        ward: z.string(),
        street: z.string(),
        isDefault: z.boolean().default(false),
        label: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      if (input.isDefault) {
        await ctx.db.address.updateMany({
          where: { userId: "placeholder" },
          data: { isDefault: false },
        });
      }
      return ctx.db.address.create({
        data: { ...input, userId: "placeholder" },
      });
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          name: z.string().optional(),
          phone: z.string().optional(),
          province: z.string().optional(),
          district: z.string().optional(),
          ward: z.string().optional(),
          street: z.string().optional(),
          isDefault: z.boolean().optional(),
          label: z.string().optional(),
        }),
      })
    )
    .mutation(async ({ input, ctx }) => {
      if (input.data.isDefault) {
        await ctx.db.address.updateMany({
          where: { userId: "placeholder" },
          data: { isDefault: false },
        });
      }
      return ctx.db.address.update({
        where: { id: input.id },
        data: input.data,
      });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.address.delete({ where: { id: input.id } });
    }),

  setDefault: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      await ctx.db.address.updateMany({
        where: { userId: "placeholder" },
        data: { isDefault: false },
      });
      return ctx.db.address.update({
        where: { id: input.id },
        data: { isDefault: true },
      });
    }),
});