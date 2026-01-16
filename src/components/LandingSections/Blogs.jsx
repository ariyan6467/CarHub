import React from 'react';
import { ArrowRight } from 'lucide-react';

const Blogs = () => {
    const posts = [
        { date: "Oct 12, 2024", title: "The Future of Electric Hypercars", category: "Industry" },
        { date: "Sep 28, 2024", title: "Investing in Vintage Ferraris", category: "Market Analysis" },
        { date: "Sep 15, 2024", title: "Maintenance Guide for Exotic Vehicles", category: "Ownership" },
    ];

    return (
        <section className="py-24 bg-lux-black border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-3xl text-white tracking-tight">Journal</h2>
                    <a href="#" className="text-lux-gold text-xs uppercase tracking-widest hover:text-white transition-colors">Read All</a>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((p, i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-video bg-neutral-900 border border-white/5 mb-6 overflow-hidden relative">
                                <div className="absolute inset-0 bg-neutral-800/50 group-hover:bg-transparent transition-colors duration-500"></div>
                                {/* Placeholder for blog image */}
                                <div className="absolute inset-0 flex items-center justify-center text-neutral-800">
                                    <span className="text-4xl">Image</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-lux-gold mb-3">
                                <span>{p.category}</span>
                                <span className="text-neutral-600">•</span>
                                <span className="text-neutral-500">{p.date}</span>
                            </div>
                            <h3 className="text-xl text-white font-serif mb-3 group-hover:text-lux-gold transition-colors">{p.title}</h3>
                            <div className="flex items-center gap-2 text-neutral-500 text-xs uppercase tracking-wider group-hover:text-white transition-colors">
                                Read Article <ArrowRight className="w-3 h-3" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blogs;
