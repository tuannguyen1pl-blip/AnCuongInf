import {Link} from "react-router"
import type {HeaderLogoData} from "../types/header.type"

interface HeaderLogoProps {
    logo: HeaderLogoData;
}

export default function HeaderLogo(
    {logo}: HeaderLogoProps
) {
    return (
        <Link
        to={logo.path}
        aria-label="An Cường - Trang chủ"
        className="header-logo"
        >
                <img
                src={logo.src}
                alt={logo.alt}
                // className="h-[52px] w-auto object-contain md:h-[58px]" />
                />
        </Link>
    )
}