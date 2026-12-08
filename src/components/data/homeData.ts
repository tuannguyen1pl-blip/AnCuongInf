// import các kiểu dữ liệu
import type {
    HeroData,
    QuickAccessItem,
    CompanyOverviewData,
    HomeCTAData,
    AnnouncementData,
} from "../types/home.type"

// Nội dung phần Hero
export const heroData: HeroData = {
    subtitle: "Cổng thông tin khách hàng",
    title: "AN CƯỜNG",
    slogan: "Giải pháp vật tư doanh nghiệp",
    description: "Cung cấp thông tin doanh nghiệp, tra cứu hóa đơn, thông tin thanh toán và hỗ trợ khách hàng trên mọi nền tảng tập trung"
}

// Nội dung giới thiệu doanh nghiệp
export const companyOverviewData: CompanyOverviewData = {
    title: "Về An Cường",
    description:
    "An Cường cung cấp văn phòng phẩm, vật tư tiêu hao và các giải pháp vật tư phục vụ hoạt động của doanh nghệp.",
    bussinessAreas: [
        "Văn phòng phẩm",
        "Vật tư tiêu hao",
        "Vật tư phục vụ doanh nghiệp"
    ]
}

// Nội dung giới thiệu thanh toán
export const paymentPreviewData:HomeCTAData ={
    title: "Thông tin thanh toán",
    description:
    "Xem thông tin thanh tài khoản ngân hàng, mã QR và hướng dẫn thanh toán chính thức của An Cường.",
    buttonText: "Xem thông tin thanh toán",
    path:"/payment",
}

// Nội dung liên hệ
export const contactSectionData: HomeCTAData = {
    title: "Bạn cần hỗ trợ?",
    description: 
    "Liên hệ ngay với đội ngũ An Cường để được tư vấn và giái đáp các vấn đề trong quá trình giao dịch.",
    buttonText: "Liên hệ ngay",
    path: "/contact"
}