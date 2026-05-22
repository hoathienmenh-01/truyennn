export const SITE_NAME = "BookVerse";
export const SITE_DESCRIPTION =
  "Nền tảng thương mại điện tử sách Việt Nam với trải nghiệm đọc thử AI-powered";
export const SITE_URL =
  process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  MAX_LIMIT: 100,
};

export const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPING",
  "DELIVERED",
  "COMPLETED",
  "CANCELLED",
  "RETURNED",
] as const;

export const PAYMENT_METHODS = [
  "COD",
  "VNPAY",
  "MOMO",
  "STRIPE",
  "BANK_TRANSFER",
] as const;

export const ROLES = ["SUPER_ADMIN", "ADMIN", "STAFF", "CUSTOMER"] as const;

export const UPLOAD = {
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/png", "image/webp"],
  MAX_FILES_PER_PRODUCT: 10,
};

export const RATING = {
  MIN: 1,
  MAX: 5,
};

export const PASSWORD = {
  MIN_LENGTH: 8,
  REQUIRE_UPPERCASE: true,
  REQUIRE_NUMBER: true,
};

export const RATE_LIMIT = {
  LOGIN: { points: 5, duration: 15 * 60 }, // 5 attempts per 15 min
  REGISTER: { points: 3, duration: 60 * 60 }, // 3 per hour
  GLOBAL: { points: 100, duration: 60 }, // 100 per minute
};

export const CACHE_TTL = {
  PRODUCT_LIST: 60,
  CATEGORIES: 300,
  PRODUCT_DETAIL: 30,
  STATIC_PAGES: 3600,
};

export const NAVIGATION = {
  main: [
    { label: "Trang chủ", href: "/" },
    { label: "Sản phẩm", href: "/products" },
    { label: "Danh mục", href: "/categories" },
    { label: "Blog", href: "/blog" },
    { label: "Liên hệ", href: "/contact" },
  ],
  footer: {
    shop: [
      { label: "Sản phẩm mới", href: "/products?sort=newest" },
      { label: "Bán chạy nhất", href: "/products?sort=best-selling" },
      { label: "Khuyến mãi", href: "/products?sort=discount" },
      { label: "Tất cả sản phẩm", href: "/products" },
    ],
    support: [
      { label: "Câu hỏi thường gặp", href: "/faq" },
      { label: "Chính sách vận chuyển", href: "/shipping-policy" },
      { label: "Chính sách đổi trả", href: "/terms" },
      { label: "Liên hệ", href: "/contact" },
    ],
    company: [
      { label: "Về chúng tôi", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Điều khoản sử dụng", href: "/terms" },
      { label: "Chính sách bảo mật", href: "/privacy" },
    ],
  },
};