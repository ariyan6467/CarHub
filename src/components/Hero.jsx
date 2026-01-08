import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero = () => {
    return (
        <header className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Video Background Simulation */}
            <div className="absolute inset-0 bg-lux-charcoal">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car"
                    className="w-full h-full object-cover opacity-60 scale-105 animate-pulse"
                    style={{ animationDuration: '10s' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/50 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
            </div>

            <div className="relative z-10 text-center px-6 max-w-4xl mx-auto mt-16 animate-fade-in">
                <p className="text-lux-gold text-xs font-semibold tracking-[0.2em] uppercase mb-6">Automotive Artistry</p>
                <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-white leading-tight tracking-tight mb-8">
                    Beyond the <br /><span className="italic text-neutral-200">Extraordinary</span>
                </h1>
                <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed font-light">
                    Curating the world's most exquisite collection of performance, luxury, and vintage automobiles for the discerning collector.
                </p>
                <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
                    <button className="group relative px-8 py-4 bg-white text-lux-black text-sm font-semibold tracking-wide overflow-hidden transition-all hover:bg-lux-gold">
                        <span className="relative z-10 flex items-center gap-2">
                            VIEW INVENTORY
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                    </button>
                    <button className="px-8 py-4 border border-white/20 text-white text-sm font-medium tracking-wide hover:border-lux-gold hover:text-lux-gold transition-all duration-300 backdrop-blur-sm">
                        BOOK PRIVATE VIEWING
                    </button>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
                <span className="text-[10px] tracking-widest uppercase">Scroll</span>
                <ChevronDown className="w-4 h-4" />
            </div>
        </header>
    );
};

export default Hero;
