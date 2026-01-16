import React from 'react';
import { ArrowRight } from 'lucide-react';

const CallToAction = () => {
    return (
        <section className="py-32 bg-lux-black border-t border-white/5 relative overflow-hidden">
            {/* Background gradient/image placeholder */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-lux-gold/10 via-lux-black to-lux-black opacity-50"></div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
                <h2 className="font-serif text-4xl md:text-5xl text-white mb-8 leading-tight">Ready to Acquire Your Dream?</h2>
                <p className="text-neutral-400 text-lg mb-12 max-w-2xl mx-auto">Our specialists are standing by to guide you through our inventory and acquisition process.</p>
                <div className="flex flex-col md:flex-row justify-center gap-6">
                    <button className="bg-white text-lux-black px-10 py-4 font-bold uppercase tracking-widest hover:bg-lux-gold transition-colors duration-300 flex items-center justify-center gap-2">
                        Browse Inventory <ArrowRight className="w-4 h-4" />
                    </button>
                    <button className="border border-white/20 text-white px-10 py-4 font-bold uppercase tracking-widest hover:border-lux-gold hover:text-lux-gold transition-colors duration-300">
                        Contact Concierge
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CallToAction;
