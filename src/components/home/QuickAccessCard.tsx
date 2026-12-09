// Import các icon
import {
  Building2,
  FileText,
  CreditCard,
  FolderOpen,
  Headset,
  ArrowRight,
} from "lucide-react";

// Import kiểu dữ liệu icon
import type { LucideIcon } from "lucide-react";

// Import Link để điều hướng
import { Link } from "react-router";

// Import kiểu dữ liệu
import type {
  QuickAccessItem,
  QuickAccessIcon,
} from "../types/home.type";

// Ánh xạ tên icon trong Data sang Component icon
const iconMap: Record<QuickAccessIcon, LucideIcon> = {
  company: Building2,
  invoice: FileText,
  payment: CreditCard,
  document: FolderOpen,
  contact: Headset,
};

// Khai báo Props
interface QuickAccessCardProps {
  item: QuickAccessItem;
}

export default function QuickAccessCard({
  item,
}: QuickAccessCardProps) {

  // Lấy icon tương ứng với dữ liệu
  const Icon = iconMap[item.icon];

  return (
    // Toàn bộ Card có thể bấm để điều hướng
    <Link
      to={item.path}
      className="group flex h-full flex-col rounded-xl border border-[var(--color-border)] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-lg"
    >

      {/* Khung chứa icon */}
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-primary-light)] text-[var(--color-primary)] transition-colors group-hover:bg-[var(--color-primary)] group-hover:text-white">
        <Icon size={24} aria-hidden="true" />
      </div>

      {/* Tên tiện ích */}
      <h3 className="mb-2 font-semibold text-[var(--color-text)]">
        {item.title}
      </h3>

      {/* Mô tả tiện ích */}
      <p className="mb-5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
        {item.description}
      </p>

      {/* Phần điều hướng luôn nằm cuối Card */}
      <div className="mt-auto flex items-center gap-2 text-sm font-medium text-[var(--color-primary-dark)]">
        Truy cập
        <ArrowRight
          size={16}
          className="transition-transform group-hover:translate-x-1"
        />
      </div>

    </Link>
  );
}