import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Chính sách vận chuyển | BookVerse',
  description: 'Chính sách vận chuyển và giao hàng của BookVerse',
}

export default function ShippingPolicyPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">Chính sách vận chuyển</span>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-8">
            Chính sách vận chuyển
          </h1>

          <div className="space-y-6">
            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                1. Phạm vi giao hàng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                BookVerse giao hàng trên toàn quốc, bao gồm 63 tỉnh thành Việt Nam. Chúng tôi hợp tác với các đơn vị vận chuyển uy tín như Giao Hàng Nhanh, Giao Hàng Tiết Kiệm, Viettel Post và VNPost để đảm bảo đơn hàng đến tay bạn nhanh chóng và an toàn.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                2. Thời gian giao hàng
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full border border-border rounded-lg overflow-hidden">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Khu vực</th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-foreground">Thời gian dự kiến</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="px-4 py-3 text-sm text-muted-foreground">Nội thành TP.HCM / Hà Nội</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">1-2 ngày làm việc</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-muted-foreground">Ngoại thành TP.HCM / Hà Nội</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">2-3 ngày làm việc</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-muted-foreground">Thành phố lớn (Đà Nẵng, Cần Thơ, Hải Phòng...)</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">2-4 ngày làm việc</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 text-sm text-muted-foreground">Khu vực khác</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">3-7 ngày làm việc</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                3. Phí vận chuyển
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Phí vận chuyển được tính dựa trên khoảng cách và trọng lượng đơn hàng, hiển thị rõ ràng trước khi bạn xác nhận đặt hàng.
              </p>
              <ul className="mt-2 space-y-2 list-disc list-inside text-muted-foreground">
                <li>Miễn phí giao hàng cho đơn hàng từ 300,000 VND</li>
                <li>Phí giao hàng tiêu chuẩn: 25,000 - 50,000 VND tùy khu vực</li>
                <li>Giao hàng hỏa tốc (nội thành): 50,000 VND, giao trong 2-4 giờ</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                4. Theo dõi đơn hàng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Sau khi đơn hàng được gửi đi, bạn sẽ nhận được mã vận đơn qua email và SMS. Bạn có thể theo dõi trạng thái đơn hàng bằng cách:
              </p>
              <ul className="mt-2 space-y-2 list-disc list-inside text-muted-foreground">
                <li>Đăng nhập tài khoản → Đơn hàng của tôi → Chi tiết đơn hàng</li>
                <li>Nhập mã vận đơn trên website của đơn vị vận chuyển</li>
                <li>Liên hệ hotline 1900 1234 để được hỗ trợ</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                5. Kiểm tra khi nhận hàng
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Khi nhận hàng, vui lòng kiểm tra kỹ tình trạng bao bì và sản phẩm trước khi ký nhận. Nếu phát hiện sản phẩm bị hư hỏng, móp méo hoặc không đúng với đơn hàng, bạn có quyền từ chối nhận hàng và yêu cầu nhân viên giao hàng lập biên bản.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                6. Giao hàng không thành công
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Trong trường hợp giao hàng không thành công sau 3 lần liên hệ, đơn hàng sẽ được hoàn về kho của chúng tôi. Bộ phận CSKH sẽ liên hệ với bạn để xác nhận lại thông tin hoặc hủy đơn hàng. Phí giao hàng sẽ không được hoàn lại trong trường hợp này.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                7. Chính sách đổi trả
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Bạn có thể đổi trả sản phẩm trong vòng 7 ngày kể từ khi nhận hàng nếu sản phẩm bị lỗi từ nhà sản xuất, hư hỏng trong quá trình vận chuyển, hoặc giao sai sản phẩm. Sản phẩm đổi trả phải còn nguyên vẹn, chưa qua sử dụng và còn đầy đủ bao bì.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">
                8. Liên hệ hỗ trợ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Mọi thắc mắc về vận chuyển, vui lòng liên hệ:
                <br />
                Hotline: 1900 1234 (8:00 - 22:00)
                <br />
                Email: support@bookverse.vn
              </p>
            </section>
          </div>
        </div>
      </div>
    </StoreLayout>
  )
}