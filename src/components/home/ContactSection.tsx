// import chức năng điều hướng
import {Link} from "react-router"
// import các icon
import {Headset, ArrowRight} from "lucide-react"

// Import kiểu dữ liệu
import type {HomeCTAData} from "../types/home.type"
// Khai báo props
interface ContactSectionProps {
    data: HomeCTAData;
}

export default function ContactSection({
    data,
}: ContactSectionProps) {
    return(
        <section
        className="bg-[var(--color-bg-secondary)]">
            <div className="site-container
            flex flex-col items-center gap-5
            text-center
            ">
                {/* icon hỗ trựo khách hàng */}
                <Headset size={42} strokeWidth={1.5} />
                {/* Tiêu đề */}
                <h2 className="text-2xl font-bold md:text-3xl">
                    {data.title}
                </h2>
                <p className="max-w-2xl leading-relaxed
                ">
                    {data.description}
                </p>

                {/* Điều hướng đến contactPage */}
                <Link
                to={data.path}
                className="inline-flex items-center gap-2 rounded-lg
                px-6 py-3 font-semibold transition-colors hover:bg-gray-100">
                    {data.buttonText}
                    <ArrowRight size={18} />
                </Link>
            </div>
        </section>
    )
}