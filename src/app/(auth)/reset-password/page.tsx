import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";

export default function ResetPasswordPage() {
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
              d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Đặt lại mật khẩu</h1>
        <p className="text-gray-600 mt-2">
          Nhập mật khẩu mới cho tài khoản của bạn
        </p>
      </div>

      <form className="space-y-5">
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Mật khẩu mới
          </label>
          <Input
            id="password"
            type="password"
            placeholder="Tối thiểu 8 ký tự"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Ít nhất 8 ký tự, bao gồm chữ hoa và số
          </p>
        </div>

        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
            Xác nhận mật khẩu mới
          </label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="Nhập lại mật khẩu mới"
            required
          />
        </div>

        <Button type="submit" className="w-full" size="lg">
          Đặt lại mật khẩu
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