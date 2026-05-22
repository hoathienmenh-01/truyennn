import { formatDate } from "@/lib/utils";

interface Review {
  id: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  comment?: string;
  images?: string[];
  createdAt: string;
}

interface ProductReviewsProps {
  reviews: Review[];
  avgRating?: number;
  reviewCount?: number;
}

export function ProductReviews({ reviews, avgRating, reviewCount }: ProductReviewsProps) {
  if (!reviews.length) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Chưa có đánh giá nào cho sản phẩm này.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {avgRating && (
        <div className="flex items-center gap-4 pb-4 border-b border-gray-200">
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-900">{avgRating.toFixed(1)}</p>
            <div className="flex text-yellow-400 text-sm">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i}>{i < Math.round(avgRating) ? "★" : "☆"}</span>
              ))}
            </div>
            {reviewCount && <p className="text-xs text-gray-500 mt-1">{reviewCount} đánh giá</p>}
          </div>
        </div>
      )}

      <div className="space-y-4">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-100 pb-4 last:border-0">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
                {review.userAvatar ? (
                  <img src={review.userAvatar} alt={review.userName} className="w-full h-full rounded-full object-cover" />
                ) : (
                  review.userName.charAt(0).toUpperCase()
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{review.userName}</p>
                <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
              </div>
              <div className="ml-auto flex text-yellow-400 text-sm">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i}>{i < review.rating ? "★" : "☆"}</span>
                ))}
              </div>
            </div>
            {review.title && <p className="text-sm font-semibold text-gray-900 mb-1">{review.title}</p>}
            {review.comment && <p className="text-sm text-gray-600">{review.comment}</p>}
            {review.images && review.images.length > 0 && (
              <div className="flex gap-2 mt-2">
                {review.images.map((img, i) => (
                  <img key={i} src={img} alt={`Review image ${i + 1}`} className="w-16 h-16 rounded-md object-cover" />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}