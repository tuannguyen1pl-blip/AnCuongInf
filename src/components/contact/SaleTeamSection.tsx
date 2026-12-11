import EmployeeCard from "./EmployeeCard";
import type { Employee } from "../types/contact";

interface SalesTeamSectionProps {
  employees: Employee[];
}

export default function SalesTeamSection({
  employees,
}: SalesTeamSectionProps) {
  return (
    <section
      className="
        bg-[var(--color-bg-secondary)]
        px-4 py-14 md:py-20
      "
    >
      <div className="mx-auto max-w-6xl">

        {/* Tiêu đề */}
        <div className="mb-10 text-center">
          <p className="mb-2 text-sm font-semibold uppercase text-[var(--color-primary-dark)]">
            Sales Team
          </p>

          <h2 className="text-3xl font-bold">
            Đội ngũ kinh doanh
          </h2>

          <div className="mx-auto mt-4 h-1 w-12 bg-[var(--color-primary)]" />

          <p className="mt-4 text-[var(--color-text-secondary)]">
            Liên hệ trực tiếp với nhân viên kinh doanh
            để được tư vấn và hỗ trợ.
          </p>
        </div>

        {/* Danh sách nhân viên */}
        <div
          className="
            grid grid-cols-1 gap-6
            sm:grid-cols-2
            lg:grid-cols-3
          "
        >
          {employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              employee={employee}
            />
          ))}
        </div>
      </div>
    </section>
  );
}