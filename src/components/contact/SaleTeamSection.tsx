// import component hiển thị từng nhân viên
import EmployeeCard from "./EmployeeCard"
// import kiểu dữ liệu nhân viên
import type {Employee} from "../types/employee"
// Khai báo Props của SalesTeamSection
interface SalesTeamSectionProps {
    // Nhận một mảng chưa nhiều đối tượng Employee
    employees: Employee[];
}

// Khai báo component và lấy employee từ props
function SaleTeamSection({employees}: SalesTeamSectionProps) {
    return(
        <section>
            <div>
                <h2>Đội ngũ nhân viên kinh doanh</h2>
                <p>Liên hệ trực tiếp để được tư vấn và nhận báo giá</p>

                {/* Kiểm tra danh sách nhân viên có rỗng không? */}
                {employees.length === 0 ? (
                    <p>Chưa cập nhật thông tin nhân viên kinh doanh</p>
                ): (
                    <div>
                        {employees.map((employee) => (
                            // với mỗi nhân viên, tạo ra một EmployeeCard
                            <EmployeeCard
                            key={employee.id}
                            employee={employee} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    )
}

export default SaleTeamSection;