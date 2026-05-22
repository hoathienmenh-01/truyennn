import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const notifications = [
  {
    id: "1",
    title: "Đơn hàng đã giao thành công",
    message: "Đơn hàng ORD-20240520-0001 của bạn đã được giao thành công. Cảm ơn bạn đã mua sắm!",
    type: "ORDER" as const,
    isRead: false,
    date: "21/05/2024 09:15",
    link: "/account/orders/ORD-20240520-0001",
  },
  {
    id: "2",
    title: "Đơn hàng đang được giao",
    message: "Đơn hàng ORD-20240520-0001 đang trên đường giao đến bạn. Shipper sẽ liên hệ trước khi giao.",
    type: "ORDER" as const,
    isRead: true,
    date: "20/05/2024 16:00",
    link: "/account/orders/ORD-20240520-0001",
  },
  {
    id: "3",
    title: "Khuyến mãi mới!",
    message: "Giảm 20% tất cả sách văn học từ ngày 20/05 đến 30/05. Đừng bỏ lỡ!",
    type: "PROMOTION" as const,
    isRead: true,
    date: "20/05/2024 10:00",
    link: "/products?category=van-hoc",
  },
  {
    id: "4",
    title: "Đánh giá của bạn đã được duyệt",
    message: "Đánh giá cho sản phẩm \"Đắc Nhân Tâm\" đã được phê duyệt và hiển thị công khai.",
    type: "REVIEW" as const,
    isRead: false,
    date: "19/05/2024 14:30",
    link: "/products/dac-nhan-tam",
  },
  {
    id: "5",
    title: "Chào mừng đến với BookVerse!",
    message: "Cảm ơn bạn đã đăng ký tài khoản. Khám phá hàng ngàn đầu sách hấp dẫn ngay hôm nay!",
    type: "SYSTEM" as const,
    isRead: true,
    date: "15/05/2024 08:00",
    link: "/products",
  },
];

const typeIcons: Record<string, { icon: string; bg: string }> = {
  ORDER: { icon: "📦", bg: "bg-blue-100" },
  PROMOTION: { icon: "🎉", bg: "bg-orange-100" },
  REVIEW: { icon: "⭐", bg: "bg-yellow-100" },
  SYSTEM: { icon: "🔔", bg: "bg-green-100" },
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Thông báo</h1>
          <p className="text-gray-600 mt-1">
            {notifications.filter((n) => !n.isRead).length} thông báo chưa đọc
          </p>
        </div>
        <Button variant="outline" size="sm">
          Đánh dấu tất cả đã đọc
        </Button>
      </div>

      {notifications.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Không có thông báo nào</h3>
          <p className="text-gray-500">Bạn sẽ nhận được thông báo về đơn hàng, khuyến mãi và nhiều hơn nữa.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-4 transition-colors hover:bg-gray-50 ${
                !notification.isRead ? "border-l-4 border-l-primary bg-primary/5" : ""
              }`}
            >
              <div className="flex gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-lg ${
                    typeIcons[notification.type]?.bg || "bg-gray-100"
                  }`}
                >
                  {typeIcons[notification.type]?.icon || "🔔"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3
                      className={`font-semibold ${
                        !notification.isRead ? "text-gray-900" : "text-gray-700"
                      }`}
                    >
                      {notification.title}
                    </h3>
                    {!notification.isRead && (
                      <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                    {notification.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-400">{notification.date}</span>
                    <a
                      href={notification.link}
                      className="text-xs text-primary hover:underline font-medium"
                    >
                      Xem chi tiết →
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}