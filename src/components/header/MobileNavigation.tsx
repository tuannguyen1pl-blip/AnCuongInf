import { NavLink } from "react-router";
import { Phone } from "lucide-react";
import type { NavigationItem } from "../types/header.type"

interface MobileNavigationProps {
  items: NavigationItem[];
  contact: NavigationItem;
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNavigation({
  items,
  contact,
  isOpen,
  onClose,
}: MobileNavigationProps) {
  return (
    <nav
      id="mobile-navigation"
      aria-label="Điều hướng điện thoại"
      className={`
        lg:hidden
        ${isOpen ? "block" : "hidden"}
        border-t border-[var(--color-header-border)]
        bg-[var(--color-header-surface)]
      `}
    >
      <div className="site-container space-y-2 py-4">
        {items.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            end={item.path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `
                block rounded-lg px-4 py-3 text-sm font-medium
                transition-colors
                ${
                  isActive
                    ? "bg-[var(--color-header-active)] text-white"
                    : "text-[var(--color-header-text)] hover:bg-white/5"
                }
              `
            }
          >
            {item.label}
          </NavLink>
        ))}

        <NavLink
          to={contact.path}
          onClick={onClose}
          className="
            mt-3 flex items-center justify-center gap-2
            rounded-lg bg-[var(--color-button)]
            px-4 py-3 text-sm font-semibold text-white
            transition-colors hover:bg-[var(--color-button-hover)]
          "
        >
          <Phone size={18} />
          {contact.label}
        </NavLink>
      </div>
    </nav>
  );
}