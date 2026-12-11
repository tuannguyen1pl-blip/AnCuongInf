// Import các component
import ContactHeroSection from "../contact/ContactHeroSection";
import ManagerSection from "../contact/ManagerSection";
import SalesTeamSection from "../contact/SaleTeamSection";
import OfficeContactSection from "../contact/OfficeContactSection";

// Import dữ liệu
import {
  manager,
  salesTeam,
  officeContact,
} from "../data/contacts"

export default function ContactPage() {
  return (
    <div>
      {/* Phần giới thiệu */}
      <ContactHeroSection />

      {/* Bộ phận quản lý */}
      <ManagerSection manager={manager} />

      {/* Đội ngũ kinh doanh */}
      <SalesTeamSection employees={salesTeam} />

      {/* Thông tin văn phòng */}
      <OfficeContactSection office={officeContact} />
    </div>
  );
}