import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Điều khoản sử dụng | BookVerse',
  description: 'Điều khoản và điều kiện sử dụng dịch vụ của BookVerse',
}

export default function TermsPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Điều khoản sử dụng</span>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-8">
            Điều khoản sử dụng
          </h1>

          <div className="prose prose-gray max-w-none space-y-6">
            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                1. Chấp nhận điều khoản
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bằng việc truy cập và sử dụng website BookVerse, bạn đồng ý tuân thủ các điều khoản và điều kiện được nêu trong tài liệu này. Nếu bạn không đồng ý với bất kỳ điều khoản nào, vui lòng không sử dụng dịch vụ của chúng tôi.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                2. Tài khoản người dùng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Khi đăng ký tài khoản, bạn cam kết cung cấp thông tin chính xác, đầy đủ và cập nhật. Bạn chịu trách nhiệm bảo mật thông tin tài khoản và mật khẩu của mình. Mọi hoạt động dưới tài khoản của bạn đều do bạn chịu trách nhiệm.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                3. Quy định mua hàng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Khi đặt hàng, bạn xác nhận rằng mình đã đủ 18 tuổi hoặc có sự đồng ý của người giám hộ. Đơn hàng chỉ được xác nhận sau khi chúng tôi kiểm tra và xác nhận qua email hoặc điện thoại. Chúng tôi có quyền từ chối hoặc hủy đơn hàng trong các trường hợp đặc biệt.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                4. Giá cả và thanh toán
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Tất cả giá sản phẩm được hiển thị bằng VND và đã bao gồm thuế VAT (nếu có). Chúng tôi có quyền thay đổi giá mà không cần thông báo trước. Thanh toán được xử lý qua các cổng thanh toán an toàn và được mã hóa.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                5. Chính sách đổi trả
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Sản phẩm có thể được đổi trả trong vòng 7 ngày kể từ ngày nhận hàng nếu đáp ứng các điều kiện: sản phẩm còn nguyên vẹn, chưa qua sử dụng, còn đầy đủ bao bì và phụ kiện. Chi tiết vui lòng xem Chính sách đổi trả.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                6. Quyền sở hữu trí tuệ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Tất cả nội dung trên website bao gồm văn bản, hình ảnh, logo, biểu tượng, phần mềm thuộc quyền sở hữu của BookVerse hoặc các đối tác cung cấp nội dung. Nghiêm cấm sao chép, phân phối hoặc sử dụng nội dung khi chưa được sự đồng ý bằng văn bản.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                7. Giới hạn trách nhiệm
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                BookVerse không chịu trách nhiệm về các thiệt hại gián tiếp, ngẫu nhiên hoặc hậu quả phát sinh từ việc sử dụng dịch vụ. Chúng tôi nỗ lực đảm bảo thông tin sản phẩm chính xác nhưng không đảm bảo tuyệt đối.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                8. Thay đổi điều khoản
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Chúng tôi có quyền cập nhật điều khoản sử dụng bất kỳ lúc nào. Các thay đổi sẽ có hiệu lực ngay khi được đăng tải. Việc tiếp tục sử dụng dịch vụ sau khi thay đổi đồng nghĩa với việc bạn chấp nhận điều khoản mới.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                9. Liên hệ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Mọi thắc mắc về điều khoản sử dụng, vui lòng liên hệ:
                <br />
                Email: support@bookverse.vn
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