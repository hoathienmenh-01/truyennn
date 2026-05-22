import { z } from "zod";
import { router, publicProcedure } from "../index";

export const notificationRouter = router({
  list: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(20) }))
    .query(async ({ input, ctx }) => {
      const { page, limit } = input;
      const [notifications, total] = await Promise.all([
        ctx.db.notification.findMany({
          where: { userId: "placeholder" },
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: "desc" },
        }),
        ctx.db.notification.count({ where: { userId: "placeholder" } }),
      ]);
      return { notifications, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  unreadCount: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.notification.count({
      where: { userId: "placeholder", isRead: false },
    });
  }),

  markAsRead: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.notification.update({
        where: { id: input.id },
        data: { isRead: true },
      });
    }),

  markAllAsRead: publicProcedure.mutation(async ({ ctx }) => {
    return ctx.db.notification.updateMany({
      where: { userId: "placeholder", isRead: false },
      data: { isRead: true },
    });
  }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.notification.delete({ where: { id: input.id } });
    }),
});