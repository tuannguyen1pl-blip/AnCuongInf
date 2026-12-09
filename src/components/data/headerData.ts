import logo from "../../../public/images/logo/Logo.png";
import type {HeaderData} from "../types/header.type"

export const headerData: HeaderData = {
    logo: {
        src: logo,
        alt: "An Cường -  Chữ tín tạo nên thương hiệu",
        path: "/"
    },
    navigation: [
        {id: "home", label: "Trang chủ", path: "/"},
        {id: "company", label: "Doanh nghiệp", path: "/company"},
        {id: "invoice", label: "Tra cứu hóa đơn", path: "/invoice"},
        {id: "payment", label: "Thanh toán", path: "/payment"},
        {id: "documents", label: "Tra cứu hợp đồng", path: "/documents"},
    ],
    contact: {
        id: "contact",
        label: "Liên hệ",
        path: "/contact"
    }
}

