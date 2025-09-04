import { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import logo from "../assets/shared/logo.svg";
import hamburger from "../assets/shared/icon-hamburger.svg";
import close from "../assets/shared/icon-close.svg";

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { path: "/", label: "00 Home" },
    { path: "/destination", label: "01 Destination" },
    { path: "/crew", label: "02 Crew" },
    { path: "/technology", label: "03 Technology" },
  ];

  return (
    <div className="min-h-screen flex flex-col text-white relative">
      {/* Navbar */}
      <header className="absolute top-0 left-0 w-full flex justify-between items-center p-6 lg:px-20 z-20">
        {/* Logo */}
        <img src={logo} alt="Space Tourism Logo" className="h-10 w-auto" />

        {/* Desktop Line + Nav */}
        <div className="hidden lg:flex items-center flex-1">
          <div className="flex-1 border-b border-white/30 mx-8" />
          <nav className="bg-white/10 backdrop-blur-md px-8 py-4 rounded-md">
            <ul className="flex gap-8 text-white uppercase tracking-widest">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-white pb-1"
                        : "hover:opacity-70"
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="lg:hidden"
          onClick={() => setIsMenuOpen(true)}
        >
          <img src={hamburger} alt="Open Menu" className="h-6 w-6" />
        </button>

        {/* Mobile Menu Drawer */}
        {isMenuOpen && (
          <div className="fixed top-0 right-0 h-full w-2/3 bg-black/90 backdrop-blur-md p-6 z-30 flex flex-col">
            {/* Close Button */}
            <button
              className="self-end mb-8"
              onClick={() => setIsMenuOpen(false)}
            >
              <img src={close} alt="Close Menu" className="h-6 w-6" />
            </button>

            {/* Links */}
            <ul className="flex flex-col gap-6 text-white uppercase tracking-widest text-lg">
              {links.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)} // close after click
                    className={({ isActive }) =>
                      isActive
                        ? "border-b-2 border-white pb-1"
                        : "hover:opacity-70"
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {/* Page Content */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
