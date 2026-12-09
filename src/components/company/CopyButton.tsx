import { useState } from "react";
import { Copy, Check, AlertCircle } from "lucide-react";

// Khai báo Props
interface CopyButtonProps {
  value: string;
  label?: string;
  language?: "vi" | "en";
  iconOnly?: boolean;
}

export default function CopyButton({
  value,
  label,
  language = "vi",
  iconOnly = false,
}: CopyButtonProps) {

  // Quản lý trạng thái sao chép
  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  // Xác định ngôn ngữ
  const isEnglish = language === "en";

  // Nội dung hiển thị của nút
  const buttonText =
    status === "success"
      ? isEnglish ? "Copied" : "Đã sao chép"
      : status === "error"
        ? isEnglish ? "Copy failed" : "Sao chép thất bại"
        : label || (isEnglish ? "Copy" : "Sao chép");

  // Hàm sao chép vào Clipboard
  const handleCopy = async () => {
    if (!value.trim()) return;

    try {
      await navigator.clipboard.writeText(value);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={!value.trim()}
      title={buttonText}
      aria-label={buttonText}
      className="
        inline-flex shrink-0 items-center justify-center
        gap-2 rounded-lg border
        border-[var(--color-border)]
        px-3 py-2 text-sm font-medium
        text-[var(--color-primary-dark)]
        transition-colors duration-200
        hover:bg-[var(--color-primary-light)]
        disabled:cursor-not-allowed
        disabled:opacity-40
      "
    >
      {/* Thay đổi icon theo trạng thái */}
      {status === "success" ? (
        <Check size={16} />
      ) : status === "error" ? (
        <AlertCircle size={16} />
      ) : (
        <Copy size={16} />
      )}

      {/* Ẩn chữ nếu chỉ muốn hiển thị icon */}
      {!iconOnly && <span>{buttonText}</span>}

      {/* Thông báo trạng thái cho công cụ hỗ trợ đọc màn hình */}
      <span className="sr-only" aria-live="polite">
        {status !== "idle" ? buttonText : ""}
      </span>
    </button>
  );
}