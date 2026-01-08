import React, { useState, useEffect } from 'react';
import { Search, User, Menu, X } from 'lucide-react';
import { NavLink } from 'react-router';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'INVENTORY', href: '#inventory' },
        { name: 'Register', href: '/register' },
        { name: 'Login', href: '/login' },
        { name: 'About Us', href: '#consign' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-lux-black/90 backdrop-blur-md border-b border-white/5 py-4' : 'bg-transparent py-6'
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <NavLink to="/" className="font-serif text-2xl tracking-tighter text-white hover:text-lux-gold transition-colors duration-300">
                    APEX<span className="text-lux-gold">.</span>
                </NavLink>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
                    {navLinks.map((link) => {
    const isAnchor = link.href.startsWith('#');
    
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
                `transition-colors text-xs uppercase tracking-widest ${isActive ? 'text-white' : 'text-neutral-400 hover:text-white'}`
            }
        >
            {link.name}
        </NavLink>
    );
})}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <button className="p-2 hover:bg-white/5 rounded-full transition-colors group">
                        <Search className="w-5 h-5 text-neutral-400 group-hover:text-lux-gold transition-colors" />
                    </button>
                    <button className="flex items-center gap-2 border border-white/10 px-4 py-2 rounded-full hover:border-lux-gold/50 hover:bg-lux-gold/10 transition-all duration-300 group">
                        <User className="w-4 h-4 text-lux-gold" />
                        <span className="text-xs font-medium text-white group-hover:text-lux-gold">MEMBERS</span>
                    </button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-4">
                    <button className="p-2 text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-lux-black border-t border-white/10 p-6 flex flex-col gap-4 md:hidden">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-white hover:text-lux-gold py-2 border-b border-white/5"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
