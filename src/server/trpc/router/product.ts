import { z } from "zod";
import { router, publicProcedure } from "../index";
import { productSchema } from "@/lib/validators";

export const productRouter = router({
  list: publicProcedure
    .input(
      z.object({
        page: z.number().default(1),
        limit: z.number().default(20),
        categoryId: z.string().optional(),
        search: z.string().optional(),
        sort: z.enum(["newest", "price-asc", "price-desc", "best-selling"]).default("newest"),
        minPrice: z.number().optional(),
        maxPrice: z.number().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const { page, limit, categoryId, search, sort, minPrice, maxPrice } = input;
      const skip = (page - 1) * limit;

      const where: Record<string, unknown> = { isActive: true };
      if (categoryId) where.categoryId = categoryId;
      if (minPrice !== undefined || maxPrice !== undefined) {
        where.price = {};
        if (minPrice !== undefined) (where.price as Record<string, unknown>).gte = minPrice;
        if (maxPrice !== undefined) (where.price as Record<string, unknown>).lte = maxPrice;
      }

      const orderBy: Record<string, string> = {};
      switch (sort) {
        case "price-asc": orderBy.price = "asc"; break;
        case "price-desc": orderBy.price = "desc"; break;
        case "best-selling": orderBy.salesCount = "desc"; break;
        default: orderBy.createdAt = "desc";
      }

      const [products, total] = await Promise.all([
        ctx.db.product.findMany({
          where,
          orderBy,
          skip,
          take: limit,
          include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
        }),
        ctx.db.product.count({ where }),
      ]);

      return { products, total, page, limit, totalPages: Math.ceil(total / limit) };
    }),

  featured: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.product.findMany({
      where: { isActive: true, isFeatured: true },
      take: 12,
      include: { images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  bestSellers: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.product.findMany({
      where: { isActive: true },
      take: 12,
      include: { images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { salesCount: "desc" },
    });
  }),

  newArrivals: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.product.findMany({
      where: { isActive: true },
      take: 12,
      include: { images: { orderBy: { sortOrder: "asc" } } },
      orderBy: { createdAt: "desc" },
    });
  }),

  bySlug: publicProcedure
    .input(z.object({ slug: z.string() }))
    .query(async ({ input, ctx }) => {
      const product = await ctx.db.product.findUnique({
        where: { slug: input.slug },
        include: {
          images: { orderBy: { sortOrder: "asc" } },
          variants: true,
          category: true,
          reviews: {
            where: { isApproved: true },
            take: 10,
            orderBy: { createdAt: "desc" },
            include: { user: { select: { id: true, name: true, avatar: true } } },
          },
        },
      });
      if (!product) throw new Error("Sản phẩm không tồn tại");
      // Increment view count
      await ctx.db.product.update({ where: { id: product.id }, data: { viewCount: { increment: 1 } } });
      return product;
    }),

  create: publicProcedure
    .input(productSchema)
    .mutation(async ({ input, ctx }) => {
      return ctx.db.product.create({ data: input });
    }),

  update: publicProcedure
    .input(z.object({ id: z.string(), data: productSchema.partial() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.product.update({ where: { id: input.id }, data: input.data });
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return ctx.db.product.update({ where: { id: input.id }, data: { isActive: false } });
    }),
});