import React from 'react';
import { ShieldCheck, Zap, Award, Gauge } from 'lucide-react';

const Features = () => {
    const features = [
        { icon: <ShieldCheck className="w-8 h-8 text-lux-gold" />, title: "Certified Pre-Owned", desc: "Every vehicle undergoes a rigorous 150-point inspection." },
        { icon: <Zap className="w-8 h-8 text-lux-gold" />, title: "Instant Financing", desc: "Get approved in minutes with our premium banking partners." },
        { icon: <Award className="w-8 h-8 text-lux-gold" />, title: "Award Winning Service", desc: "Recognized globally for our exceptional client care." },
        { icon: <Gauge className="w-8 h-8 text-lux-gold" />, title: "Performance Tuning", desc: "Exclusive access to our in-house performance center." },
    ];

    return (
        <section className="py-24 bg-lux-black border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="font-serif text-3xl text-white mb-4 tracking-tight">Why Choose Apex</h2>
                    <p className="text-neutral-500 text-sm">Unmatched excellence in every aspect of your ownership experience.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="p-8 bg-lux-panel border border-white/5 rounded-sm hover:border-lux-gold/30 transition-colors">
                            <div className="mb-6">{f.icon}</div>
                            <h3 className="text-white font-serif text-xl mb-3">{f.title}</h3>
                            <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
