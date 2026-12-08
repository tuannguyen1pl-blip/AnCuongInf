// import chức năng điều hướng
import {Link} from "react-router"

// import các icon
import {
    Building2,
    CheckCircle2,
    ArrowRight,
} from "lucide-react"

// import kiểu dữ liệu
import type { CompanyOverviewData } from "../types/home.type"

// Khai báo Props
interface CompanyOverviewSectionProps {
    data: CompanyOverviewData;
}

export default function CompanyOverviewSection(
    {data}: CompanyOverviewSectionProps
) {
    return (
        <section className="site-container grid items-center gap-10 md:grid-cols-2 max-w-7xl mx-auto]">
            {/* Khối hình ảnh giới thiệu tạm thời */}
            <div className="flex min-h-64 flex-col items-center justify-center
            gap-4 rounded-2xl">
                <Building2
                size={80}
                className=""/>
                <span className="text-2xl font-bold">
                    AN CƯỜNG
                </span>
            </div>
            <div className="space-y-5">
                <p className="text-sm font-semibold uppercase tracking-wider">
                    Giới thiệu doanh nghiệp
                </p>
                <h2 className="text-3xl font-bold">
                    {data.title}
                </h2>
                <p className="leading-relaxed">
                    {data.description}
                </p>

                {/* Danh sách lĩnh vực kinh doanh */}
                <ul className="space-y-3">
                    {data.bussinessAreas.map((area) => (
                        <li
                        key={area}
                        className="flex items-center gap-3"
                        >
                            <CheckCircle2
                            size={20}
                            className="shrink-0" />
                            <span>{area}</span>
                        </li>
                    ))}
                </ul>

                {/* Điều hướng đến Companypage */}
                <Link
                to="/company"
                className="inline-flex items-center gap-2
                font-semibold hover:underline">
                    Tìm hiểu thêm
                    <ArrowRight size={18} />
                </Link>
            </div>
        </section>
    )
}