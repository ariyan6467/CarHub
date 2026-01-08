import React from 'react';

const Stats = () => {
    return (
        <section className="border-y border-white/5 bg-lux-charcoal py-12">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center border-r border-white/5 last:border-0">
                    <div className="font-serif text-3xl md:text-4xl text-white mb-2">1.2<span className="text-lux-gold">k</span></div>
                    <div className="text-xs tracking-widest uppercase text-neutral-500">Cars Delivered</div>
                </div>
                <div className="text-center border-r border-white/5 last:border-0">
                    <div className="font-serif text-3xl md:text-4xl text-white mb-2">98<span className="text-lux-gold">%</span></div>
                    <div className="text-xs tracking-widest uppercase text-neutral-500">Return Clients</div>
                </div>
                <div className="text-center border-r border-white/5 last:border-0">
                    <div className="font-serif text-3xl md:text-4xl text-white mb-2">15</div>
                    <div className="text-xs tracking-widest uppercase text-neutral-500">Years Excellence</div>
                </div>
                <div className="text-center">
                    <div className="font-serif text-3xl md:text-4xl text-white mb-2">24<span className="text-lux-gold">/7</span></div>
                    <div className="text-xs tracking-widest uppercase text-neutral-500">Concierge</div>
                </div>
            </div>
        </section>
    );
};

export default Stats;
