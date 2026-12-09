// Import Component hiển thị từng tiện ích
import QuickAccessCard from "./QuickAccessCard";

// Import kiểu dữ liệu
import type { QuickAccessItem } from "../types/home.type";

// Props nhận một mảng các tiện ích
interface QuickAccessSectionProps {
  items: QuickAccessItem[];
}

export default function QuickAccessSection({
  items,
}: QuickAccessSectionProps) {
  return (
    // Sử dụng nền phụ của website
    <section className="bg-[var(--color-bg-secondary)] py-14 md:py-20">

      <div className="site-container">

        {/* Tiêu đề Section */}
        <div className="mb-10 text-center">

          <h2 className="text-2xl font-bold text-[var(--color-text)] md:text-3xl">
            Tiện ích khách hàng
          </h2>

          {/* Đường gạch trang trí */}
          <div className="mx-auto my-4 h-1 w-12 rounded-full bg-[var(--color-primary)]" />

          <p className="text-[var(--color-text-secondary)]">
            Truy cập nhanh các thông tin và dịch vụ của An Cường.
          </p>

        </div>

        {/* Danh sách tiện ích */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {/* Duyệt qua từng phần tử trong mảng */}
          {items.map((item) => (
            <QuickAccessCard
              key={item.id}
              item={item}
            />
          ))}

        </div>
      </div>
    </section>
  );
}