import { NextRequest, NextResponse } from "next/server";
import { verifyReturnUrl } from "@/server/services/payment";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const query: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      query[key] = value;
    });

    const result = verifyReturnUrl(query);

    if (!result.isValid) {
      return NextResponse.redirect(
        new URL("/checkout?error=invalid_signature", req.url)
      );
    }

    if (result.responseCode === "00") {
      // Payment successful
      await db.order.update({
        where: { id: result.orderId },
        data: {
          paymentStatus: "PAID",
          paymentId: query["vnp_TransactionNo"] || undefined,
        },
      });

      return NextResponse.redirect(
        new URL(`/checkout/success?orderId=${result.orderId}`, req.url)
      );
    }

    // Payment failed
    return NextResponse.redirect(
      new URL("/checkout?error=payment_failed", req.url)
    );
  } catch (error) {
    console.error("VNPay callback error:", error);
    return NextResponse.redirect(
      new URL("/checkout?error=server_error", req.url)
    );
  }
}