import React, { useState, useEffect, useRef } from "react";
import { Search, User, Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { NavLink } from "react-router";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsRegisterOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = [
    { name: "INVENTORY", href: "#inventory" },
    { name: "Login", href: "/login" },
    { name: "About Us", href: "#consign" },
  ];

  const roles = [
    { name: "Buyer", href: "/buyer-register", desc: "Browse and purchase" },
    { name: "Seller", href: "/seller-register", desc: "List your items" },
    { name: "Admin", href: "/admin-register", desc: "System management" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <NavLink
          to="/"
          className="font-serif text-2xl tracking-tighter text-white hover:text-lux-gold transition-colors duration-300"
        >
          CARHUB<span className="text-lux-gold">.</span>
        </NavLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isAnchor = link.href.startsWith("#");
            return isAnchor ? (
              <a
                key={link.name}
                href={link.href}
                className="text-neutral-400 hover:text-white transition-colors text-xs uppercase tracking-widest"
              >
                {link.name}
              </a>
            ) : (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `transition-colors text-xs uppercase tracking-widest ${
                    isActive
                      ? "text-white"
                      : "text-neutral-400 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            );
          })}

          {/* Styled Register Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onMouseEnter={() => setIsRegisterOpen(true)}
              onClick={() => setIsRegisterOpen(!isRegisterOpen)}
              className={`flex items-center gap-1.5 transition-all duration-300 text-xs uppercase tracking-widest focus:outline-none ${
                isRegisterOpen
                  ? "text-lux-gold"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              Register
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  isRegisterOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Transparent Glass Dropdown */}
            <div
              className={`absolute top-full right-0 mt-4 w-64 origin-top-right transition-all duration-300 ease-out ${
                isRegisterOpen
                  ? "opacity-100 scale-100 translate-y-0 visible"
                  : "opacity-0 scale-95 -translate-y-2 invisible"
              }`}
            >
              <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden p-2">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                {roles.map((role) => (
                  <NavLink
                    key={role.name}
                    to={role.href}
                    className="group relative flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-200"
                    onClick={() => setIsRegisterOpen(false)}
                  >
                    <div className="flex flex-col">
                      <span className="text-[11px] font-bold text-white uppercase tracking-wider group-hover:text-lux-gold transition-colors">
                        {role.name}
                      </span>
                      <span className="text-[10px] text-neutral-500 lowercase">
                        {role.desc}
                      </span>
                    </div>
                    <ArrowRight className="w-3 h-3 text-lux-gold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-2 hover:bg-white/5 rounded-full transition-colors group">
            <Search className="w-5 h-5 text-neutral-400 group-hover:text-lux-gold transition-colors" />
          </button>
          <button className="flex items-center gap-2 border border-white/10 px-5 py-2.5 rounded-full hover:border-lux-gold/50 hover:bg-lux-gold/10 transition-all duration-500 group">
            <User className="w-4 h-4 text-lux-gold" />
            <span className="text-[10px] font-bold tracking-widest text-white group-hover:text-lux-gold">
              MEMBERS
            </span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            className="p-2 text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
