// Import các kiểu dữ liệu
import type {
  HeroData,
  QuickAccessItem,
  CompanyOverviewData,
  HomeCTAData,
  AnnouncementData,
} from "../types/home.type";

// Nội dung phần Hero
export const heroData: HeroData = {
  subtitle: "Cổng thông tin khách hàng",
  title: "AN CƯỜNG",
  slogan: "Giải pháp vật tư doanh nghiệp",
  description:
    "Cung cấp thông tin doanh nghiệp, tra cứu hóa đơn, thông tin thanh toán và hỗ trợ khách hàng trên một nền tảng tập trung.",
};

// Danh sách các tiện ích truy cập nhanh
export const quickAccessData: QuickAccessItem[] = [
  {
    id: "company",
    title: "Thông tin doanh nghiệp",
    description: "Thông tin pháp lý và hồ sơ doanh nghiệp.",
    path: "/company",
    icon: "company",
  },
  {
    id: "invoice",
    title: "Tra cứu hóa đơn",
    description: "Tra cứu thông tin hóa đơn điện tử.",
    path: "/invoice",
    icon: "invoice",
  },
  {
    id: "payment",
    title: "Thông tin thanh toán",
    description: "Tài khoản ngân hàng và mã QR thanh toán.",
    path: "/payment",
    icon: "payment",
  },
  {
    id: "documents",
    title: "Tài liệu & biểu mẫu",
    description: "Xem và tải xuống các tài liệu cần thiết.",
    path: "/documents",
    icon: "document",
  },
  {
    id: "contact",
    title: "Liên hệ hỗ trợ",
    description: "Kết nối với đội ngũ nhân viên An Cường.",
    path: "/contact",
    icon: "contact",
  },
];

// Nội dung giới thiệu doanh nghiệp
export const companyOverviewData: CompanyOverviewData = {
  title: "Về An Cường",
  description:
    "An Cường cung cấp văn phòng phẩm, vật tư tiêu hao và các giải pháp vật tư phục vụ hoạt động của doanh nghiệp.",
  businessAreas: [
    "Văn phòng phẩm",
    "Vật tư tiêu hao",
    "Vật tư phục vụ doanh nghiệp",
  ],
};

// Nội dung giới thiệu thanh toán
export const paymentPreviewData: HomeCTAData = {
  title: "Thông tin thanh toán",
  description:
    "Xem thông tin tài khoản ngân hàng, mã QR và hướng dẫn thanh toán chính thức của An Cường.",
  buttonText: "Xem thông tin thanh toán",
  path: "/payment",
};

// Nội dung liên hệ
export const contactSectionData: HomeCTAData = {
  title: "Bạn cần hỗ trợ?",
  description:
    "Liên hệ với đội ngũ An Cường để được tư vấn và giải đáp các vấn đề trong quá trình giao dịch.",
  buttonText: "Liên hệ ngay",
  path: "/contact",
};

// Danh sách thông báo
// Tạm thời để trống khi chưa có thông báo chính thức
export const announcementData: AnnouncementData[] = [];