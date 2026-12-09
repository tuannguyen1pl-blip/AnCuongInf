// Import các Component
import HeroSection from "../home/HeroSection";
import QuickAccessSection from "../home/QuickAccessSection";
import CompanyOverviewSection from "../home/CompanyOverviewSection";
import PaymentPreviewSection from "../home/PaymentPreviewSection";
import AnnouncementSection from "../home/AnnouncementSection";
import ContactSection from "../home/ContactSection";

// Import dữ liệu trang chủ
import {
  heroData,
  quickAccessData,
  companyOverviewData,
  paymentPreviewData,
  announcementData,
  contactSectionData,
} from "../data/homeData";

export default function HomePage() {
  return (
    <>
      {/* 1. Giới thiệu thương hiệu */}
      <HeroSection data={heroData} />

      {/* 2. Các tiện ích truy cập nhanh */}
      <QuickAccessSection items={quickAccessData} />

      {/* 3. Giới thiệu doanh nghiệp */}
      <CompanyOverviewSection data={companyOverviewData} />

      {/* 4. Thông tin thanh toán */}
      <PaymentPreviewSection data={paymentPreviewData} />

      {/* 5. Thông báo */}
      <AnnouncementSection items={announcementData} />

      {/* 6. Liên hệ hỗ trợ */}
      <ContactSection data={contactSectionData} />
    </>
  );
}