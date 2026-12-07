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
        <header className="bg-[#E5E8CE] text-[#30452E]">
            <div className ="flex justify-between">
                {/* 1. Logo cà tên công ty */}
                <Link to="/">
                <span>AN CUONG JSC</span>
                </Link>

                <nav className="flex gap-10">
                    {navigation.map((item)=>
                    (<NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}>
                        {item.label}
                    </NavLink>))}
                </nav>
            </div>
        </header>
    );
}

export default Header;