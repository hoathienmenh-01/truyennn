// VNPay payment service
import crypto from "crypto";

interface VNPayConfig {
  tmnCode: string;
  hashSecret: string;
  vnpUrl: string;
  returnUrl: string;
}

function getConfig(): VNPayConfig {
  return {
    tmnCode: process.env.VNPAY_TMN_CODE || "",
    hashSecret: process.env.VNPAY_HASH_SECRET || "",
    vnpUrl: process.env.VNPAY_URL || "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html",
    returnUrl: process.env.VNPAY_RETURN_URL || "",
  };
}

function sortObject(obj: Record<string, string>): Record<string, string> {
  const sorted: Record<string, string> = {};
  Object.keys(obj)
    .sort()
    .forEach((key) => {
      sorted[key] = obj[key];
    });
  return sorted;
}

export function createPaymentUrl(params: {
  orderId: string;
  amount: number;
  orderInfo: string;
  ipAddr: string;
}): string {
  const config = getConfig();
  const date = new Date();
  const createDate = date
    .toISOString()
    .replace(/[-:T.]/g, "")
    .slice(0, 14);

  const vnpParams: Record<string, string> = {
    vnp_Version: "2.1.0",
    vnp_Command: "pay",
    vnp_TmnCode: config.tmnCode,
    vnp_Amount: (params.amount * 100).toString(),
    vnp_CreateDate: createDate,
    vnp_CurrCode: "VND",
    vnp_IpAddr: params.ipAddr,
    vnp_Locale: "vn",
    vnp_OrderInfo: params.orderInfo,
    vnp_OrderType: "other",
    vnp_ReturnUrl: config.returnUrl,
    vnp_TxnRef: params.orderId,
  };

  const sorted = sortObject(vnpParams);
  const signData = new URLSearchParams(sorted).toString();
  const hmac = crypto.createHmac("sha512", config.hashSecret);
  const signed = hmac.update(Buffer.from(signData, "utf-8")).digest("hex");

  return `${config.vnpUrl}?${signData}&vnp_SecureHash=${signed}`;
}

export function verifyReturnUrl(query: Record<string, string>): {
  isValid: boolean;
  orderId: string;
  amount: number;
  responseCode: string;
} {
  const config = getConfig();
  const vnpSecureHash = query["vnp_SecureHash"];
  delete query["vnp_SecureHash"];
  delete query["vnp_SecureHashType"];

  const sorted = sortObject(query);
  const signData = new URLSearchParams(sorted).toString();
  const hmac = crypto.createHmac("sha512", config.hashSecret);
  const signed = hmac.update(Buffer.from(signData, "utf-8")).digest("hex");

  return {
    isValid: signed === vnpSecureHash,
    orderId: query["vnp_TxnRef"] || "",
    amount: parseInt(query["vnp_Amount"] || "0") / 100,
    responseCode: query["vnp_ResponseCode"] || "",
  };
}

export function verifyIpn(query: Record<string, string>): {
  isValid: boolean;
  orderId: string;
  amount: number;
  responseCode: string;
  transactionNo: string;
} {
  const config = getConfig();
  const vnpSecureHash = query["vnp_SecureHash"];
  delete query["vnp_SecureHash"];
  delete query["vnp_SecureHashType"];

  const sorted = sortObject(query);
  const signData = new URLSearchParams(sorted).toString();
  const hmac = crypto.createHmac("sha512", config.hashSecret);
  const signed = hmac.update(Buffer.from(signData, "utf-8")).digest("hex");

  return {
    isValid: signed === vnpSecureHash,
    orderId: query["vnp_TxnRef"] || "",
    amount: parseInt(query["vnp_Amount"] || "0") / 100,
    responseCode: query["vnp_ResponseCode"] || "",
    transactionNo: query["vnp_TransactionNo"] || "",
  };
}