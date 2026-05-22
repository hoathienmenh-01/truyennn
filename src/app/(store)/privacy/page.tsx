import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Chính sách bảo mật | BookVerse',
  description: 'Chính sách bảo mật thông tin khách hàng của BookVerse',
}

export default function PrivacyPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Chính sách bảo mật</span>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-8">
            Chính sách bảo mật
          </h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                1. Mục đích thu thập thông tin
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                BookVerse thu thập thông tin cá nhân của khách hàng nhằm mục đích xử lý đơn hàng, cải thiện trải nghiệm mua sắm, gửi thông tin khuyến mãi và hỗ trợ khách hàng. Chúng tôi cam kết chỉ thu thập những thông tin cần thiết và phù hợp.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                2. Phạm vi thu thập
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Các thông tin chúng tôi thu thập bao gồm: họ tên, email, số điện thoại, địa chỉ giao hàng, lịch sử mua hàng và các thông tin khác bạn tự nguyện cung cấp. Chúng tôi không thu thập thông tin thẻ tín dụng - các giao dịch thanh toán được xử lý qua cổng thanh toán an toàn của bên thứ ba.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                3. Thời gian lưu trữ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Thông tin cá nhân của khách hàng được lưu trữ trong suốt thời gian tài khoản hoạt động và tối đa 24 tháng sau lần tương tác cuối cùng. Sau thời gian này, dữ liệu sẽ được xóa hoặc ẩn danh theo quy định.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                4. Chia sẻ thông tin
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                BookVerse cam kết không bán, trao đổi hoặc chia sẻ thông tin cá nhân của khách hàng cho bên thứ ba, trừ các trường hợp: đối tác vận chuyển (để giao hàng), cơ quan pháp luật (khi có yêu cầu hợp pháp), hoặc khi có sự đồng ý của khách hàng.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                5. Bảo mật thông tin
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Chúng tôi áp dụng các biện pháp bảo mật kỹ thuật và tổ chức để bảo vệ thông tin cá nhân của bạn: mã hóa SSL/TLS, tường lửa, kiểm soát truy cập, và sao lưu định kỳ. Mật khẩu được mã hóa một chiều bằng thuật toán bcrypt.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                6. Cookie và công nghệ theo dõi
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Website sử dụng cookie để lưu trữ phiên đăng nhập, giỏ hàng và tùy chọn người dùng. Bạn có thể tắt cookie trong trình duyệt, tuy nhiên một số tính năng có thể không hoạt động. Chúng tôi cũng sử dụng Google Analytics để phân tích lưu lượng truy cập.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                7. Quyền của người dùng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bạn có quyền truy cập, chỉnh sửa hoặc yêu cầu xóa thông tin cá nhân của mình bất kỳ lúc nào. Bạn cũng có quyền từ chối nhận email tiếp thị bằng cách nhấp vào liên kết "Hủy đăng ký" trong email hoặc liên hệ trực tiếp với chúng tôi.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                8. Thay đổi chính sách
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Chính sách bảo mật có thể được cập nhật theo thời gian. Các thay đổi quan trọng sẽ được thông báo qua email hoặc thông báo trên website trước khi có hiệu lực.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                9. Liên hệ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Mọi thắc mắc về chính sách bảo mật, vui lòng liên hệ:
                <br />
                Email: privacy@bookverse.vn
                <br />
                Hotline: 1900 1234
              </p>
            </section>
          </div>
        </div>
      </div>
    </StoreLayout>
  )
}