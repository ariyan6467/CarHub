import React, { useState, useEffect, useRef } from "react";
import { Search, User, Menu, X, ChevronDown, ArrowRight, LayoutDashboard, LogOut as LogOutIcon, ShieldCheck, Sparkles } from "lucide-react";
import { NavLink } from "react-router";
import UseAuth from "../Auth/UseAuth";
import Logo from "./Logo";

const Navbar = () => {
 
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false); // State for Profile Dropdown
  const dropdownRef = useRef(null);
  const profileRef = useRef(null); // Ref for Profile Dropdown
  const { user, handleSignOut } = UseAuth(); // Assuming logOut is available in UseAuth
console.log(user)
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
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter links: Only show Login if NO user exists
  const navLinks = [
    { name: "INVENTORY", href: "#inventory" },
    ...(!user ? [{ name: "Login", href: "/login" }] : []),
    { name: "About Us", href: "#consign" },
  ];

  const roles = [
    { name: "Buyer", href: "/buyer-register", desc: "Browse and purchase" },
    { name: "Seller", href: "/seller-register", desc: "List your items" },
    { name: "Admin", href: "/admin-register", desc: "System management" },
  ];

  function logOut(){
    handleSignOut()
    .then(()=> {
      alert("signout Successfull")
    })
    .catch((err)=> {
      console.error(err);
    })
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-black/80 backdrop-blur-lg border-b border-white/10 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* <NavLink
          to="/"
          className="font-serif text-2xl tracking-tighter text-white hover:text-lux-gold transition-colors duration-300"
        >
          CARHUB<span className="text-lux-gold">.</span>
        </NavLink> */}
        <Logo></Logo>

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
                    isActive ? "text-white" : "text-neutral-400 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            );
          })}

          {/* Styled Register Dropdown - Only show if NO user */}
          {!user && (
            <div className="relative" ref={dropdownRef}>
              <button
                onMouseEnter={() => setIsRegisterOpen(true)}
                onClick={() => setIsRegisterOpen(!isRegisterOpen)}
                className={`flex items-center gap-1.5 transition-all duration-300 text-xs uppercase tracking-widest focus:outline-none ${
                  isRegisterOpen ? "text-lux-gold" : "text-neutral-400 hover:text-white"
                }`}
              >
                Register
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${isRegisterOpen ? "rotate-180" : ""}`} />
              </button>

              <div className={`absolute top-full right-0 mt-4 w-64 origin-top-right transition-all duration-300 ease-out ${isRegisterOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
                <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-2 shadow-2xl">
                  {roles.map((role) => (
                    <NavLink
                      key={role.name}
                      to={role.href}
                      className="group flex items-center justify-between px-4 py-3 rounded-xl hover:bg-white/5 transition-all"
                      onClick={() => setIsRegisterOpen(false)}
                    >
                      <div className="flex flex-col">
                        <span className="text-[11px] font-bold text-white uppercase group-hover:text-lux-gold">{role.name}</span>
                        <span className="text-[10px] text-neutral-500">{role.desc}</span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-lux-gold opacity-0 group-hover:opacity-100 transition-all" />
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <button className="p-2.5 hover:bg-white/5 rounded-full transition-all duration-300 group relative">
            <Search className="w-5 h-5 text-neutral-400 group-hover:text-lux-gold transition-colors" />
            <span className="absolute inset-0 rounded-full bg-lux-gold/20 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></span>
          </button>

          {user ? (
            /* USER LOGGED IN: Enhanced Profile Avatar & Dropdown */
            <div className="relative" ref={profileRef}>
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="group flex items-center gap-3 border border-white/10 pl-1 pr-5 py-1.5 rounded-full hover:border-lux-gold/60 hover:bg-gradient-to-r hover:from-lux-gold/10 hover:to-transparent transition-all duration-300 relative overflow-hidden"
              >
                {/* Animated background glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-lux-gold/0 via-lux-gold/20 to-lux-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
                
                {/* Profile Image with enhanced styling */}
                <div className="relative z-10">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-lux-gold/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <img 
                    src={user?.photoURL || "https://via.placeholder.com/150"} 
                    alt="Profile" 
                    className="relative w-9 h-9 rounded-full object-cover border-2 border-lux-gold/40 group-hover:border-lux-gold transition-all duration-300 shadow-lg shadow-lux-gold/20"
                  />
                  {/* Online status indicator */}
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-black/80 z-20"></div>
                </div>
                
                {/* User info with enhanced typography */}
                <div className="relative z-10 flex flex-col items-start">
                  <span className="text-[10px] font-bold tracking-widest text-white uppercase group-hover:text-lux-gold transition-colors duration-300">
                    {user?.displayName || "USER"}
                  </span>
                  <span className="text-[8px] text-neutral-500 uppercase tracking-wider">
                    Verified
                  </span>
                </div>
                
                {/* Chevron indicator */}
                <ChevronDown className={`w-3.5 h-3.5 text-neutral-500 group-hover:text-lux-gold transition-all duration-300 relative z-10 ${isProfileOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Enhanced Profile Dropdown */}
              <div className={`absolute top-full right-0 mt-4 w-72 origin-top-right transition-all duration-300 ${isProfileOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"}`}>
                <div className="relative bg-black/50 backdrop-blur-2xl border border-white/20 rounded-2xl p-3 shadow-2xl overflow-hidden">
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-lux-gold/5 via-transparent to-transparent pointer-events-none"></div>
                  
                  {/* Header section with enhanced design */}
                  <div className="relative px-4 py-4 border-b border-white/10 mb-2 bg-gradient-to-r from-white/5 to-transparent rounded-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="relative">
                        <img 
                          src={user?.photoURL || "https://via.placeholder.com/150"} 
                          alt="Profile" 
                          className="w-12 h-12 rounded-full object-cover border-2 border-lux-gold/50 shadow-lg"
                        />
                        <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-black/80"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-white truncate uppercase tracking-wider">
                          {user?.displayName || "User"}
                        </p>
                        <p className="text-[10px] text-neutral-400 truncate mt-0.5">{user?.email}</p>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 bg-lux-gold/20 rounded-full border border-lux-gold/30">
                        <ShieldCheck className="w-3 h-3 text-lux-gold" />
                        <span className="text-[8px] text-lux-gold font-bold uppercase tracking-wider">Active</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Menu items with enhanced styling */}
                  <div className="relative space-y-1">
                    <NavLink 
                      to="/dashboard" 
                      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-lux-gold/20 hover:to-transparent text-white group transition-all duration-300 border border-transparent hover:border-lux-gold/30"
                      onClick={() => setIsProfileOpen(false)}
                    >
                      <div className="p-1.5 rounded-lg bg-lux-gold/10 group-hover:bg-lux-gold/20 transition-colors">
                        <LayoutDashboard className="w-4 h-4 text-lux-gold" />
                      </div>
                      <div className="flex-1">
                        <span className="text-[11px] font-bold uppercase tracking-wider block">Dashboard</span>
                        <span className="text-[9px] text-neutral-500 uppercase tracking-wider">Manage your account</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-lux-gold opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all" />
                    </NavLink>

                    <button 
                      onClick={() => {
                        logOut();
                        setIsProfileOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-gradient-to-r hover:from-red-500/20 hover:to-transparent text-white group transition-all duration-300 border border-transparent hover:border-red-500/30"
                    >
                      <div className="p-1.5 rounded-lg bg-red-500/10 group-hover:bg-red-500/20 transition-colors">
                        <LogOutIcon className="w-4 h-4 text-red-500" />
                      </div>
                      <div className="flex-1 text-left">
                        <span className="text-[11px] font-bold uppercase tracking-wider block group-hover:text-red-400 transition-colors">Log Out</span>
                        <span className="text-[9px] text-neutral-500 uppercase tracking-wider">Sign out of your account</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-red-500 opacity-0 group-hover:opacity-100 translate-x-0 group-hover:translate-x-1 transition-all" />
                    </button>
                  </div>
                  
                  {/* Footer decoration */}
                  <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-center gap-2">
                    <Sparkles className="w-3 h-3 text-lux-gold/50" />
                    <span className="text-[8px] text-neutral-600 uppercase tracking-widest">Premium Member</span>
                    <Sparkles className="w-3 h-3 text-lux-gold/50" />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* USER NOT LOGGED IN: Default Members Button */
            <NavLink to="/login" className="flex items-center gap-2 border border-white/10 px-5 py-2.5 rounded-full hover:border-lux-gold/50 hover:bg-lux-gold/10 transition-all duration-500 group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-lux-gold/0 via-lux-gold/20 to-lux-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
              <User className="w-4 h-4 text-lux-gold relative z-10" />
              <span className="text-[10px] font-bold tracking-widest text-white group-hover:text-lux-gold transition-colors relative z-10">
                MEMBERS
              </span>
            </NavLink>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button className="p-2 text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;