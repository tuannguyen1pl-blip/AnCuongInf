import { Link, NavLink } from "react-router";

const navigation = [
    {label: "Trang chủ", path: "/"},
    {label: "Doanh nghiệp", path: "/company"},
    {label: "Hóa đơn", path: "/invoice"},
    {label: "Thanh toán", path: "payment"},
    {label: "Tài liệu", path: "/documents"},
    {label: "Liên hệ", path: "/contact"},
];

function Header() {
    return(
        <header className="bg-[#D6D8D9] justify-between ">
            <div className="max-w-7xl mx-auto">
                            <div className ="flex justify-between">
                {/* 1. Logo cà tên công ty */}
                <Link to="/">
                <img src="public/images/logo/Logo.png" alt="" 
                className="h-[60px]
                w-[104px]
                object-cover
                object-[center_48%
                md:h-[64px]
                md:w[112px]
                "/>
                </Link>

                <nav className="flex gap-10 ">
                    {navigation.map((item)=>
                    (<NavLink
                    className="flex items-center"
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}>
                        {item.label}
                    </NavLink>))}
                </nav>
            </div>

            </div>
        </header>
    );
}

export default Header;