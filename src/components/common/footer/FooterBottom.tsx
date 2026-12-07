// Import Link của React Router
import { Link } from "react-router";

// Import kiểu dữ liệu
import type { FooterLink } from "../../types/footer.types";

// Khai báo Props
interface FooterBottomProps {
  companyName: string;
  links: FooterLink[];
}

export default function FooterBottom({
  companyName,
  links,
}: FooterBottomProps) {
  // Lấy năm hiện tại tự động
  const currentYear = new Date().getFullYear();

  return (
    // Đường viền phân cách Footer chính và Footer Bottom
    <div className="border-t border-zinc-700">

      {/* Container giới hạn chiều rộng nội dung */}
      <div
        className="
          mx-auto flex max-w-7xl flex-col
          items-center justify-between gap-3
          px-4 py-5 sm:px-6
          md:flex-row lg:px-8
        "
      >

        {/* Thông tin bản quyền */}
        <p className="text-center text-xs text-zinc-400">
          © {currentYear} {companyName}. All rights reserved.
        </p>

        {/* Các liên kết pháp lý */}
        <nav
          aria-label="Thông tin pháp lý"
          className="flex flex-wrap justify-center gap-x-5 gap-y-2"
        >

          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="
                text-xs text-zinc-400
                transition-colors hover:text-white
              "
            >
              {item.label}
            </Link>
          ))}

        </nav>

      </div>

    </div>
  );
}