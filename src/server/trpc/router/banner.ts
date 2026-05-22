import { z } from "zod";
import { router, publicProcedure } from "../index";

export const bannerRouter = router({
  list: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.banner.findMany({ orderBy: { sortOrder: "asc" } });
  }),

  active: publicProcedure.query(async ({ ctx }) => {
    const now = new Date();
    return ctx.db.banner.findMany({
      where: {
        isActive: true,
        OR: [{ startDate: null }, { startDate: { lte: now } }],
        AND: [{ OR: [{ endDate: null }, { endDate: { gte: now } }] }],
      },
      orderBy: { sortOrder: "asc" },
    });
  }),

  create: publicProcedure
    .input(
      z.object({
        title: z.string(),
        subtitle: z.string().optional(),
        image: z.string(),
        link: z.string().optional(),
        position: z.string().default("home"),
        sortOrder: z.number().default(0),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return ctx.db.banner.create({ data: input });
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        data: z.object({
          title: z.string().optional(),
          subtitle: z.string().optional(),
          image: z.string().optional(),
          link: z.string().optional(),
          position: z.string().optional(),
          sortOrder: z.number().optional(),
          isActive: z.boolean().optional(),
          startDate: z.date().optional(),
          endDate: z.date().optional(),
        }),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return ctx.db.banner.update({ where: { id: input.id }, data: input.data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.banner.delete({ where: { id: input.id } });
    }),
});