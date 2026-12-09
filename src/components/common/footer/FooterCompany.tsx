// import các icon cần sử dụng
import {
    Building2,
    MapPin,
    FileText
} from "lucide-react"

// import kiểu dữ liệu doanh nghiệp
import type {FooterCompanyData} from "../../types/footer.types"

// Khái báo props
interface FooterCompanyProps {
    company: FooterCompanyData;
}

export default function FooterCompany(
    {company,}: FooterCompanyProps
) {
    return(
        <div className="space-y-4">
            {/* Tiêu đề của nhóm thông tin */}
            <h2 className="text-base font-semibold uppercase">
                Thông tin doanh nghiệp
            </h2>
            {/* Đường gạch trang trí */}
            <div className="h-0.5 w-8 bg-red-600" />

            {/* Danh sách thông tin doanh nghiệp */}
            <ul className="space-y-3 text-sm leading-6 text-zinc-300">
                {/* Tên công ty  */}

                <li className="flex items-start gap-3">
                    <Building2
                    size={18}
                    className="mt-1 shrink-0 text-red-400"
                    aria-hidden="true"
                    />
                    <span>{company.companyName}</span>
                </li>
                

                {/* Mã số thuế  */}

                <li className="flex items-start gap-3">
                    <FileText
                    size={18}
                    className="mt-1 shrink-0 text-red-400"
                    aria-hidden="true"
                    />
                    <span>MST: {company.taxCode || "Đang cập nhật"}</span>
                </li>


                {/* Điạ chỉ doanh nghiệp  */}
                <li className="flex items-start gap-3">
                    <MapPin
                    size={18}
                    className="mt-1 shrink-0 text-red-400"
                    arian-hidden="true"
                    />
                    <span>{company.address} || "Đang cập nhật"</span>
                </li>
            </ul>
            
        </div>
    )
}