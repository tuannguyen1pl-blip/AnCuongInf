import type {
    Employee,
    OfficeContact
} from "../types/contact"

// Thông tin người quản lý
export const manager: Employee = {
    id: "manager-01",
    fullName: "Vương Thị Thảo",
    position: "Quản lý",
    phone: "0987825973",
    email: "congtyancuong86@gmail.com",
    description: "Phụ trách quản lý và trợ các hoạt động kinh doanh, giải quyết thắc mắc và mọi phản ánh của khách hàng!"
};

// Danh sách nhân viên kinh doanh
export const salesTeam: Employee[] =
[
{
    id: "sales-01",
    fullName: "Trương Quang Hạt",
    position: "Nhân viên kinh doanh",
    phone: "0976372460",
    email: "congtyancuong86@gmail.com",
},
{
    id: "sales-02",
    fullName: "Trương Quốc Thắng",
    position: "Nhân viên kinh doanh",
    phone: "0965353863",
    email: "congtyancuong86@gmail.com",

},
{
    id: "sales-03",
    fullName: "Trương Quang Ngọc",
    position: "Nhân viên kinh doanh",
    phone: "0773323746",
    email: "congtyancuong86@gmail.com",

}
]

// Thông tin văn phòng
export const officeContact: OfficeContact = {
    name: "Văn phòng giao dịch",
    address: "Căn T1K1 Chung cư 129 Ban cơ yếu Chính Phủ - Số 51 Quan Nhân - Phường Thanh Xuân - Thành phố Hà Nội",
    phone: "0987825973",
    email: "contyancuong86@gmail.com",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14898.566821308355!2d105.79359428715819!3d21.006994800000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135add2b99fa085%3A0xc804e02fca773aaf!2zQ2h1bmcgY8awIEJhbiBDxqEgWeG6v3UgNTEgUXVhbiBOaMOubg!5e0!3m2!1svi!2s!4v1797012963338!5m2!1svi!2s",
    
    workingHours: [
        {
            day: "Thứ 2 - Thứ 6",
            time: "08:00 - 17:30",
        },
        {
            day: "Thứ 7",
            time: "08:00 - 12:00",
        },
        {
            day: "Chủ nhật",
            time: "Nghỉ",
        }
    ]
}