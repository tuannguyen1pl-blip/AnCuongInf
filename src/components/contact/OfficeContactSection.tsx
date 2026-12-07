// import dữ liệu thông tin văn phong
import {officeContact} from "../data/office-contact"
// Tổ chức thông tin thành một mảng để dễ render bằng map
const contactItems = [
    {
        id: "address",
        label: "Địa chỉ",
        value: officeContact.address,

    },
    {
        id: "email",
        label: "Email",
        value: officeContact.email,
    },
    {
        id: "working-hours",
        lable: "Giờ làm việc",
        value: officeContact.workingHours,
    }
]

function OfficeContactSection() {
    return (
        <section>
            <div>
                <div>
                    <h2>Thông tin văn phòng</h2>
                    {/* Chứa danh sách các trường thông tin */}
                    <div>
                        {/* Duyệt qua từng trường trong mảnge contactItems */}
                        {contactItems.map((item) =>
                        {
                            return (
                                // Mỗi trường là một hàng trong flex box
                                <div key={item.id}>
                                    <div>
                                        <p>{item.label}</p>
                                        <p>{item.value}</p>
                                    </div>
                                </div>
                            )
                        }
                        )}
                    </div>

                </div>
            </div>
        </section>
    )
}

export default OfficeContactSection;