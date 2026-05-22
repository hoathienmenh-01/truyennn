import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const reviews = [
  {
    id: "1",
    productName: "Đắc Nhân Tâm",
    productSlug: "dac-nhan-tam",
    productImage: "https://placehold.co/80x80?text=Book",
    rating: 5,
    title: "Sách rất hay và bổ ích",
    comment: "Đây là một cuốn sách tuyệt vời giúp tôi cải thiện kỹ năng giao tiếp và xây dựng mối quan hệ. Rất đáng đọc!",
    date: "15/05/2024",
    isApproved: true,
  },
  {
    id: "2",
    productName: "Nhà Giả Kim",
    productSlug: "nha-gia-kim",
    productImage: "https://placehold.co/80x80?text=Book",
    rating: 4,
    title: "Truyền cảm hứng",
    comment: "Câu chuyện đầy cảm hứng về hành trình theo đuổi ước mơ. Dịch thuật tốt, dễ đọc.",
    date: "10/05/2024",
    isApproved: true,
  },
  {
    id: "3",
    productName: "Tư Duy Nhanh Và Chậm",
    productSlug: "tu-duy-nhanh-va-cham",
    productImage: "https://placehold.co/80x80?text=Book",
    rating: 3,
    title: "Hơi khó đọc",
    comment: "Nội dung sâu sắc nhưng cách viết hơi hàn lâm, cần thời gian để nghiền ngẫm.",
    date: "05/05/2024",
    isApproved: false,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-yellow-400" : "text-gray-300"}`}
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Đánh giá của tôi</h1>
        <p className="text-gray-600 mt-1">{reviews.length} đánh giá</p>
      </div>

      {reviews.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Chưa có đánh giá nào</h3>
          <p className="text-gray-500 mb-6">Đánh giá sản phẩm bạn đã mua để chia sẻ trải nghiệm với mọi người.</p>
          <Link href="/account/orders">
            <Button>Xem đơn hàng của tôi</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id} className="p-5">
              <div className="flex gap-4">
                <Link href={`/products/${review.productSlug}`}>
                  <img
                    src={review.productImage}
                    alt={review.productName}
                    className="w-16 h-16 rounded-lg object-cover bg-gray-100 flex-shrink-0"
                  />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/products/${review.productSlug}`}
                        className="font-semibold text-gray-900 hover:text-primary transition-colors"
                      >
                        {review.productName}
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                    </div>
                    {!review.isApproved && (
                      <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full flex-shrink-0">
                        Chờ duyệt
                      </span>
                    )}
                  </div>
                  {review.title && (
                    <h4 className="font-medium text-gray-900 mt-2">{review.title}</h4>
                  )}
                  {review.comment && (
                    <p className="text-sm text-gray-600 mt-1 line-clamp-3">{review.comment}</p>
                  )}
                  <div className="flex gap-2 mt-3">
                    <Button variant="outline" size="sm">
                      Chỉnh sửa
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600">
                      Xóa
                    </Button>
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