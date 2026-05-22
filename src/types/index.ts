import type { Role, OrderStatus, PaymentMethod, PaymentStatus, DiscountType, NotificationType } from "@prisma/client";

// ─── User ───
export interface UserProfile {
  id: string;
  email: string;
  phone: string | null;
  name: string;
  avatar: string | null;
  role: Role;
  emailVerified: Date | null;
  isActive: boolean;
  loyaltyPoints: number;
  createdAt: Date;
}

// ─── Product ───
export interface ProductListItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  price: number;
  compareAtPrice: number | null;
  stock: number;
  images: { url: string; alt: string | null }[];
  category: { id: string; name: string; slug: string };
  avgRating: number | null;
  reviewCount: number;
  salesCount: number;
  isFeatured: boolean;
  createdAt: Date;
}

export interface ProductDetail extends ProductListItem {
  description: string | null;
  sku: string | null;
  barcode: string | null;
  weight: number | null;
  lowStockThreshold: number;
  variants: ProductVariantItem[];
  tags: { id: string; name: string; slug: string }[];
  seoTitle: string | null;
  seoDescription: string | null;
  viewCount: number;
}

export interface ProductVariantItem {
  id: string;
  name: string;
  sku: string | null;
  price: number;
  stock: number;
  attributes: Record<string, string> | null;
}

// ─── Category ───
export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: string | null;
  sortOrder: number;
  isActive: boolean;
  children?: CategoryItem[];
  _count?: { products: number };
}

// ─── Cart ───
export interface CartItemData {
  id: string;
  productId: string;
  variantId: string | null;
  quantity: number;
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    images: { url: string; alt: string | null }[];
    stock: number;
  };
  variant: {
    id: string;
    name: string;
    price: number;
    stock: number;
  } | null;
}

// ─── Order ───
export interface OrderListItem {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  total: number;
  items: { productName: string; quantity: number; price: number }[];
  createdAt: Date;
}

export interface OrderDetail extends OrderListItem {
  userId: string;
  user: { name: string; email: string };
  subtotal: number;
  shippingFee: number;
  discount: number;
  tax: number;
  shippingAddress: AddressData;
  billingAddress: AddressData | null;
  coupon: { code: string; discountType: DiscountType; discountValue: number } | null;
  notes: string | null;
  trackingNumber: string | null;
  shippingProvider: string | null;
  deliveredAt: Date | null;
  cancelledAt: Date | null;
  cancelReason: string | null;
  items: OrderItemData[];
  updatedAt: Date;
}

export interface OrderItemData {
  id: string;
  productId: string;
  productName: string;
  variantName: string | null;
  price: number;
  quantity: number;
  total: number;
  product: { slug: string; images: { url: string }[] };
}

// ─── Address ───
export interface AddressData {
  id: string;
  name: string;
  phone: string;
  province: string;
  district: string;
  ward: string;
  street: string;
  isDefault: boolean;
  label: string | null;
}

// ─── Review ───
export interface ReviewData {
  id: string;
  rating: number;
  title: string | null;
  comment: string | null;
  images: string[];
  isApproved: boolean;
  createdAt: Date;
  user: { id: string; name: string; avatar: string | null };
}

// ─── Coupon ───
export interface CouponData {
  id: string;
  code: string;
  description: string | null;
  discountType: DiscountType;
  discountValue: number;
  minOrderValue: number | null;
  maxDiscount: number | null;
  usageLimit: number | null;
  usedCount: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
}

// ─── Blog ───
export interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string | null;
  coverImage: string | null;
  isPublished: boolean;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
  createdAt: Date;
}

// ─── Banner ───
export interface BannerData {
  id: string;
  title: string;
  subtitle: string | null;
  image: string;
  link: string | null;
  position: string;
  sortOrder: number;
  isActive: boolean;
  startDate: Date | null;
  endDate: Date | null;
}

// ─── Dashboard ───
export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  revenueGrowth: number;
  orderGrowth: number;
  customerGrowth: number;
  recentOrders: OrderListItem[];
  revenueChart: { date: string; revenue: number; orders: number }[];
  topProducts: { id: string; name: string; sales: number; revenue: number }[];
}

// ─── Pagination ───
export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ─── API Response ───
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ─── Notification ───
export interface NotificationData {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
  link: string | null;
  createdAt: Date;
}

// ─── Audit Log ───
export interface AuditLogData {
  id: string;
  userId: string | null;
  action: string;
  entity: string;
  entityId: string | null;
  details: Record<string, unknown> | null;
  ipAddress: string | null;
  createdAt: Date;
  user?: { name: string; email: string } | null;
}