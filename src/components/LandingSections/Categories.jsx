import React from 'react';

const Categories = () => {
    const categories = [
        { name: "Supercars", count: 12 },
        { name: "SUVs", count: 8 },
        { name: "Convertibles", count: 5 },
        { name: "Classics", count: 3 },
    ];

    return (
        <section className="py-24 bg-[#080808] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <h2 className="font-serif text-3xl text-white tracking-tight">Browse by Category</h2>
                    <a href="#inventory" className="text-lux-gold text-xs uppercase tracking-widest hover:text-white transition-colors">View All Inventory</a>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((c, i) => (
                        <div key={i} className="group relative aspect-[4/3] bg-neutral-900 border border-white/5 overflow-hidden rounded-sm cursor-pointer">
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
                            {/* Placeholder layout - in production replace with images */}
                            <div className="absolute inset-0 flex items-center justify-center text-neutral-800 text-4xl font-serif opacity-20 group-hover:scale-110 transition-transform duration-700">{c.name[0]}</div>
                            <div className="absolute bottom-6 left-6 z-20">
                                <h3 className="text-white text-lg font-medium mb-1 group-hover:text-lux-gold transition-colors">{c.name}</h3>
                                <p className="text-neutral-500 text-xs uppercase tracking-wider">{c.count} Vehicles</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Categories;
