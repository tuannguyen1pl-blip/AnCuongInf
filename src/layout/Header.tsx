import { useState } from "react";
import { NavLink } from "react-router";
import { Menu, X, Phone } from "lucide-react";

import HeaderLogo from "../components/header/HeaderLogo";
import DesktopNavigation from "../components/header/DesktopNavigation";
import MobileNavigation from "../components/header/MobileNavigation";

import { headerData } from "../components/data/headerData";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className="
        sticky top-0 z-50
        mx-auto w-full max-w-7xl
        border-b border-[var(--color-header-border)]
        bg-[var(--color-header-bg)]
        shadow-md
      "
    >
      <div className="relative overflow-x-clip">
        <div
          className="
            site-container relative z-10
            flex h-[var(--header-height)] items-center justify-between gap-4
            xl:h-[72px] xl:gap-6
          "
        >
          {/* Logo */}
          <HeaderLogo logo={headerData.logo} />

          {/* Menu desktop */}
          <DesktopNavigation items={headerData.navigation} />

          {/* CTA desktop */}
          <div className="hidden lg:flex lg:items-center">
            <NavLink
              to={headerData.contact.path}
              className="
                inline-flex items-center gap-2
                rounded-lg bg-[var(--color-button)]
                px-5 py-2.5 text-sm font-semibold text-white
                transition-colors duration-200
                hover:bg-[var(--color-button-hover)]
              "
            >
              <Phone size={17} />
              {headerData.contact.label}
            </NavLink>
          </div>

          {/* Button mobile */}
          <button
            type="button"
            onClick={toggleMenu}
            aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-10 w-10 items-center justify-center rounded-lg
              text-white transition-colors
              hover:bg-white/10
              lg:hidden
            "
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <MobileNavigation
        items={headerData.navigation}
        contact={headerData.contact}
        isOpen={isMenuOpen}
        onClose={closeMenu}
      />
    </header>
  );
}
