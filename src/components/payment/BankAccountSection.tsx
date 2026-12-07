
// Import kiểu dữ liệu
import type { BankAccount } from "../types/bank-account";

// Import component hiển thị tài khoản
import BankAccountCard from "./BankAccountCard";

// Khai báo Props
interface BankAccountSectionProps {
  accounts: BankAccount[];
}

export default function BankAccountSection({
  accounts,
}: BankAccountSectionProps) {
  return (
    <section className="space-y-6">

      {/* Tiêu đề phần tài khoản ngân hàng */}
      <div>
        <h2 className="text-xl font-bold text-[var(--color-text)] md:text-2xl">
          Tài khoản ngân hàng
        </h2>

        <div className="my-3 h-1 w-10 rounded-full bg-[var(--color-primary)]" />

        <p className="text-sm text-[var(--color-text-secondary)]">
          Vui lòng thực hiện chuyển khoản vào tài khoản được
          doanh nghiệp công bố chính thức.
        </p>
      </div>

      {/* Kiểm tra danh sách có dữ liệu hay không */}
      {accounts.length > 0 ? (

        // Danh sách tài khoản ngân hàng
        <div className="space-y-6">

          {/* Duyệt qua toàn bộ tài khoản */}
          {accounts.map((account) => (
            <BankAccountCard
              key={account.id}
              account={account}
            />
          ))}

        </div>
      ) : (
        // Hiển thị khi chưa có tài khoản nào
        <div className="rounded-xl border border-[var(--color-border)] p-8 text-center text-[var(--color-text-secondary)]">
          Thông tin tài khoản ngân hàng đang được cập nhật.
        </div>
      )}

    </section>
  );
}
