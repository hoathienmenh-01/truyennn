import Link from "next/link";
import { siteConfig } from "@/config/site";

const footerLinks = {
  shop: {
    title: "Mua sắm",
    links: [
      { href: "/products", label: "Tất cả sản phẩm" },
      { href: "/categories", label: "Danh mục" },
      { href: "/products?sort=newest", label: "Hàng mới" },
      { href: "/products?sort=best-selling", label: "Bán chạy" },
      { href: "/products?sort=discount", label: "Giảm giá" },
    ],
  },
  support: {
    title: "Hỗ trợ",
    links: [
      { href: "/contact", label: "Liên hệ" },
      { href: "/faq", label: "FAQ" },
      { href: "/shipping-policy", label: "Chính sách vận chuyển" },
      { href: "/terms", label: "Điều khoản sử dụng" },
      { href: "/privacy", label: "Chính sách bảo mật" },
    ],
  },
  company: {
    title: "Công ty",
    links: [
      { href: "/about", label: "Giới thiệu" },
      { href: "/blog", label: "Blog" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold text-sm">
                {siteConfig.name.charAt(0)}
              </div>
              <span className="text-lg font-bold text-text-primary">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 text-sm text-text-secondary">
              {siteConfig.description}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <p className="text-sm text-text-secondary">
                Hotline:{" "}
                <span className="font-medium text-text-primary">
                  1900 1234
                </span>
              </p>
            </div>
            <p className="mt-1 text-sm text-text-secondary">
              Email: {siteConfig.contact.email}
            </p>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-sm font-semibold text-text-primary">
                {section.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-10 border-t border-border pt-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-text-secondary">
              &copy; {new Date().getFullYear()} {siteConfig.name}. Tất cả quyền
              được bảo lưu.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm text-text-secondary">
                Chấp nhận thanh toán:
              </span>
              <div className="flex items-center gap-2 text-xs text-text-secondary">
                <span className="rounded border border-border px-2 py-1">
                  COD
                </span>
                <span className="rounded border border-border px-2 py-1">
                  VNPay
                </span>
                <span className="rounded border border-border px-2 py-1">
                  MoMo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}