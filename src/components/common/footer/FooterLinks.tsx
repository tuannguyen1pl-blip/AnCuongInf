// import Link từ react router
import {Link} from "react-router"

// import icon mũi tên
import {ChevronRight} from "lucide-react"

// import kiểu dữ liệu liên kết
import type {FooterLink} from "../../types/footer.types"

// Khai báo Props
interface FooterLinksProps {
    title: string;
    links: FooterLink[];
}
export default function FooterLinks(
    {
        title,
        links
    }: FooterLinksProps
) {
    return (
        // Nav biểu thị nhóm liên kết điều hướng
        <nav className="space-y-4 aria-label={title}">
            {/* Tiêu đề nhóm */}
            <h2 className="text-base font-semibold uppercase">
                {title}
            </h2>
            {/* Đường gạch trang trí */}
            <div className="h-0.5 w-8 bg-red-600" />

            {/* Danh sách các liên kết
             */}
             <ul className="space-y-3">
                {/* Duyệt qua mảng links */}
                {links.map((item) => (
                    <li key={item.path}>
                        {/* Điều hướng mà không tải lại toàn bộ website */}
                        <Link
                        to={item.path}
                        className="
                        group flex items-center gap-2
                        text-sm text-zinc-300
                        transition-colors hover:text-red-400
                        "
                        >
                            {/* icon mũi tên */}
                            <ChevronRight
                            size={14}
                            aria-hidden="true"
                            className="shrink-0 transition-transform
                            group-hover:translate-x-1"
                            />

                            {/* Tên liên kết */}
                            <span>{item.label}</span>

                        </Link>
                    </li>
                ))}
             </ul>
        </nav>
    )
}