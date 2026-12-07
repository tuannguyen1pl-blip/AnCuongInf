// import link điều hướng về trang chủ
import { Link } from "react-router"

// import các kiểu dữ liệu
import type {
    FooterBrandData,
    FooterSocialLink,
} from "../../types/footer.types"

// import component mạng xã hội
import FooterSocial from "./FooterSocial"

// Khai báo props
interface FooterBrandProps {
    brand: FooterBrandData;
    socialLinks: FooterSocialLink[];
}

export default function FooterBrand({ brand, socialLinks }: FooterBrandProps) {
    return (
        //    Nhóm thông tin nhận diện thương hiệu
        <div className="space-y-4">
            {/* Logo hoặc tên thương hiệu */}
            <Link to="/" className="inline-block">
                {brand.logo ? (
                    <img
                        src={brand.logo}
                        alt={brand.name}
                        className="h-12 w-auto object-contain"
                    />
                ) : (
                    <span className="text-2xl font-bold">
                        {brand.name}
                    </span>
                )
                }
            </Link>

            {/* Chỉ hiển thị slogan nếu có dữ liệu */}
            {brand.slogan && (
                <p className="text-sm font-medium text-red-400">
                    {brand.slogan}
                </p>
            )}

            {/* Đoạn giới thiệu ngắn về công ty */}
            <p className="text-sm leading-7 text-zinc-400">
                {brand.description}
            </p>

            {/* Truyền dữ liệu mạng xã hội xuống component con */}
            <FooterSocial links={socialLinks} />

        </div>
    )
}