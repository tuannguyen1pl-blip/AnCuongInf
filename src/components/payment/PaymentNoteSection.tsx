
// Import icon
import { ShieldAlert, ArrowRight } from "lucide-react";

// Import Link để điều hướng sang trang liên hệ
import { Link } from "react-router";

// Danh sách các lưu ý khi thanh toán
const paymentNotes = [
  "Kiểm tra chính xác tên người thụ hưởng và số tài khoản trước khi chuyển khoản.",

  "Ghi đầy đủ nội dung chuyển khoản để thuận tiện cho việc đối chiếu thanh toán.",

  "Lưu lại chứng từ hoặc thông báo giao dịch thành công.",

  "Liên hệ nhân viên kinh doanh phụ trách nếu cần xác nhận thanh toán.",
];

export default function PaymentNoteSection() {
  return (
    <section className="rounded-xl border border-[var(--color-primary)]/15 bg-[var(--color-primary-light)] p-5 md:p-8">

      {/* Tiêu đề lưu ý */}
      <div className="mb-4 flex items-center gap-3">

        <ShieldAlert
          size={24}
          className="shrink-0 text-[var(--color-primary-dark)]"
          aria-hidden="true"
        />

        <h2 className="text-xl font-bold text-[var(--color-primary-dark)]">
          Lưu ý khi thanh toán
        </h2>

      </div>

      {/* Danh sách lưu ý */}
      <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-[var(--color-text)]">

        {paymentNotes.map((note) => (
          <li key={note}>
            {note}
          </li>
        ))}

      </ul>

      {/* Nội dung chuyển khoản đề xuất */}
      <div className="mt-6 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-4">

        <p className="mb-2 text-sm text-[var(--color-text-secondary)]">
          Nội dung chuyển khoản đề xuất
        </p>

        <p className="font-semibold text-[var(--color-text)]">
          Tên khách hàng – Mã đơn hàng hoặc số hóa đơn
        </p>

        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
          Ví dụ: CONG TY ABC – HD 0000123
        </p>

      </div>

      {/* Điều hướng sang trang liên hệ */}
      <Link
        to="/contact"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-primary-dark)] transition-colors hover:underline"
      >
        Liên hệ hỗ trợ
        <ArrowRight size={16} aria-hidden="true" />
      </Link>

    </section>
  );
}
