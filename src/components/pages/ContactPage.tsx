// import component hiển thị tiêu đề trang liên hệ
import ContactHeroSection from "../contact/ContactHeroSection"

// import component hiển thị người quản lý
import ManagerSection from "../contact/ManagerSection"

// import component hiển thị danh sách nhân viên kinh doanh
import SaleTeamSection from "../contact/SaleTeamSection"

// Import Coponent hiển thị thông tin văn phòng
import OfficeContactSection from "../contact/OfficeContactSection"

// Import trực tiếp mảng dữ liệu nhân viên từ thư mục data
import {employees} from "../data/employees"

function ContactPage() {
    // Tìm người đầu tiền có role là "manager".
    // fnd() trả về một đối đượng hoặc undefined.

    const manager = employees.find(
        (employee) => employee.role === "manager"
    )

    // Lọc toàn bộ những người có role là "sale"
    // filter() trả về một mảng nhân viên mới

    const saleTeam = employees.filter(
        (employee) => employee.role === "sales"
    )

    // Trả về giao diện của trang liên hệ
    return (
        <>
                <div>
            {/* Hiển thị tiêu đề trang */}
            <ContactHeroSection /> 

            {/* Truyền thông tin người quản lý xuống component con */}
            <ManagerSection manager={manager} />

            {/* Truyền danh sách nhân viên xuống component con */}
            <SaleTeamSection employees={saleTeam} />

            {/* Hiển thị thông tin liên hệ chung của văn phòng */}
            <OfficeContactSection />

        </div>

        </>
    )
}
// export để AppRoutes có thể sử dụng ContactPage.
export default ContactPage;