import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Danh mục sản phẩm | BookVerse',
  description: 'Khám phá tất cả danh mục sách tại BookVerse',
}

const categories = [
  { id: '1', name: 'Văn học Việt Nam', slug: 'van-hoc-viet-nam', count: 120, children: [
    { id: '1-1', name: 'Tiểu thuyết', slug: 'tieu-thuyet', count: 45 },
    { id: '1-2', name: 'Truyện ngắn', slug: 'truyen-ngan', count: 35 },
    { id: '1-3', name: 'Thơ', slug: 'tho', count: 40 },
  ]},
  { id: '2', name: 'Văn học nước ngoài', slug: 'van-hoc-nuoc-ngoai', count: 200, children: [
    { id: '2-1', name: 'Tiểu thuyết kinh điển', slug: 'tieu-thuyet-kinh-dien', count: 60 },
    { id: '2-2', name: 'Trinh thám', slug: 'trinh-tham', count: 50 },
    { id: '2-3', name: 'Khoa học viễn tưởng', slug: 'khoa-hoc-vien-tuong', count: 45 },
    { id: '2-4', name: 'Lãng mạn', slug: 'lang-man', count: 45 },
  ]},
  { id: '3', name: 'Kinh tế - Kinh doanh', slug: 'kinh-te-kinh-doanh', count: 85, children: [
    { id: '3-1', name: 'Khởi nghiệp', slug: 'khoi-nghiep', count: 25 },
    { id: '3-2', name: 'Marketing', slug: 'marketing', count: 30 },
    { id: '3-3', name: 'Tài chính cá nhân', slug: 'tai-chinh-ca-nhan', count: 30 },
  ]},
  { id: '4', name: 'Khoa học - Công nghệ', slug: 'khoa-hoc-cong-nghe', count: 70, children: [
    { id: '4-1', name: 'Lập trình', slug: 'lap-trinh', count: 25 },
    { id: '4-2', name: 'AI & Machine Learning', slug: 'ai-machine-learning', count: 20 },
    { id: '4-3', name: 'Khoa học tự nhiên', slug: 'khoa-hoc-tu-nhien', count: 25 },
  ]},
  { id: '5', name: 'Tâm lý - Kỹ năng sống', slug: 'tam-ly-ky-nang-song', count: 95, children: [
    { id: '5-1', name: 'Phát triển bản thân', slug: 'phat-trien-ban-than', count: 40 },
    { id: '5-2', name: 'Tâm lý học', slug: 'tam-ly-hoc', count: 30 },
    { id: '5-3', name: 'Giao tiếp', slug: 'giao-tiep', count: 25 },
  ]},
  { id: '6', name: 'Thiếu nhi', slug: 'thieu-nhi', count: 60, children: [
    { id: '6-1', name: 'Truyện tranh', slug: 'truyen-tranh', count: 25 },
    { id: '6-2', name: 'Sách giáo dục', slug: 'sach-giao-duc', count: 20 },
    { id: '6-3', name: 'Truyện cổ tích', slug: 'truyen-co-tich', count: 15 },
  ]},
]

export default function CategoriesPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Danh mục sản phẩm</span>
        </nav>

        <h1 className="text-3xl font-heading font-bold text-foreground mb-8">
          Danh mục sản phẩm
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-md transition-shadow"
            >
              <a
                href={`/categories/${category.slug}`}
                className="text-xl font-heading font-semibold text-foreground hover:text-primary transition-colors"
              >
                {category.name}
              </a>
              <span className="ml-2 text-sm text-muted-foreground">
                ({category.count} sản phẩm)
              </span>

              {category.children && category.children.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {category.children.map((child) => (
                    <li key={child.id}>
                      <a
                        href={`/categories/${child.slug}`}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-between"
                      >
                        <span>{child.name}</span>
                        <span className="text-xs">({child.count})</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </StoreLayout>
  )
}