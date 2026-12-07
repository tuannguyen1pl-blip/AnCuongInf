// import các icon
// import {Phone, Mail, Clock} from "lucide-react";

// import kiểu dữ liệu liên hệ
import type {FooterContactData} from "../../types/footer.types"

// Khái báo props
interface FooterContactProps {
    contact: FooterContactData;
}

export default function FooterContact(
    {contact}: FooterContactProps
) {
    return (
        <div className="space-y-4">
            {/* Tiêu đề */}
            <h2 className="text-base font-semibold upercase ">
                Liên hệ
            </h2>
            {/* Đường gạch trang trí */}
            <div className="h-0.5 w-8 bg-red-600" />
            <div className="space-y-4 text-sm text-zinc-200">
                {/* Số điện thoại */}
                <div className="flex items-center gap-3">


                    {/* Cho phép khách hàng bấm để gọi điện */}
                    {contact.phone ? (
                        <a 
                        href={`tel:${contact.phone.replace(/[\s.-]/g,"")}`}
                        className="transition-colors hover:text-red-400"
                        >{contact.phone}</a>
                    ): (<span>Đang cập nhật</span>)}

                </div>
                {/* Nhóm thời gian làm việc */}
                <div className="flex items-center gap-3">
                    <span className="font-medium">
                        Thời gian làm việc
                    </span>
                </div>
                {/* Danh sách thời gian làm việc */}
                <ul className="space-y-2">
                    {/* Duyệt qua mảng workingHours */}
                    {contact.workingHours.map((item) =>(
                        <li
                            key={item.day}
                            className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                                {/* Ngày làm việc */}
                                <span className="text-zinc-400">
                                    {item.day}
                                </span>
                                {/* Màu chữ thay đổi theo trạng thái */}
                                <span className={
                                    item.isClosed
                                    ? "text-red-400"
                                    : "text-zinc-200"
                                }>
                                    {item.time}
                                </span>
                            </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}