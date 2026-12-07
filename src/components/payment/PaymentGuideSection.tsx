
// Import các icon cần sử dụng
import {
  Smartphone,
  ScanLine,
  ShieldCheck,
} from "lucide-react";

// Khai báo danh sách các bước thanh toán
const paymentSteps = [
  {
    id: 1,
    icon: Smartphone,
    title: "Mở ứng dụng ngân hàng",
    description:
      "Truy cập ứng dụng ngân hàng trên điện thoại hoặc Internet Banking.",
  },
  {
    id: 2,
    icon: ScanLine,
    title: "Thực hiện chuyển khoản",
    description:
      "Quét mã QR hoặc nhập thông tin tài khoản ngân hàng của An Cường.",
  },
  {
    id: 3,
    icon: ShieldCheck,
    title: "Xác nhận thanh toán",
    description:
      "Kiểm tra người thụ hưởng, số tiền và nội dung trước khi xác nhận giao dịch.",
  },
];

export default function PaymentGuideSection() {
  return (
    <section className="space-y-6">

      {/* Tiêu đề */}
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text)] md:text-2xl">
          Hướng dẫn thanh toán
        </h2>

        <div className="my-3 h-1 w-10 rounded-full bg-[var(--color-primary)]" />
      </div>

      {/* Mobile hiển thị 1 cột, desktop hiển thị 3 cột */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

        {/* Duyệt qua danh sách các bước */}
        {paymentSteps.map((step) => {

          // Gán component icon vào biến Icon
          const Icon = step.icon;

          return (
            <article
              key={step.id}
              className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6"
            >

              {/* Phần chứa icon và số thứ tự */}
              <div className="mb-5 flex items-center justify-between">

                {/* Icon minh họa */}
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-light)]">
                  <Icon
                    size={24}
                    className="text-[var(--color-primary)]"
                    aria-hidden="true"
                  />
                </div>

                {/* Số thứ tự: 01, 02, 03 */}
                <span className="text-3xl font-bold text-[var(--color-silver)]">
                  {String(step.id).padStart(2, "0")}
                </span>

              </div>

              {/* Tiêu đề của bước */}
              <h3 className="mb-2 font-semibold text-[var(--color-text)]">
                {step.title}
              </h3>

              {/* Nội dung hướng dẫn */}
              <p className="text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {step.description}
              </p>

            </article>
          );
        })}

      </div>
    </section>
  );
}
