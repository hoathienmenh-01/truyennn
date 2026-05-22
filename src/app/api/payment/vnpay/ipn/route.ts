import { NextRequest, NextResponse } from "next/server";
import { verifyReturnUrl } from "@/server/services/payment";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = verifyReturnUrl(body);

    if (!result.isValid) {
      return NextResponse.json(
        { RspCode: "97", Message: "Invalid signature" },
        { status: 200 }
      );
    }

    if (result.responseCode === "00") {
      await db.order.update({
        where: { id: result.orderId },
        data: {
          paymentStatus: "PAID",
          paymentId: body["vnp_TransactionNo"] || undefined,
        },
      });

      return NextResponse.json(
        { RspCode: "00", Message: "Confirm Success" },
        { status: 200 }
      );
    }

    return NextResponse.json(
      { RspCode: "00", Message: "Confirm Success" },
      { status: 200 }
    );
  } catch (error) {
    console.error("VNPay IPN error:", error);
    return NextResponse.json(
      { RspCode: "99", Message: "Unknown error" },
      { status: 200 }
    );
  }
}