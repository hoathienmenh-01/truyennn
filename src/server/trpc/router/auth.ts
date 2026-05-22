import { z } from "zod";
import { router, publicProcedure } from "../index";
import { registerSchema, loginSchema } from "@/lib/validators";

export const authRouter = router({
  register: publicProcedure
    .input(registerSchema)
    .mutation(async ({ input, ctx }) => {
      // Placeholder: implement actual registration with bcrypt + email verification
      const existing = await ctx.db.user.findUnique({
        where: { email: input.email },
      });
      if (existing) {
        throw new Error("Email đã được sử dụng");
      }
      // Hash password, create user, send verification email
      return { success: true, message: "Đăng ký thành công. Vui lòng kiểm tra email." };
    }),

  login: publicProcedure
    .input(loginSchema)
    .mutation(async ({ input, ctx }) => {
      // Placeholder: implement actual login with password verification
      const user = await ctx.db.user.findUnique({
        where: { email: input.email },
      });
      if (!user) {
        throw new Error("Email hoặc mật khẩu không đúng");
      }
      return { success: true, user: { id: user.id, email: user.email, name: user.name } };
    }),

  me: publicProcedure.query(async ({ ctx }) => {
    // Placeholder: get current user from session
    return ctx.user;
  }),
});