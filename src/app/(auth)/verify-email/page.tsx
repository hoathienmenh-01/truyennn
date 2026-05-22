import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export default function VerifyEmailPage() {
  return (
    <Card className="p-8 text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg
          className="w-8 h-8 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Xác thực email của bạn
      </h1>
      <p className="text-gray-600 mb-6">
        Chúng tôi đã gửi một email xác thực đến địa chỉ email của bạn. Vui lòng
        kiểm tra hộp thư đến (và thư mục spam) và nhấp vào link xác thực để
        kích hoạt tài khoản.
      </p>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="text-sm text-gray-600">
          Không nhận được email? Kiểm tra thư mục spam hoặc{" "}
          <button className="text-primary font-medium hover:underline">
            gửi lại email xác thực
          </button>
        </p>
      </div>

      <div className="space-y-3">
        <Link href="/login">
          <Button className="w-full" size="lg">
            Đi đến đăng nhập
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline" className="w-full" size="lg">
            Về trang chủ
          </Button>
        </Link>
      </div>
    </Card>
  );
}