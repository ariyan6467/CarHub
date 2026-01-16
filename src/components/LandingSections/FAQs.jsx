"use client";
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQs = () => {
    const faqs = [
        { q: "Do you offer international shipping?", a: "Yes, we handle global logistics for all vehicle acquisitions, ensuring your vehicle arrives safely anywhere in the world." },
        { q: "What financing options are available?", a: "We work with premier banking institutions to offer bespoke financing and leasing structures tailored to your portfolio." },
        { q: "Can I consign my vehicle with Apex?", a: "Absolutely. Our consignment program maximizes exposure to qualified buyers while maintaining complete discretion." },
    ];

    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="py-24 bg-lux-black border-t border-white/5">
            <div className="max-w-3xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl text-white mb-4 tracking-tight">Frequently Asked</h2>
                </div>
                <div className="space-y-4">
                    {faqs.map((f, i) => (
                        <div key={i} className="border border-white/5 bg-lux-panel rounded-sm overflow-hidden">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                            >
                                <span className={`text-sm tracking-wide ${openIndex === i ? 'text-lux-gold' : 'text-white'}`}>{f.q}</span>
                                {openIndex === i ? <Minus className="w-4 h-4 text-lux-gold" /> : <Plus className="w-4 h-4 text-neutral-500" />}
                            </button>
                            <div className={`px-6 text-neutral-500 text-sm leading-relaxed transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}>
                                {f.a}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQs;
