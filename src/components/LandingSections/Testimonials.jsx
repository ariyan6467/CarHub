import React from 'react';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const reviews = [
        { name: "Alexander Hunt", role: "Collector", text: "The team at Apex provided an acquisition experience that is simply unparalleled in the industry." },
        { name: "Sarah Jenkins", role: "Entrepreneur", text: "Professional, discreet, and incredibly efficient. Sold my GT3 RS in record time." },
        { name: "James Sterling", role: "CEO", text: "Their inventory curation is exceptional. Found the exact spec I had been hunting for years." },
    ];

    return (
        <section className="py-24 bg-[#0A0A0A] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl text-white mb-4 tracking-tight">Client Perspectives</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((r, i) => (
                        <div key={i} className="bg-lux-panel p-8 border border-white/5 rounded-sm relative">
                            <Quote className="w-8 h-8 text-lux-gold/20 absolute top-8 right-8" />
                            <p className="text-neutral-400 italic mb-8 relative z-10">"{r.text}"</p>
                            <div>
                                <h4 className="text-white font-medium">{r.name}</h4>
                                <span className="text-lux-gold/70 text-xs uppercase tracking-wide">{r.role}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
