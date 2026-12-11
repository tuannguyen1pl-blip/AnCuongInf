// Import các component con
// import FooterBrand from "./FooterBrand";
import FooterCompany from "./FooterCompany";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";

// Import toàn bộ dữ liệu Footer
import {
  footerBrand,
  footerCompany,
  footerLinks,
  footerContact,
  // footerSocialLinks,
  footerLegalLinks,
} from "../../data/footerData";

export default function Footer() {
  return (
    // Thẻ footer mang ý nghĩa ngữ nghĩa HTML
    <footer className="bg-zinc-900 text-zinc-300">

      {/* Phần nội dung chính của Footer */}
      <div
        className="
          mx-auto max-w-7xl
          px-4 py-12
          sm:px-6
          lg:px-8
        "
      >

        {/* Grid responsive chia bố cục Footer */}
        <div
          className="
            grid grid-cols-1 gap-10
            sm:grid-cols-1
            lg:grid-cols-3
          "
        >

          {/* Cột 1: Nhận diện thương hiệu */}
          {/* <FooterBrand
            brand={footerBrand}
            socialLinks={footerSocialLinks}
          /> */}

          {/* Cột 2: Thông tin doanh nghiệp */}
          <FooterCompany company={footerCompany} />

          {/* Cột 3: Hỗ trợ khách hàng */}
          <FooterLinks
            title="Hỗ trợ khách hàng"
            links={footerLinks}
          />

          {/* Cột 4: Thông tin liên hệ */}
          <FooterContact contact={footerContact} />

        </div>

      </div>

      {/* Phần bản quyền và liên kết pháp lý */}
      <FooterBottom
        companyName={footerBrand.name}
        links={footerLegalLinks}
      />

    </footer>
  );
}