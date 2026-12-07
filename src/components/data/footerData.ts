// import các kiểu dữ liệu đã định nghĩa
import type {
    FooterBrandData,
    FooterCompanyData,
    FooterLink,
    FooterContactData,
    FooterSocialLink,
} from "../types/footer.types"

// Thông tin nhận diện thương hiệu
export const footerBrand: FooterBrandData = {
    name: "An Cường",
    logo: "",
    slogan: "Chữ tín tạo nên thương hiệu",
    description: "Cung cấp văn phòng phẩm, vật tư tiêu hao và các giải pháp phục vụ doanh nghiệp"
}

// Thông tin pháp nhân doanh nghiệp
export const footerCompany: FooterCompanyData = {
    companyName: "Công ty TNHH Đầu tư và dịch vụ An Cường",
    taxCode: "0107275078",
    address: "P403, tòa nhà Ocean Park, số 1 Đào Duy Anh, Phường Kim Liên, Thành phố Hà Nội, Việt Nam"
}

// Danh sách liên kết hỗ trợ khách hàng
export const footerLinks: FooterLink[] = [
    {
        label: "Trang chủ",
        path: "/",
    },
    {
        label: "Thông tin doanh nghiệp",
        path: "/company",
    },
    {
        label: "Tra cứu hóa đơn",
        path: "/invoice",
    },
    {
        label: "Thông tin thanh toán",
        path: "/payment",
    },
    {
        label: "Tài liệu và biểu mẫu",
        path: "/documents",
    },
    {
        label: "Liên hệ",
        path: "/contact",
    }
]

// Thông tin liên hệ và giờ làm việc
export const footerContact: FooterContactData = {
    phone: "",
    email: "",

    workingHours: [
        {
            day: "Thứ 2 - Thứ 6",
            time: "08:00 - 17h:30",
            isClosed: false,
        },
        {
            day: "Thứ 7",
            time: "08:00 - 12:00",
            isClosed: false,
        },
        {
            day: "Chủ nhật",
            time: "Nghỉ",
            isClosed: true,
        }
    ]
}

// Danh sách mạng xã hội
export const footerSocialLinks: FooterSocialLink[] = [
    {
        platform: "facebook",
        label: "Facebook",
        url: "",
    },
    {
        platform: "zalo",
        label: "Zalo",
        url: "",
    }
]

// Danh sách liên kết pháp lý
export const footerLegalLinks: FooterLink[] = [
    {
        label: "Chính sách bảo mật",
        path: "/privacy-policy",
    },
    {
        label: "Điều khoản sử dụng",
        path: "/terms-of-use"
    }
]