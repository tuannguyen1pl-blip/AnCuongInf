import type { Employee } from "../types/contact";

interface ManagerSectionProps {
  manager: Employee;
}

export default function ManagerSection({
  manager,
}: ManagerSectionProps) {
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">

        {/* Tiêu đề section */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase text-[var(--color-primary-dark)]">
            Management
          </p>

          <h2 className="text-3xl font-bold">
            Bộ phận quản lý
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 bg-[var(--color-primary)]" />
        </div>

        {/* Thẻ quản lý */}
        <div
          className="
            mx-auto flex max-w-3xl
            flex-col items-center gap-8
            rounded-2xl border
            border-[var(--color-border)]
            bg-white p-8 shadow-sm
            md:flex-row
          "
        >
          {/* Ảnh đại diện */}
          <div
            className="
              flex h-44 w-44 shrink-0
              items-center justify-center
              overflow-hidden rounded-xl
              bg-[var(--color-primary-light)]
            "
          >
            {manager.avatar ? (
              <img
                src={manager.avatar}
                alt={manager.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-5xl font-bold text-[var(--color-primary-dark)]">
                {manager.fullName.charAt(0)}
              </span>
            )}
          </div>

          {/* Thông tin quản lý */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold">
              {manager.fullName}
            </h3>

            <p className="mt-2 font-medium text-[var(--color-primary-dark)]">
              {manager.position}
            </p>

            <p className="my-4 leading-relaxed text-[var(--color-text-secondary)]">
              {manager.description}
            </p>

            {manager.phone && (
              <a
                href={`tel:${manager.phone}`}
                className="block font-medium"
              >
                {manager.phone}
              </a>
            )}

            {manager.email && (
              <a
                href={`mailto:${manager.email}`}
                className="mt-2 block break-all text-sm"
              >
                {manager.email}
              </a>
            )}

            {manager.phone && (
              <a
                href={`tel:${manager.phone}`}
                className="
                  mt-5 inline-block rounded-lg
                  bg-[var(--color-button)]
                  px-6 py-3 text-white
                  hover:bg-[var(--color-button-hover)]
                "
              >
                Liên hệ ngay
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}