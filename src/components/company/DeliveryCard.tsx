import { Package, Info } from "lucide-react";

import type { DeliveryInformation }
  from "../types/company-profile.types";

import CopyButton from "./CopyButton";

interface DeliveryInfoCardProps {
  delivery: DeliveryInformation;
}

export default function DeliveryInfoCard({
  delivery,
}: DeliveryInfoCardProps) {

  // Tạo danh sách các trường cần hiển thị
  const fields = [
    {
      id: "recipient",
      label: "Người nhận",
      value: delivery.recipient,
    },
    {
      id: "company",
      label: "Đơn vị",
      value: delivery.companyName,
    },
    {
      id: "phone",
      label: "Số điện thoại",
      value: delivery.phone,
    },
    {
      id: "address",
      label: "Địa chỉ nhận chuyển phát",
      value: delivery.address,
    },
  ];

  // Kiểm tra dữ liệu đã đầy đủ chưa
  const isComplete = fields.every(
    (field) => field.value.trim() !== ""
  );

  // Tạo nội dung sao chép
  const copyText = fields
    .map((field) => `${field.label}: ${field.value}`)
    .join("\n");

  return (
    <article
      className="
        h-full rounded-xl border
        border-[var(--color-border)]
        bg-[var(--color-bg)]
        p-6 shadow-sm
      "
    >
      {/* Tiêu đề */}
      <div className="mb-6 flex items-center gap-3">

        <Package
          size={24}
          className="text-[var(--color-primary)]"
        />

        <h3 className="text-xl font-semibold">
          Địa chỉ nhận chuyển phát nhanh
        </h3>

      </div>

      {/* Hiển thị danh sách thông tin */}
      <dl className="space-y-4">

        {fields.map((field) => (

          <div
            key={field.id}
            className="
              border-b
              border-[var(--color-border)]
              pb-3
            "
          >
            <dt
              className="
                mb-1 text-sm
                text-[var(--color-text-secondary)]
              "
            >
              {field.label}
            </dt>

            <dd className="break-words font-medium">
              {field.value || "Đang cập nhật"}
            </dd>
          </div>

        ))}

      </dl>

      {/* Ghi chú khi gửi chứng từ */}
      {delivery.note && (
        <div
          className="
            mt-5 flex items-start gap-2
            rounded-lg
            bg-[var(--color-bg-secondary)]
            p-3 text-sm
            text-[var(--color-text-secondary)]
          "
        >
          <Info
            size={18}
            className="shrink-0"
          />

          <p>{delivery.note}</p>

        </div>
      )}

      {/* Nút sao chép thông tin chuyển phát */}
      <div className="mt-5">

        <CopyButton
          value={isComplete ? copyText : ""}
          label="Sao chép thông tin gửi hàng"
        />

      </div>

    </article>
  );
}