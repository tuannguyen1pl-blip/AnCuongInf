
import { Link } from "react-router";
import { ChevronRight } from "lucide-react";

export default function PaymentHeroSection() {
  return (
    // Phần tiêu đề sử dụng nền phụ của website
    <section className="bg-[var(--color-bg-secondary)] py-10 md:py-14">

      {/* Giới hạn chiều rộng nội dung */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb: điều hướng trang */}
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex flex-wrap items-center gap-2 text-sm"
        >
          <Link
            to="/"
            className="text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-primary)]"
          >
            Trang chủ
          </Link>

          <ChevronRight
            size={14}
            className="text-[var(--color-text-secondary)]"
            aria-hidden="true"
          />

          <span
            aria-current="page"
            className="font-medium text-[var(--color-primary)]"
          >
            Thông tin thanh toán
          </span>
        </nav>

        {/* Tiêu đề chính của trang */}
        <h1 className="text-3xl font-bold uppercase text-[var(--color-text)] md:text-4xl">
          Thông tin thanh toán
        </h1>

        {/* Đường gạch trang trí theo màu thương hiệu */}
        <div className="my-4 h-1 w-14 rounded-full bg-[var(--color-primary)]" />

        {/* Nội dung giới thiệu */}
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-text-secondary)] md:text-base">
          Quý khách vui lòng tham khảo thông tin tài khoản ngân hàng
          của An Cường và kiểm tra thông tin người thụ hưởng trước
          khi thực hiện thanh toán.
        </p>

      </div>
    </section>
  );
}
