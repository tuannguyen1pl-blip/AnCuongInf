import type {
  OfficeContact,
} from "../types/contact";

interface OfficeContactSectionProps {
  office: OfficeContact;
}

export default function OfficeContactSection({
  office,
}: OfficeContactSectionProps) {

  // Tạo đường dẫn tìm kiếm địa chỉ trên Google Maps
  const directionsUrl =
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.address)}`;

  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Tiêu đề */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase text-[var(--color-primary-dark)]">
            Our Office
          </p>

          <h2 className="text-3xl font-bold">
            Thông tin văn phòng
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 bg-[var(--color-primary)]" />
        </div>

        {/* Chia bố cục hai cột */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">

          {/* Cột thông tin */}
          <div
            className="
              space-y-6 rounded-2xl border
              border-[var(--color-border)]
              bg-[var(--color-bg-secondary)] p-8
            "
          >
            <h3 className="text-xl font-bold text-[var(--color-primary-dark)]">
              {office.name}
            </h3>

            {/* Địa chỉ */}
            <div>
              <h4 className="mb-2 font-semibold">
                Địa chỉ
              </h4>

              <p className="leading-relaxed text-[var(--color-text-secondary)]">
                {office.address}
              </p>
            </div>

            {/* Điện thoại */}
            {office.phone && (
              <div>
                <h4 className="mb-2 font-semibold">
                  Điện thoại
                </h4>

                <a href={`tel:${office.phone}`}>
                  {office.phone}
                </a>
              </div>
            )}

            {/* Email */}
            {office.email && (
              <div>
                <h4 className="mb-2 font-semibold">
                  Email
                </h4>

                <a
                  href={`mailto:${office.email}`}
                  className="break-all"
                >
                  {office.email}
                </a>
              </div>
            )}

            <hr className="border-[var(--color-border)]" />

            {/* Thời gian làm việc */}
            <div>
              <h4 className="mb-4 font-semibold">
                Thời gian làm việc
              </h4>

              <div className="space-y-3">
                {office.workingHours.map((item) => (
                  <div
                    key={item.day}
                    className="
                      flex justify-between gap-3
                      text-sm
                      text-[var(--color-text-secondary)]
                    "
                  >
                    <span>{item.day}</span>
                    <span className="font-medium">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Cột Google Maps */}
          <div
            className="
              relative min-h-[350px]
              overflow-hidden rounded-2xl
              border border-[var(--color-border)]
              bg-[var(--color-bg-secondary)]
            "
          >
            {office.mapUrl ? (
              <iframe
                src={office.mapUrl}
                title="Vị trí văn phòng An Cường"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-6">
                <p className="text-gray-500">
                  Bản đồ văn phòng
                </p>
              </div>
            )}

            {/* Nút mở Google Maps */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                absolute bottom-4 right-4
                rounded-lg
                bg-[var(--color-button)]
                px-5 py-3 text-sm
                font-medium text-white shadow-lg
                hover:bg-[var(--color-button-hover)]
              "
            >
              Xem đường đi
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}