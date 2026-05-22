import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function ForgotPasswordPage() {
  return (
    <Card className="p-8">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-8 h-8 text-primary"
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
        <h1 className="text-2xl font-bold text-gray-900">Quên mật khẩu</h1>
        <p className="text-gray-600 mt-2">
          Nhập email của bạn, chúng tôi sẽ gửi link đặt lại mật khẩu
        </p>
      </div>

      <form className="space-y-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="nguyenvana@example.com"
            required
          />
        </div>

        <Button type="submit" className="w-full" size="lg">
          Gửi link đặt lại mật khẩu
        </Button>
      </form>

      <p className="text-center text-sm text-gray-600 mt-6">
        <Link href="/login" className="text-primary font-medium hover:underline">
          ← Quay lại đăng nhập
        </Link>
      </p>
    </Card>
  );
}