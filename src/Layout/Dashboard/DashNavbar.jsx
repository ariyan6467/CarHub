"use client";
import React, { useState } from "react";
import Logo from "../../components/Logo";
import { Bell, Settings, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DashNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // --- SINGLE SOURCE OF TRUTH FOR LINKS ---
  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "add-cars", href: "/dashboard/SellCars" },
    { name: "All-Cars", href: "/dashboard/AllCars" },
    { name: "Devices", href: "/devices" },
    { name: "Apps", href: "/apps" },
    { name: "Salary", href: "/salary" },
  ];

  const desktopLinkBase = "px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap";
  const mobileLinkBase = "w-full text-left px-6 py-4 text-lg font-medium border-b border-white/5 transition-colors";

  return (
    <header className="relative">
      <div className="flex items-center justify-between px-4 md:px-6 py-3 bg-black/20 backdrop-blur-xl border border-white/10 rounded-[20px] md:rounded-[24px] shadow-2xl">
        <div className="flex items-center gap-4 md:gap-12">
          {/* Mobile Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <Logo />
          
          {/* Desktop View: Mapping through the variable */}
          <nav className="hidden lg:flex items-center bg-white/5 rounded-full px-1.5 py-1 border border-white/5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`${desktopLinkBase} ${
                    isActive 
                      ? "bg-white/10 text-white shadow-lg" 
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 md:gap-3">
          <button className="hidden sm:flex p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-yellow-500/50 transition-all text-gray-300">
            <Settings size={18} />
          </button>
          
          <button className="p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-yellow-500/50 transition-all text-gray-300 relative">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-500 rounded-full border border-black"></span>
          </button>
          
          <div className="h-8 w-[1px] bg-white/10 mx-1 hidden md:block" />
          
          <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 border-2 border-white/20 cursor-pointer hover:scale-110 transition-transform" />
        </div>
      </div>

      {/* --- MOBILE MENU OVERLAY --- */}
      {isOpen && (
        <div className="absolute top-20 left-0 right-0 z-50 lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col bg-[#0a0a0a]/95 backdrop-blur-2xl border border-white/10 rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] mx-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`${mobileLinkBase} ${
                    isActive ? "text-yellow-500 bg-white/5" : "text-gray-300 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            
            {/* Mobile-only Quick Actions */}
            <div className="p-6 bg-white/5 flex justify-around">
              <button className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white">
                <Settings size={18} /> SETTINGS
              </button>
              <button className="flex items-center gap-2 text-sm font-semibold text-gray-400 hover:text-white">
                <Bell size={18} /> ALERTS
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default DashNavbar;
