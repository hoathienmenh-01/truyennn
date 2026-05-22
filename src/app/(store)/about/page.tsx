import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Giới thiệu | BookVerse',
  description: 'BookVerse - Nền tảng thương mại điện tử sách hàng đầu Việt Nam',
}

export default function AboutPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Giới thiệu</span>
        </nav>

        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary to-primary-light rounded-2xl p-8 md:p-12 mb-12 text-white">
          <h1 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Về BookVerse
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            Nền tảng thương mại điện tử sách hàng đầu Việt Nam, mang đến trải nghiệm đọc sách tuyệt vời cho mọi người.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
              Sứ mệnh
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Mang tri thức đến mọi nhà thông qua việc cung cấp sách chất lượng cao với giá cả hợp lý. 
              Chúng tôi tin rằng đọc sách là chìa khóa mở ra thế giới tri thức vô tận.
            </p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👁️</span>
            </div>
            <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
              Tầm nhìn
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Trở thành nền tảng thương mại điện tử sách số 1 Việt Nam vào năm 2026, 
              với hệ sinh thái đọc sách toàn diện từ sách giấy đến sách điện tử và audiobook.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-6 text-center">
            Giá trị cốt lõi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📚', title: 'Chất lượng', desc: 'Sách chính hãng từ các NXB uy tín' },
              { icon: '⚡', title: 'Nhanh chóng', desc: 'Giao hàng nhanh trong 2-3 ngày' },
              { icon: '💰', title: 'Giá tốt', desc: 'Giá cạnh tranh, nhiều ưu đãi' },
              { icon: '❤️', title: 'Tận tâm', desc: 'Hỗ trợ khách hàng 24/7' },
            ].map((value, index) => (
              <div key={index} className="text-center p-6 bg-card border border-border rounded-xl">
                <div className="text-4xl mb-3">{value.icon}</div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-card border border-border rounded-xl p-8 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '10,000+', label: 'Đầu sách' },
              { number: '50,000+', label: 'Khách hàng' },
              { number: '63', label: 'Tỉnh thành' },
              { number: '99.8%', label: 'Hài lòng' },
            ].map((stat, index) => (
              <div key={index}>
                <div className="text-2xl md:text-3xl font-heading font-bold text-primary mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-12">
          <h2 className="text-2xl font-heading font-bold text-foreground mb-6 text-center">
            Đội ngũ của chúng tôi
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Nguyễn Văn A', role: 'CEO & Founder', avatar: 'https://placehold.co/200x200/1E40AF/FFFFFF?text=CEO' },
              { name: 'Trần Thị B', role: 'CTO', avatar: 'https://placehold.co/200x200/059669/FFFFFF?text=CTO' },
              { name: 'Lê Văn C', role: 'Head of Product', avatar: 'https://placehold.co/200x200/F59E0B/FFFFFF?text=Product' },
              { name: 'Phạm Thị D', role: 'Head of Marketing', avatar: 'https://placehold.co/200x200/DC2626/FFFFFF?text=Marketing' },
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-border"
                />
                <h3 className="font-heading font-semibold text-foreground">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </StoreLayout>
  )
}