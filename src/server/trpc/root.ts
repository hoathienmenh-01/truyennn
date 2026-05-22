import { router } from "./index";
import { authRouter } from "./router/auth";
import { productRouter } from "./router/product";
import { categoryRouter } from "./router/category";
import { cartRouter } from "./router/cart";
import { orderRouter } from "./router/order";
import { addressRouter } from "./router/address";
import { reviewRouter } from "./router/review";
import { wishlistRouter } from "./router/wishlist";
import { couponRouter } from "./router/coupon";
import { adminRouter } from "./router/admin";
import { bannerRouter } from "./router/banner";
import { blogRouter } from "./router/blog";
import { notificationRouter } from "./router/notification";

export const appRouter = router({
  auth: authRouter,
  product: productRouter,
  category: categoryRouter,
  cart: cartRouter,
  order: orderRouter,
  address: addressRouter,
  review: reviewRouter,
  wishlist: wishlistRouter,
  coupon: couponRouter,
  admin: adminRouter,
  banner: bannerRouter,
  blog: blogRouter,
  notification: notificationRouter,
});

export type AppRouter = typeof appRouter;