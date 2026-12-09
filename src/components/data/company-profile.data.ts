import type {CompanyProfile} from "../types/company-profile.types"
export const companyProfile: CompanyProfile = {
    // 1. Thông tin xuất hóa đơn
    invoiceInformation: [
        // Thông tin tiếng việt
        {
            language: "vi",
            title: "Thông tin xuất hóa đơn - Tiếng Việt",

            fields: [
                {
                    id: "company-name",
                    label: "Tên doanh nghiệp",
                    value: "CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ AN CƯỜNG"
                },
                {
                    id: "tax-code",
                    label: "Mã số thuế",
                    value: "0107275078"
                },
                {
                    id: "address",
                    label: "Địa chỉ đăng ký kinh doanh",
                    value: "P403, tòa nhà Ocean Park, số 1 Đào Duy Anh, Phường Kim Liên, Thành phố Hà Nội, Việt Nam"
                },
                {
                    id: "email",
                    label: "Email nhận hóa đơn",
                    value: "congtyancuong86@gmail.com"
                }
            ]
        },

        // Thông tin tiếng Anh
        {
            language: "en",
            title: "Invoice Information - English",
            fields: [
                {
                    id: "company-name",
                    label: "Company name",
                    value: "AN CUONG INVESTMENT AND SERVICE COMPANY LIMITED"
                },
                {
                    id: "tax-code",
                    label: "Tax code",
                    value: "0107275078"
                },
                {
                    id: "address",
                    label: "Registered address",
                    value: "Room 403, Ocean Park Building, No. 1 Dao Duy Anh Street, Kim Lien Ward, Hanoi, Vietnam"
                },
                {
                    id: "email",
                    label: "Invoice email",
                    value: "congtyancuong86@gmail.com"
                }
            ]
        }
    ],

    // 2. Văn phòng giao dịch
    office: {
        name: "Văn phòng giao dịch An Cường",
        address: "Căn T1K1 Chung cư 129 Ban cơ yếu Chính Phủ - 51 Quan Nhân - Phường Thanh Xuân - Thành phố Hà Nội",
        phone: "0987825973",
        email: "congtyancuong86@gmail.com",

        workingHours: [
            "Thứ 2 - Thứ 6: 08:00 - 17:30",
            "Thứ 7: 08:00 - 12:00",
        ],

        // Đường dẫn googlemap
        mapURL: "https://maps.app.goo.gl/FLQDWoT9xiRwgowq9",
    },

    // 3. Địa chỉ nhận chuyển phát nhanh
    delivery: {
        recipient: "Nguyễn Tuấn",
        companyName: "CÔNG TY TNHH ĐẦU TƯ VÀ DỊCH VỤ AN CƯỜNG",
        phone: "0359215213",
        address: "Căn T1K1 Chung cư 129 Ban cơ yếu Chính Phủ - 51 Quan Nhân - Phường Thanh Xuân - Thành phố Hà Nội",
        note: "Vui lòng ghi rõ thông tin đơn vị gửi chứng từ!",

    },

    // Hồ sơ pháp lý
    documents: [
        {
            id: "DOC001",
            title: "Giấy chứng nhận đăng ký doanh nghiệp",
            description: "Hồ sơ đăng ký doanh nghiệp của An Cường",
            fileURL: "",
            fileName: ""
        },
        {
            id: "DOC002",
            title: "Thông tin doanh nghiệp",
            description: "Thông tin phục vụ giao dịch với đối tác",
            fileURL: "",
            fileName: ""
        }
    ]
}