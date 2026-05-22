import { NextRequest, NextResponse } from "next/server";
import { createPaymentUrl } from "@/server/services/payment";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, amount, orderInfo } = body;

    if (!orderId || !amount) {
      return NextResponse.json(
        { error: "Thiếu thông tin đơn hàng" },
        { status: 400 }
      );
    }

    const ipAddr =
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";

    const paymentUrl = createPaymentUrl({
      orderId,
      amount,
      orderInfo: orderInfo || `Thanh toan don hang ${orderId}`,
      ipAddr,
    });

    return NextResponse.json({ paymentUrl });
  } catch (error) {
    console.error("VNPay create error:", error);
    return NextResponse.json(
      { error: "Lỗi tạo thanh toán" },
      { status: 500 }
    );
  }
}