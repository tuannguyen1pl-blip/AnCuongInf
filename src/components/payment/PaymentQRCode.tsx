
import { Download, QrCode } from "lucide-react";

// Khai báo dữ liệu component được phép nhận
interface PaymentQRCodeProps {
  qrImage: string;
  bankName: string;
  enabled: boolean;
}

export default function PaymentQRCode({
  qrImage,
  bankName,
  enabled,
}: PaymentQRCodeProps) {

  // Chỉ hiển thị QR khi có thông tin thanh toán và ảnh QR
  const canShowQR = enabled && Boolean(qrImage.trim());

  return (
    <div className="flex h-full flex-col items-center rounded-xl bg-[var(--color-bg-secondary)] p-6">

      {/* Tiêu đề */}
      <h3 className="mb-4 font-semibold text-[var(--color-text)]">
        Quét mã QR thanh toán
      </h3>

      {/* Khung chứa ảnh QR */}
      <div className="flex aspect-square w-full max-w-56 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3">

        {canShowQR ? (
          // Hiển thị mã QR thực tế
          <img
            src={qrImage}
            alt={`Mã QR thanh toán ${bankName}`}
            className="h-full w-full object-contain"
          />
        ) : (
          // Trạng thái khi chưa có QR
          <div className="flex flex-col items-center gap-2">
            <QrCode
              size={48}
              className="text-[var(--color-text-secondary)]"
              aria-hidden="true"
            />

            <span className="text-sm text-[var(--color-text-secondary)]">
              QR đang cập nhật
            </span>
          </div>
        )}

      </div>

      {/* Nội dung hướng dẫn */}
      <p className="my-4 text-center text-sm text-[var(--color-text-secondary)]">
        {canShowQR
          ? "Sử dụng ứng dụng ngân hàng để quét mã QR."
          : "Mã QR thanh toán hiện chưa được cung cấp."}
      </p>

      {/* Nút tải mã QR */}
      {canShowQR ? (
        <a
          href={qrImage}
          download="an-cuong-payment-qr.png"
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-3 text-sm font-medium text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
        >
          <Download size={18} aria-hidden="true" />
          Tải mã QR
        </a>
      ) : (
        // Vô hiệu hóa nút khi chưa có QR
        <button
          type="button"
          disabled
          className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-3 text-sm opacity-50"
        >
          <Download size={18} aria-hidden="true" />
          Tải mã QR
        </button>
      )}

    </div>
  );
}
