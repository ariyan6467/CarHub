import React from 'react';
import { Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-lux-black pt-24 pb-12 border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-12">
                    <div className="max-w-sm">
                        <a href="#" className="font-serif text-2xl tracking-tighter text-white mb-6 block">
                            APEX<span className="text-lux-gold">.</span>
                        </a>
                        <p className="text-neutral-500 text-sm leading-relaxed mb-8">
                            The premier destination for the acquisition and sale of the world's most significant automobiles.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-neutral-500 hover:text-lux-gold transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="text-neutral-500 hover:text-lux-gold transition-colors"><Twitter className="w-5 h-5" /></a>
                            <a href="#" className="text-neutral-500 hover:text-lux-gold transition-colors"><Youtube className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div className="w-full md:w-auto">
                        <h3 className="font-serif text-2xl text-white mb-6">Join the Inner Circle</h3>
                        <p className="text-neutral-500 text-sm mb-6">Receive exclusive access to off-market inventory and private events.</p>
                        <div className="flex border-b border-white/20 pb-2 focus-within:border-lux-gold transition-colors">
                            <input type="email" placeholder="Email Address" className="bg-transparent text-white w-full md:w-80 outline-none placeholder:text-neutral-600" />
                            <button className="text-sm font-medium text-white hover:text-lux-gold uppercase tracking-widest">Join</button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/5 pt-12 text-sm">
                    <div>
                        <h4 className="text-white font-medium mb-4">Inventory</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li><a href="#" className="hover:text-lux-gold transition-colors">New Arrivals</a></li>
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Consignment</a></li>
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Sold Archive</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-medium mb-4">Company</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li><a href="#" className="hover:text-lux-gold transition-colors">About Apex</a></li>
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Team</a></li>
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Careers</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-medium mb-4">Legal</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-lux-gold transition-colors">Terms of Service</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-medium mb-4">Contact</h4>
                        <ul className="space-y-2 text-neutral-500">
                            <li>Miami, FL</li>
                            <li>+1 (305) 555-0123</li>
                            <li>concierge@apexauto.com</li>
                        </ul>
                    </div>
                </div>

                <div className="text-center text-xs text-neutral-700 mt-20 uppercase tracking-widest">
                    © 2024 Apex Automotive Group. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
