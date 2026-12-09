import { Construction, House, Phone } from "lucide-react";
import { Link } from "react-router";

// Khai báo Props để có thể tái sử dụng Page
interface ComingSoonPageProps {
  featureName?: string;
}

export default function ComingSoonPage({
  featureName,
}: ComingSoonPageProps) {
  return (
    // Khung nội dung chính, căn giữa ngang và dọc
    <section
      className="
        flex min-h-[65vh]
        items-center justify-center
        bg-white px-6 py-16
      "
    >
      <div className="w-full max-w-2xl text-center">

        {/* Icon đại diện cho tính năng đang phát triển */}
        <div
          className="
            relative mx-auto mb-8
            flex h-32 w-32
            items-center justify-center
            rounded-full
            bg-(--color-primary-light)
          "
        >
          <Construction
            size={60}
            strokeWidth={1.5}
            className="text-(--color-primary)"
            aria-hidden="true"
          />

          {/* Chấm thông báo đang cập nhật */}
          <span
            className="
              absolute right-1 top-1
              h-4 w-4 rounded-full
              bg-(--color-primary)
              ring-4 ring-white
              motion-safe:animate-pulse
            "
          />
        </div>

        {/* Nhãn trạng thái */}
        <span
          className="
            inline-flex rounded-full
            bg-(--color-primary-light)
            px-4 py-2
            text-xs font-semibold
            tracking-wider
            text-(--color-primary-dark)
          "
        >
          ĐANG PHÁT TRIỂN
        </span>

        {/* Tiêu đề trang */}
        <h1
          className="
            mt-5 text-3xl font-bold
            text-(--color-text)
            md:text-4xl
          "
        >
          Tính năng đang được cập nhật
        </h1>

        {/* Nội dung thông báo */}
        <p
          className="
            mx-auto mt-5 max-w-lg
            leading-relaxed
            text-(--color-text-secondary)
          "
        >
          {featureName
            ? `Tính năng ${featureName} đang được hoàn thiện`
            : "Chúng tôi đang hoàn thiện tính năng này"}
          {" "}nhằm mang đến trải nghiệm tốt hơn cho Quý
          khách hàng.
        </p>

        <p
          className="
            mt-3 leading-relaxed
            text-(--color-text-secondary)
          "
        >
          Vui lòng quay lại sau.
          Xin cảm ơn sự thông cảm của Quý khách!
        </p>

        {/* Nhóm nút điều hướng */}
        <div
          className="
            mt-8 flex flex-col
            justify-center gap-3
            sm:flex-row
          "
        >

          {/* Nút trở về trang chủ */}
          <Link
            to="/"
            className="
              inline-flex items-center
              justify-center gap-2
              rounded-lg px-6 py-3
              bg-(--color-button)
              font-medium text-white
              transition-colors
              hover:bg-(--color-button-hover)
            "
          >
            <House size={18} aria-hidden="true" />
            Về trang chủ
          </Link>

          {/* Nút liên hệ hỗ trợ */}
          <Link
            to="/contact"
            className="
              inline-flex items-center
              justify-center gap-2
              rounded-lg border
              border-(--color-border)
              px-6 py-3 font-medium
              text-(--color-text)
              transition-colors
              hover:bg-(--color-bg-secondary)
            "
          >
            <Phone size={18} aria-hidden="true" />
            Liên hệ hỗ trợ
          </Link>

        </div>
      </div>
    </section>
  );
}