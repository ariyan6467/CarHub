import React from 'react';

const Highlights = () => {
    return (
        <section className="py-24 bg-lux-black border-t border-white/5 overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="bg-lux-panel border border-white/5 rounded-sm p-8 md:p-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-lux-gold/5 to-transparent pointer-events-none"></div>
                    <div className="relative z-10 max-w-xl">
                        <span className="text-lux-gold text-xs uppercase tracking-widest mb-4 block">Veget of the Month</span>
                        <h2 className="font-serif text-4xl md:text-5xl text-white mb-6 leading-tight">2024 Rolls-Royce Spectre</h2>
                        <p className="text-neutral-400 leading-relaxed mb-8">
                            Experience the world's first ultra-luxury electric super coupé.
                            A prophecy fulfilled, a promise kept, a legend reborn.
                        </p>
                        <div className="flex gap-12 mb-8 border-y border-white/5 py-6">
                            <div>
                                <span className="block text-2xl text-white font-serif">0</span>
                                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">Emissions</span>
                            </div>
                            <div>
                                <span className="block text-2xl text-white font-serif">2.5s</span>
                                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">0-60 MPH</span>
                            </div>
                            <div>
                                <span className="block text-2xl text-white font-serif">577</span>
                                <span className="text-[10px] text-neutral-500 uppercase tracking-widest">HP</span>
                            </div>
                        </div>
                        <button className="bg-white text-lux-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-lux-gold transition-colors">
                            Inquire Now
                        </button>
                    </div>
                    {/* Placeholder for image */}
                    <div className="hidden md:block absolute top-1/2 -right-12 -translate-y-1/2 w-1/2 h-full opacity-20 bg-[url('https://via.placeholder.com/800x600')] bg-cover bg-center mix-blend-overlay"></div>
                </div>
            </div>
        </section>
    );
};

export default Highlights;
