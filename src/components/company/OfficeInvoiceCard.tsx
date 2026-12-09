import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
} from "lucide-react";

import type { OfficeInformation }
  from "../types/company-profile.types";

interface OfficeInfoCardProps {
  office: OfficeInformation;
}

export default function OfficeInfoCard({
  office,
}: OfficeInfoCardProps) {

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

        <Building2
          size={24}
          className="text-[var(--color-primary)]"
        />

        <h3 className="text-xl font-semibold">
          Văn phòng giao dịch
        </h3>

      </div>

      {/* Tên văn phòng */}
      <p className="mb-5 font-semibold">
        {office.name}
      </p>

      <div className="space-y-5 text-sm">

        {/* Địa chỉ văn phòng */}
        <div className="flex items-start gap-3">
          <MapPin
            size={19}
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
          />

          <div>
            <p className="font-medium">Địa chỉ</p>

            <p className="mt-1 text-[var(--color-text-secondary)]">
              {office.address || "Đang cập nhật"}
            </p>
          </div>
        </div>

        {/* Số điện thoại */}
        <div className="flex items-start gap-3">
          <Phone
            size={19}
            className="shrink-0 text-[var(--color-primary)]"
          />

          <div>
            <p className="font-medium">Điện thoại</p>

            {office.phone ? (
              <a
                href={`tel:${office.phone.replace(/[\s.-]/g, "")}`}
                className="hover:text-[var(--color-primary)]"
              >
                {office.phone}
              </a>
            ) : (
              <span>Đang cập nhật</span>
            )}
          </div>
        </div>

        {/* Email liên hệ */}
        <div className="flex items-start gap-3">
          <Mail
            size={19}
            className="shrink-0 text-[var(--color-primary)]"
          />

          <div className="min-w-0">
            <p className="font-medium">Email</p>

            {office.email ? (
              <a
                href={`mailto:${office.email}`}
                className="break-all hover:text-[var(--color-primary)]"
              >
                {office.email}
              </a>
            ) : (
              <span>Đang cập nhật</span>
            )}
          </div>
        </div>

        {/* Thời gian làm việc */}
        <div className="flex items-start gap-3">
          <Clock
            size={19}
            className="shrink-0 text-[var(--color-primary)]"
          />

          <div>
            <p className="mb-2 font-medium">
              Thời gian làm việc
            </p>

            {office.workingHours.map((item) => (
              <p
                key={item}
                className="
                  mb-1
                  text-[var(--color-text-secondary)]
                "
              >
                {item}
              </p>
            ))}
          </div>
        </div>

      </div>

      {/* Chỉ hiển thị nếu có link Google Maps */}
      {office.mapURL && (
        <a
          href={office.mapURL}
          target="_blank"
          rel="noopener noreferrer"
          className="
            mt-6 inline-flex items-center gap-2
            text-sm font-medium
            text-[var(--color-secondary)]
            hover:underline
          "
        >
          <MapPin size={16} />
          Xem trên Google Maps
          <ExternalLink size={14} />
        </a>
      )}

    </article>
  );
}