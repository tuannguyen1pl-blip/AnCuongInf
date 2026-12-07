// import component dùng để hiển thị thông tin nhân viên
import EmployeeCard from "./EmployeeCard"
// Import kiểu dữ liệu Employee
import type {Employee} from "../types/employee"

// Định nghĩa Props mà ManagerSection nhận được
interface ManagerSectionProps {
    // Manager có thể là một manager hoặc undefined
    // trong trường hợp không tìm thấy người quản lý
    manager: Employee | undefined;
}

// Khai báo Component và lấy manager từ Props
function ManagerSection({manager}: ManagerSectionProps) {
    // Nếu không có dữ liệu quản lý thì không ren dersection
    if(!manager) {
        return null;
    }
    // nếu có dữ liệu, trả về giao diện
    return(
        <section className="py-8">
            <div className="mx-auto max-w-[1200px] px-4">
                <h2 className="text-2xl font-bold">Quản lý kinh doanh</h2>
                <p className="mt-2">Phụ trách điều phối và hỗ trợ khách hàng</p>
                <div className="mt-6 max-w-3xl">
                    <EmployeeCard employee={manager} />
                </div>
            </div>
        </section>
    )
}

export default ManagerSection;