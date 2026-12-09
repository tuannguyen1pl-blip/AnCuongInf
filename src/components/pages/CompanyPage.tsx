// Import dữ liệu
import { companyProfile }
  from "../data/company-profile.data";

// Import các component
import InvoiceInfoCard
  from "../company/InvoiceInfoCard";

import OfficeInfoCard
  from "../company/OfficeInvoiceCard";

import DeliveryInfoCard
  from "../company/DeliveryCard";

import CompanyDocuments
  from "../company/CompanyDocument";

// Import điều hướng
import { Link } from "react-router";

export default function CompanyPage() {

  // Lấy từng nhóm dữ liệu từ object tổng hợp
  const {
    invoiceInformation,
    office,
    delivery,
    documents,
  } = companyProfile;

  return (
    <div
      className="
        min-h-screen
        bg-[var(--color-bg-secondary)]
        text-[var(--color-text)]
      "
    >

      {/* 1. Phần tiêu đề trang */}
      <section
        className="
          border-b
          border-[var(--color-border)]
          bg-[var(--color-bg)]
        "
      >
        <div
          className="
            mx-auto max-w-[1200px]
            px-4 py-10 sm:px-6
          "
        >

          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="
              mb-5 flex items-center gap-2 text-sm
              text-[var(--color-text-secondary)]
            "
          >
            <Link
              to="/"
              className="hover:text-[var(--color-primary)]"
            >
              Trang chủ
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="text-[var(--color-primary)]"
            >
              Thông tin doanh nghiệp
            </span>
          </nav>

          {/* Tiêu đề chính */}
          <h1
            className="
              text-2xl font-bold uppercase
              md:text-3xl
            "
          >
            Thông tin doanh nghiệp
          </h1>

          {/* Đường gạch nhận diện thương hiệu */}
          <div
            className="
              mt-4 h-1 w-16 rounded-full
              bg-[var(--color-primary)]
            "
          />

          {/* Mô tả trang */}
          <p
            className="
              mt-4 max-w-3xl text-sm leading-relaxed
              text-[var(--color-text-secondary)]
              md:text-base
            "
          >
            Cung cấp thông tin chính thức của doanh nghiệp
            phục vụ xuất hóa đơn, giao dịch, chuyển phát
            chứng từ và tra cứu hồ sơ pháp lý.
          </p>

        </div>
      </section>

      {/* 2. Nội dung chính */}
      <div
        className="
          mx-auto max-w-[1200px]
          space-y-10 px-4 py-10 sm:px-6
        "
      >

        {/* Thông tin xuất hóa đơn */}
        <section id="invoice-information">

          <h2
            className="
              mb-5 border-l-4
              border-[var(--color-primary)]
              pl-3 text-xl font-bold
            "
          >
            Thông tin xuất hóa đơn
          </h2>

          {/* Mobile: 1 cột - Desktop: 2 cột */}
          <div
            className="
              grid grid-cols-1 gap-6
              lg:grid-cols-2
            "
          >

            {invoiceInformation.map((information) => (
              <InvoiceInfoCard
                key={information.language}
                information={information}
              />
            ))}

          </div>
        </section>

        {/* Văn phòng và chuyển phát */}
        <section id="office-information">

          <h2
            className="
              mb-5 border-l-4
              border-[var(--color-primary)]
              pl-3 text-xl font-bold
            "
          >
            Thông tin giao dịch và chuyển phát
          </h2>

          <div
            className="
              grid grid-cols-1 gap-6
              lg:grid-cols-2
            "
          >

            {/* Văn phòng giao dịch */}
            <OfficeInfoCard office={office} />

            {/* Địa chỉ nhận chuyển phát */}
            <DeliveryInfoCard delivery={delivery} />

          </div>
        </section>

        {/* Hồ sơ pháp lý */}
        <section id="company-documents">

          <h2
            className="
              mb-5 border-l-4
              border-[var(--color-primary)]
              pl-3 text-xl font-bold
            "
          >
            Hồ sơ pháp lý và tài liệu
          </h2>

          <CompanyDocuments documents={documents} />

        </section>

      </div>
    </div>
  );
}