import type { Employee } from "../types/contact";

// Khai báo props truyền vào component
interface EmployeeCardProps {
  employee: Employee;
}

export default function EmployeeCard({
  employee,
}: EmployeeCardProps) {
  return (
    <article
      className="
        flex h-full flex-col items-center
        rounded-2xl border
        border-[var(--color-border)]
        bg-white p-6 text-center
        shadow-sm transition-all duration-300
        hover:-translate-y-1 hover:shadow-lg
        hover:border-[var(--color-primary)]
      "
    >
      {/* Ảnh đại diện */}
      <div
        className="
          mb-5 flex h-28 w-28
          items-center justify-center
          overflow-hidden rounded-full
          bg-[var(--color-primary-light)]
        "
      >
        {employee.avatar ? (
          <img
            src={employee.avatar}
            alt={employee.fullName}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <span
            className="
              text-3xl font-bold
              text-[var(--color-primary-dark)]
            "
          >
            {employee.fullName.charAt(0)}
          </span>
        )}
      </div>

      {/* Họ và tên */}
      <h3 className="text-xl font-bold text-[var(--color-text)]">
        {employee.fullName}
      </h3>

      {/* Chức vụ */}
      <p className="mt-1 text-sm font-medium text-[var(--color-primary-dark)]">
        {employee.position}
      </p>

      {/* Đường phân cách */}
      <hr className="my-5 w-full border-[var(--color-border)]" />

      {/* Thông tin liên hệ */}
      <div className="mb-6 w-full space-y-2 text-sm">
        {employee.phone ? (
          <a
            href={`tel:${employee.phone}`}
            className="block hover:text-[var(--color-primary)]"
          >
            {employee.phone}
          </a>
        ) : (
          <p className="text-gray-400">
            Đang cập nhật số điện thoại
          </p>
        )}

        {employee.email && (
          <a
            href={`mailto:${employee.email}`}
            className="
              block break-all
              text-[var(--color-text-secondary)]
              hover:text-[var(--color-primary)]
            "
          >
            {employee.email}
          </a>
        )}
      </div>

      {/* Nút gọi điện */}
      {employee.phone && (
        <a
          href={`tel:${employee.phone}`}
          className="
            mt-auto w-full rounded-lg
            bg-[var(--color-button)]
            px-4 py-3 font-medium text-white
            transition-colors
            hover:bg-[var(--color-button-hover)]
          "
        >
          Gọi điện ngay
        </a>
      )}
    </article>
  );
}