import { Metadata } from 'next'
import { StoreLayout } from '@/components/layout/StoreLayout'

export const metadata: Metadata = {
  title: 'Câu hỏi thường gặp | BookVerse',
  description: 'Giải đáp các thắc mắc thường gặp khi mua sắm tại BookVerse',
}

const faqs = [
  {
    question: 'Làm thế nào để đặt hàng trên BookVerse?',
    answer: 'Bạn có thể đặt hàng bằng cách chọn sản phẩm, thêm vào giỏ hàng, sau đó tiến hành thanh toán. Hệ thống sẽ hướng dẫn bạn từng bước: chọn địa chỉ giao hàng, phương thức thanh toán và xác nhận đơn hàng.',
  },
  {
    question: 'BookVerse hỗ trợ những phương thức thanh toán nào?',
    answer: 'Chúng tôi hỗ trợ thanh toán bằng tiền mặt khi nhận hàng (COD), chuyển khoản ngân hàng, ví điện tử VNPay và MoMo.',
  },
  {
    question: 'Thời gian giao hàng là bao lâu?',
    answer: 'Thời gian giao hàng dự kiến từ 2-5 ngày làm việc tùy theo khu vực. Đối với nội thành TP.HCM và Hà Nội, thời gian giao hàng thường là 1-2 ngày.',
  },
  {
    question: 'Phí giao hàng được tính như thế nào?',
    answer: 'Phí giao hàng được tính dựa trên khoảng cách và trọng lượng đơn hàng. Miễn phí giao hàng cho đơn hàng từ 300,000 VND trở lên.',
  },
  {
    question: 'Tôi có thể đổi trả sản phẩm không?',
    answer: 'Có, bạn có thể đổi trả sản phẩm trong vòng 7 ngày kể từ khi nhận hàng nếu sản phẩm bị lỗi, hư hỏng hoặc không đúng với mô tả. Sản phẩm phải còn nguyên vẹn, chưa qua sử dụng.',
  },
  {
    question: 'Làm sao để theo dõi đơn hàng?',
    answer: 'Bạn có thể theo dõi trạng thái đơn hàng bằng cách đăng nhập vào tài khoản, vào mục "Đơn hàng của tôi". Hệ thống sẽ cập nhật trạng thái đơn hàng theo thời gian thực.',
  },
  {
    question: 'Tôi quên mật khẩu, phải làm sao?',
    answer: 'Bạn có thể nhấp vào "Quên mật khẩu" tại trang đăng nhập. Hệ thống sẽ gửi email hướng dẫn đặt lại mật khẩu về địa chỉ email đã đăng ký.',
  },
  {
    question: 'BookVerse có bán sách điện tử (ebook) không?',
    answer: 'Hiện tại BookVerse tập trung vào sách giấy. Chúng tôi đang phát triển nền tảng sách điện tử và dự kiến ra mắt trong thời gian tới.',
  },
  {
    question: 'Tôi có thể hủy đơn hàng không?',
    answer: 'Bạn có thể hủy đơn hàng khi đơn hàng đang ở trạng thái "Chờ xác nhận". Sau khi đơn hàng đã được xác nhận, vui lòng liên hệ hotline 1900 1234 để được hỗ trợ.',
  },
  {
    question: 'Làm sao để liên hệ với bộ phận hỗ trợ khách hàng?',
    answer: 'Bạn có thể liên hệ qua hotline 1900 1234 (8:00-22:00), email support@bookverse.vn, hoặc điền form liên hệ tại trang Liên hệ.',
  },
]

export default function FaqPage() {
  return (
    <StoreLayout>
      <div className="container-custom py-8">
        {/* Breadcrumbs */}
        <nav className="mb-6 text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">Trang chủ</a>
          <span className="mx-2">/</span>
          <span className="text-foreground font-medium">FAQ</span>
        </nav>

        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2 text-center">
            Câu hỏi thường gặp
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            Giải đáp các thắc mắc thường gặp khi mua sắm tại BookVerse
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-card border border-border rounded-xl overflow-hidden"
              >
                <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-muted/50 transition-colors list-none">
                  <span className="font-medium text-foreground pr-4">
                    {faq.question}
                  </span>
                  <span className="text-muted-foreground group-open:rotate-180 transition-transform shrink-0">
                    ▼
                  </span>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>

          {/* Still have questions */}
          <div className="mt-12 text-center bg-card border border-border rounded-xl p-8">
            <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
              Vẫn còn thắc mắc?
            </h2>
            <p className="text-muted-foreground mb-4">
              Đừng ngần ngại liên hệ với chúng tôi để được giải đáp
            </p>
            <a
              href="/contact"
              className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Liên hệ hỗ trợ
            </a>
          </div>
        </div>
      </div>
    </StoreLayout>
  )
}