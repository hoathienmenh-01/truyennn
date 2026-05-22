// Email service using Resend
// In production, replace with actual Resend SDK

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM || "noreply@bookverse.vn";

  if (!apiKey) {
    console.log(`[EMAIL MOCK] To: ${to}, Subject: ${subject}`);
    return true;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({ from, to, subject, html }),
    });

    if (!response.ok) {
      console.error("Email send failed:", await response.text());
      return false;
    }
    return true;
  } catch (error) {
    console.error("Email send error:", error);
    return false;
  }
}

export async function sendWelcomeEmail(email: string, name: string): Promise<void> {
  await sendEmail({
    to: email,
    subject: `Chào mừng ${name} đến với BookVerse!`,
    html: `<h1>Xin chào ${name}!</h1><p>Cảm ơn bạn đã đăng ký tài khoản tại BookVerse.</p>`,
  });
}

export async function sendOrderConfirmation(
  email: string,
  name: string,
  orderNumber: string,
  total: number
): Promise<void> {
  await sendEmail({
    to: email,
    subject: `Xác nhận đơn hàng #${orderNumber}`,
    html: `<h1>Xin chào ${name}!</h1><p>Đơn hàng #${orderNumber} của bạn đã được đặt thành công.</p><p>Tổng tiền: ${total.toLocaleString("vi-VN")}₫</p>`,
  });
}

export async function sendPasswordResetEmail(email: string, token: string): Promise<void> {
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/reset-password?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Đặt lại mật khẩu - BookVerse",
    html: `<h1>Đặt lại mật khẩu</h1><p>Nhấn vào link bên dưới để đặt lại mật khẩu:</p><a href="${resetUrl}">${resetUrl}</a>`,
  });
}

export async function sendVerificationEmail(email: string, token: string): Promise<void> {
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/auth/verify-email?token=${token}`;
  await sendEmail({
    to: email,
    subject: "Xác thực email - BookVerse",
    html: `<h1>Xác thực email</h1><p>Nhấn vào link bên dưới để xác thực email:</p><a href="${verifyUrl}">${verifyUrl}</a>`,
  });
}