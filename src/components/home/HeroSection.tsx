// Import chức năng điều hướng
import { Link } from "react-router";

// Import các icon
import {
  ArrowRight,
  Building2,
  FileText,
  CreditCard,
} from "lucide-react";

// Import kiểu dữ liệu
import type { HeroData } from "../types/home.type";

// Khai báo Props nhận từ HomePage
interface HeroSectionProps {
  data: HeroData;
}

export default function HeroSection({
  data,
}: HeroSectionProps) {
  return (
    // Sử dụng gradient đã khai báo trong index.css
    <section className="relative overflow-hidden bg-[var(--color-bg-secondary)]">

      {/* Container giới hạn chiều rộng nội dung */}
      <div className="site-container grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">

        {/* Nội dung bên trái */}
        <div className="
        rounded-2xl
        space-y-5 bg-[var(--color-bg)]">

          {/* Tiêu đề phụ */}
          <p className="text-sm font-semibold uppercase tracking-widest">
            {data.subtitle}
          </p>

          {/* Tiêu đề chính của HomePage */}
          <h1 className="text-4xl font-bold md:text-5xl lg:text-6xl">
            {data.title}
          </h1>

          {/* Slogan doanh nghiệp */}
          <p className="text-xl font-semibold md:text-2xl">
            {data.slogan}
          </p>

          {/* Nội dung giới thiệu */}
          <p className="max-w-xl leading-relaxed">
            {data.description}
          </p>

          {/* Các nút điều hướng */}
          <div className="flex flex-wrap gap-3 pt-3">

            {/* Nút tra cứu hóa đơn */}
            <Link
              to="/invoice"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-[var(--color-primary-dark)] transition-colors hover:bg-gray-100"
            >
              Tra cứu hóa đơn
              <ArrowRight size={18} />
            </Link>

            {/* Nút liên hệ */}
            <Link
              to="/contact"
              className="inline-flex items-center rounded-lg border border-white/50 px-5 py-3 font-semibold transition-colors hover:bg-white/10"
            >
              Liên hệ ngay
            </Link>

          </div>
        </div>

        {/* Khối tiện ích bên phải */}
        <div className="
        bg-[var(--color-bg)]
        rounded-2xl border border-white/20 p-6 backdrop-blur-sm md:p-8">

          <h2 className="mb-5 text-lg font-semibold">
            Hỗ trợ khách hàng
          </h2>

          {/* Danh sách liên kết */}
          <div className="space-y-3">

            <Link
              to="/company"
              className="flex items-center gap-4 rounded-lg bg-white/10 p-4 transition-colors hover:bg-white/20"
            >
              <Building2 size={24} />
              <span>Thông tin doanh nghiệp</span>
              <ArrowRight size={18} className="ml-auto" />
            </Link>

            <Link
              to="/invoice"
              className="flex items-center gap-4 rounded-lg bg-white/10 p-4 transition-colors hover:bg-white/20"
            >
              <FileText size={24} />
              <span>Hóa đơn điện tử</span>
              <ArrowRight size={18} className="ml-auto" />
            </Link>

            <Link
              to="/payment"
              className="flex items-center gap-4 rounded-lg bg-white/10 p-4 transition-colors hover:bg-white/20"
            >
              <CreditCard size={24} />
              <span>Thông tin thanh toán</span>
              <ArrowRight size={18} className="ml-auto" />
            </Link>

          </div>
        </div>

      </div>
    </section>
  );
}