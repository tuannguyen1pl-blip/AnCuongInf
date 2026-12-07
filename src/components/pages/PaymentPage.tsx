
// Import các component thuộc trang thanh toán
import PaymentHeroSection from "../payment/PaymentHeroSection";

import BankAccountSection from "../payment/BankAccountSection";

import PaymentGuideSection from "../payment/PaymentGuideSection";

import PaymentNoteSection from "../payment/PaymentNoteSection";

// Import dữ liệu tài khoản ngân hàng
import { bankAccounts } from "../data/bank-account"

// Component trang thanh toán
export default function PaymentPage() {
  return (
    <div className="bg-[var(--color-bg)]">

      {/* Phần tiêu đề trang */}
      <PaymentHeroSection />

      {/* Container chứa nội dung chính */}
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 md:space-y-16 md:py-14 lg:px-8">

        {/* Thông tin tài khoản ngân hàng */}
        <BankAccountSection accounts={bankAccounts} />

        {/* Hướng dẫn thanh toán */}
        <PaymentGuideSection />

        {/* Lưu ý thanh toán */}
        <PaymentNoteSection />

      </div>

    </div>
  );
}
