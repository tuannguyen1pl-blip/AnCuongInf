import {Link} from "react-router"

export default function ContactHeroSection() {
    return (
        <section className="
        bg-linear-to-r from-[var(--color-primary-dark)]
        to-[var(--color-primary)] px-4 py-16
        text-center text-white md:py-24
        ">
            {/* Breadcrumb */}
            <div className="
            mb-5 text-sm text-white/80">
                <Link to="/" className="hover:underline">
                Trang chủ
                </Link>
                <span className="mx-2">/</span>
                <span>Liên hệ</span>
            </div>
            {/* Tiêu đề chính */}
            <h1 className="
            mb-4 text-3xl font-bold upercase md:text-5xl
            ">
                Liên hệ với chúng tôi
            </h1>

            {/* Nội dung giới thiệu */}
            <p className="
            mx-auto max-w-2xl leading-relaxed text-white/90
            ">
                Đội ngũ An Cường luôn sẵn sàng tư vấn, giải đáp thắc mắc và hỗ trợ quý khách hàng
            </p>
        </section>
    )
}