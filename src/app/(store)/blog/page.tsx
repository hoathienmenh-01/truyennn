import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Blog | BookVerse',
  description: 'Tin tức, bài viết và kiến thức về sách tại BookVerse',
}

const blogPosts = [
  {
    id: '1',
    title: 'Top 10 cuốn sách nên đọc trong năm 2024',
    slug: 'top-10-sach-nen-doc-2024',
    excerpt: 'Khám phá danh sách những cuốn sách hay nhất năm 2024 được độc giả yêu thích...',
    coverImage: 'https://placehold.co/800x400/1E40AF/FFFFFF?text=Top+10+Sach+2024',
    author: 'Nguyễn Văn A',
    publishedAt: '2024-01-15',
    category: 'Gợi ý sách',
  },
  {
    id: '2',
    title: 'Làm thế nào để xây dựng thói quen đọc sách mỗi ngày?',
    slug: 'xay-dung-thoi-quen-doc-sach',
    excerpt: 'Đọc sách là thói quen tốt giúp mở rộng kiến thức. Cùng tìm hiểu cách duy trì thói quen này...',
    coverImage: 'https://placehold.co/800x400/059669/FFFFFF?text=Thoi+Quen+Doc+Sach',
    author: 'Trần Thị B',
    publishedAt: '2024-01-10',
    category: 'Kỹ năng đọc',
  },
  {
    id: '3',
    title: 'Review sách: Nhà Giả Kim - Hành trình theo đuổi ước mơ',
    slug: 'review-nha-gia-kim',
    excerpt: 'Nhà Giả Kim của Paulo Coelho là một trong những cuốn sách bán chạy nhất mọi thời đại...',
    coverImage: 'https://placehold.co/800x400/F59E0B/FFFFFF?text=Review+Nha+Gia+Kim',
    author: 'Lê Văn C',
    publishedAt: '2024-01-05',
    category: 'Review sách',
  },
  {
    id: '4',
    title: 'Sách kinh doanh cho người mới bắt đầu khởi nghiệp',
    slug: 'sach-kinh-doanh-khoi-nghiep',
    excerpt: 'Những cuốn sách kinh doanh giúp bạn có nền tảng vững chắc khi bắt đầu hành trình khởi nghiệp...',
    coverImage: 'https://placehold.co/800x400/DC2626/FFFFFF?text=Sach+Kinh+Doanh',
    author: 'Phạm Thị D',
    publishedAt: '2023-12-28',
    category: 'Kinh doanh',
  },
  {
    id: '5',
    title: 'Tại sao sách giấy vẫn được yêu thích trong thời đại số?',
    slug: 'sach-giay-thoi-dai-so',
    excerpt: 'Dù công nghệ phát triển, sách giấy vẫn giữ một vị trí đặc biệt trong lòng độc giả...',
    coverImage: 'https://placehold.co/800x400/7C3AED/FFFFFF?text=Sach+Giay',
    author: 'Nguyễn Văn A',
    publishedAt: '2023-12-20',
    category: 'Văn hóa đọc',
  },
  {
    id: '6',
    title: 'Cách chọn sách phù hợp cho trẻ em theo độ tuổi',
    slug: 'chon-sach-cho-tre-em',
    excerpt: 'Hướng dẫn cha mẹ lựa chọn sách phù hợp với từng giai đoạn phát triển của trẻ...',
    coverImage: 'https://placehold.co/800x400/2563EB/FFFFFF?text=Sach+Thieu+Nhi',
    author: 'Trần Thị B',
    publishedAt: '2023-12-15',
    category: 'Sách thiếu nhi',
  },
]

export default function BlogPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Blog</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Blog
          </h1>
          <p className="text-muted-foreground">
            Tin tức, bài viết và kiến thức về sách
          </p>
        </div>

        {/* Featured Post */}
        {(() => {
          const featured = blogPosts[0]
          if (!featured) return null
          return (
            <div className="mb-12">
              <a
                href={`/blog/${featured.slug}`}
                className="group block bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="aspect-video md:aspect-auto overflow-hidden">
                    <img
                      src={featured.coverImage}
                      alt={featured.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <span className="text-sm text-primary font-medium mb-2">
                      {featured.category}
                    </span>
                    <h2 className="text-2xl font-heading font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {featured.title}
                    </h2>
                    <p className="text-muted-foreground mb-4 line-clamp-3">
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <span>{featured.author}</span>
                      <span className="mx-2">•</span>
                      <span>{new Date(featured.publishedAt).toLocaleDateString('vi-VN')}</span>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          )
        })()}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.slice(1).map((post) => (
            <a
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-5">
                <span className="text-xs text-primary font-medium">
                  {post.category}
                </span>
                <h3 className="text-lg font-heading font-semibold text-foreground mt-2 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="flex items-center text-xs text-muted-foreground">
                  <span>{post.author}</span>
                  <span className="mx-2">•</span>
                  <span>{new Date(post.publishedAt).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </StoreLayout>
  )
}