import {NavLink} from "react-router"
import type {NavigationItem} from "../types/header.type"

interface DesktopNavigationProps {
    items: NavigationItem[]
}

export default function DesktopNavigation(
    {items}: DesktopNavigationProps
) {
    return (
        <nav 
        aria-label="Điều hướng chính"
        className="hidden items-center gap-2 lg:flex"
        >
            {items.map((item)=> (
                <NavLink
                key={item.id}
                to={item.path}
                end={item.path === "/"}
                className={({isActive})=> 
                `
                rounded-lg px-4 py-2 text-sm font-medium
                transition-all duration-200
                ${
                    isActive
                    ? "bg-[var(--color-header-active)] text-white shadow-sm"
                    : "text-[var(--color-header-text)] hover:gt-white/5 hover:text-white"
                }
                `
                }
                >
                {item.label}
                </NavLink>
            ))}
        </nav>
    )
}