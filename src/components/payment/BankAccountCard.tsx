
// Import icon
import { Copy, Landmark } from "lucide-react";

// Import thư viện thông báo
import { toast } from "sonner";

// Import kiểu dữ liệu
import type { BankAccount } from "../types/bank-account";

// Import component QR
import PaymentQRCode from "./PaymentQRCode";

// Kiểu dữ liệu Props của BankAccountCard
interface BankAccountCardProps {
  account: BankAccount;
}

// Props của một dòng thông tin tài khoản
interface AccountFieldProps {
  label: string;
  value?: string;
  copyable?: boolean;
}

// Hàm xử lý sao chép nội dung
async function copyText(value: string) {
  try {
    // Ghi nội dung vào clipboard của thiết bị
    await navigator.clipboard.writeText(value);

    // Thông báo khi sao chép thành công
    toast.success("Đã sao chép thông tin");
  } catch {
    // Xử lý khi trình duyệt không cho phép sao chép
    toast.error("Không thể sao chép. Vui lòng sao chép thủ công.");
  }
}

// Component nhỏ hiển thị một dòng thông tin
function AccountField({
  label,
  value,
  copyable = false,
}: AccountFieldProps) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border)] py-3">

      {/* Nội dung thông tin */}
      <div className="min-w-0">
        <p className="mb-1 text-sm text-[var(--color-text-secondary)]">
          {label}
        </p>

        <p className="break-words font-semibold text-[var(--color-text)]">
          {value || "Đang cập nhật"}
        </p>
      </div>

      {/* Chỉ hiển thị nút sao chép khi có dữ liệu */}
      {copyable && value && (
        <button
          type="button"
          onClick={() => void copyText(value)}
          aria-label={`Sao chép ${label}`}
          title={`Sao chép ${label}`}
          className="shrink-0 rounded-md p-2 text-[var(--color-text-secondary)] transition-colors hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
        >
          <Copy size={18} aria-hidden="true" />
        </button>
      )}

    </div>
  );
}

// Component chính
export default function BankAccountCard({
  account,
}: BankAccountCardProps) {

  // Kiểm tra đã có thông tin tài khoản cần thiết hay chưa
  const isReady = Boolean(
    account.accountNumber.trim() &&
    account.accountHolder.trim()
  );

  // Hàm sao chép toàn bộ thông tin thanh toán
  function handleCopyAll() {

    // Không sao chép khi thông tin chưa đầy đủ
    if (!isReady) return;

    // Tạo chuỗi thông tin thanh toán
    const paymentInfo = [
      `Ngân hàng: ${account.bankName}`,
      `Chủ tài khoản: ${account.accountHolder}`,
      `Số tài khoản: ${account.accountNumber}`,
      account.branch
        ? `Chi nhánh: ${account.branch}`
        : "",
    ]
      // Loại bỏ những dòng không có nội dung
      .filter(Boolean)

      // Nối các dòng bằng ký tự xuống dòng
      .join("\n");

    void copyText(paymentInfo);
  }

  return (
    // Khung chứa thông tin của một ngân hàng
    <article className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] shadow-sm">

      {/* Phần đầu của card ngân hàng */}
      <div className="flex flex-wrap items-center gap-4 border-b border-[var(--color-border)] p-5 md:p-6">

        {/* Logo hoặc icon ngân hàng */}
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-[var(--color-bg-secondary)] p-2">

          {account.logo ? (
            <img
              src={account.logo}
              alt={`Logo ${account.bankName}`}
              className="h-full w-full object-contain"
            />
          ) : (
            <Landmark
              size={28}
              className="text-[var(--color-secondary)]"
              aria-hidden="true"
            />
          )}

        </div>

        {/* Tên ngân hàng */}
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold text-[var(--color-text)]">
            {account.bankName}
          </h3>

          {account.bankFullName && (
            <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
              {account.bankFullName}
            </p>
          )}
        </div>

        {/* Nhãn tài khoản chính */}
        {account.isPrimary && (
          <span className="rounded-full bg-[var(--color-primary-light)] px-3 py-1 text-xs font-medium text-[var(--color-primary-dark)]">
            Tài khoản chính
          </span>
        )}

      </div>

      {/* Nội dung card: thông tin ngân hàng và QR */}
      <div className="grid grid-cols-1 gap-6 p-5 md:grid-cols-[1fr_300px] md:p-6">

        {/* Cột bên trái: thông tin tài khoản */}
        <div className="min-w-0">

          <AccountField
            label="Chủ tài khoản"
            value={account.accountHolder}
            copyable={isReady}
          />

          <AccountField
            label="Số tài khoản"
            value={account.accountNumber}
            copyable={isReady}
          />

          <AccountField
            label="Ngân hàng"
            value={account.bankName}
            copyable={isReady}
          />

          <AccountField
            label="Chi nhánh"
            value={account.branch}
            copyable={isReady}
          />

          <AccountField
            label="Swiftcode"
            value={account.swiftcode}
            copyable={isReady}
          />

          {/* Nút sao chép toàn bộ thông tin */}
          <button
            type="button"
            onClick={handleCopyAll}
            disabled={!isReady}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--color-button)] px-5 py-3 font-medium text-white transition-colors hover:bg-[var(--color-button-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Copy size={18} aria-hidden="true" />
            Sao chép thông tin thanh toán
          </button>

        </div>

        {/* Cột bên phải: mã QR thanh toán */}
        <PaymentQRCode
          qrImage={account.qrImage}
          bankName={account.bankName}
          enabled={isReady}
        />

      </div>
    </article>
  );
}
