import { z } from "zod";
import { router, publicProcedure } from "../index";

export const adminRouter = router({
  dashboard: publicProcedure.query(async ({ ctx }) => {
    const [totalOrders, totalRevenue, totalCustomers, totalProducts, recentOrders] = await Promise.all([
      ctx.db.order.count(),
      ctx.db.order.aggregate({ _sum: { total: true }, where: { status: { in: ["DELIVERED", "COMPLETED"] } } }),
      ctx.db.user.count({ where: { role: "CUSTOMER" } }),
      ctx.db.product.count({ where: { isActive: true } }),
      ctx.db.order.findMany({ take: 10, orderBy: { createdAt: "desc" }, include: { user: { select: { name: true } } } }),
    ]);
    return {
      totalOrders,
      totalRevenue: totalRevenue._sum.total || 0,
      totalCustomers,
      totalProducts,
      recentOrders,
    };
  }),

  chartData: publicProcedure
    .input(z.object({ days: z.number().default(30) }))
    .query(async ({ input, ctx }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - input.days);
      const orders = await ctx.db.order.findMany({
        where: { createdAt: { gte: startDate }, status: { in: ["DELIVERED", "COMPLETED"] } },
        select: { total: true, createdAt: true },
        orderBy: { createdAt: "asc" },
      });
      const grouped: Record<string, number> = {};
      orders.forEach((o) => {
        const day = o.createdAt.toISOString().split("T")[0];
        grouped[day] = (grouped[day] || 0) + Number(o.total);
      });
      return Object.entries(grouped).map(([date, revenue]) => ({ date, revenue }));
    }),

  orders: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(20), status: z.string().optional(), search: z.string().optional() }))
    .query(async ({ input, ctx }) => {
      const { page, limit, status, search } = input;
      const where: Record<string, unknown> = {};
      if (status) where.status = status;
      if (search) where.orderNumber = { contains: search };
      const [orders, total] = await Promise.all([
        ctx.db.order.findMany({
          where,
          skip: (page - 1) * limit,
          take: limit,
          orderBy: { createdAt: "desc" },
          include: { user: { select: { name: true, email: true } } },
        }),
        ctx.db.order.count({ where }),
      ]);
      return { orders, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  updateOrderStatus: publicProcedure
    .input(z.object({ id: z.string(), status: z.string() }))
    .mutation(async ({ input, ctx }) => {
      const data: Record<string, unknown> = { status: input.status };
      if (input.status === "DELIVERED") data.deliveredAt = new Date();
      if (input.status === "CANCELLED") data.cancelledAt = new Date();
      return ctx.db.order.update({ where: { id: input.id }, data });
    }),

  customers: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(20), search: z.string().optional() }))
    .query(async ({ input, ctx }) => {
      const { page, limit, search } = input;
      const where: Record<string, unknown> = { role: "CUSTOMER" };
      if (search) where.OR = [{ name: { contains: search } }, { email: { contains: search } }];
      const [customers, total] = await Promise.all([
        ctx.db.user.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { createdAt: "desc" } }),
        ctx.db.user.count({ where }),
      ]);
      return { customers, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  customerDetail: publicProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ input, ctx }) => {
      const customer = await ctx.db.user.findUnique({
        where: { id: input.id },
        include: { orders: { take: 20, orderBy: { createdAt: "desc" } }, addresses: true },
      });
      return customer;
    }),

  updateCustomer: publicProcedure
    .input(z.object({ id: z.string(), data: z.object({ role: z.string().optional(), isActive: z.boolean().optional() }) }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.user.update({ where: { id: input.id }, data: input.data });
    }),

  reports: {
    sales: publicProcedure
      .input(z.object({ startDate: z.date(), endDate: z.date() }))
      .query(async ({ input, ctx }) => {
        const orders = await ctx.db.order.findMany({
          where: { createdAt: { gte: input.startDate, lte: input.endDate }, status: { in: ["DELIVERED", "COMPLETED"] } },
          select: { total: true, createdAt: true, status: true },
        });
        const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);
        return { orders, totalRevenue, count: orders.length };
      }),

    inventory: publicProcedure.query(async ({ ctx }) => {
      return ctx.db.product.findMany({
        where: { stock: { lte: ctx.db.product.fields.lowStockThreshold } },
        select: { id: true, name: true, sku: true, stock: true, lowStockThreshold: true },
        orderBy: { stock: "asc" },
      });
    }),
  },

  settings: publicProcedure.query(async ({ ctx }) => {
    const settings = await ctx.db.siteSetting.findMany();
    return Object.fromEntries(settings.map((s) => [s.key, s.value]));
  }),

  updateSettings: publicProcedure
    .input(z.record(z.string()))
    .mutation(async ({ input, ctx }) => {
      for (const [key, value] of Object.entries(input)) {
        await ctx.db.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
      }
      return { success: true };
    }),

  auditLog: publicProcedure
    .input(z.object({ page: z.number().default(1), limit: z.number().default(50), entity: z.string().optional() }))
    .query(async ({ input, ctx }) => {
      const { page, limit, entity } = input;
      const where: Record<string, unknown> = {};
      if (entity) where.entity = entity;
      const [logs, total] = await Promise.all([
        ctx.db.auditLog.findMany({ where, skip: (page - 1) * limit, take: limit, orderBy: { createdAt: "desc" } }),
        ctx.db.auditLog.count({ where }),
      ]);
      return { logs, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),
});