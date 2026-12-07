// import kiểu dữ liệu nhân viên
import type {Employee} from "../types/employee"

// Định nghĩa Props của Component
interface EmployeeCardProps {
    employee: Employee;
}

// Khai báo component và nhận employee từ Props
function EmployeeCard({employee}: EmployeeCardProps) {
    // Kiểm tra nhân viên này có phải quản lý không
    const isManager = employee.role === "manager";
    return (
        <article
        className={`
            flex h-full flex-col gap-6 rounded-xl border
            border-border bg-surface p-6 shadow-sm
            transition-shadow duration-200 hover:shadown-md
            ${isManager ? "md:flex-row md:items-center": ""}
            `}
        >
            <div
            className="flex flex-col items-center gap-2 text-center"
            >
                {employee.avatar ? (
                    <img
                    className="h-24 w-24 items-center justify-center rounded-full" 
                    src={employee.avatar}
                    alt={`Ảnh của ${employee.fullname}`}
                    />

                ): (
                    <div>
                    </div>
                )}

                {/* Hiển thị họ và tên nhân viên */}
                <h3 className="mt-2 text-lg font-semibold">{employee.fullname}</h3>
                {/* Hiển thị chức vụ nhân viên */}
                <p className="text-sm font-medium">{employee.position}</p>
                {/* Chỉ hiển thị mô tả nếu dữ liệu tồn tại */}
                {employee.responsibility && (
                    <p>{employee.responsibility}</p>
                )}
            </div>


            {/* Phần 2: Thông tin liên hệ */}
                <div>
                    <span>
                        {employee.phone}
                    </span>

                </div>
        </article>
    )

}

export default EmployeeCard;