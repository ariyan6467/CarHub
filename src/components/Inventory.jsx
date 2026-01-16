import React from 'react';
import { LayoutGrid, List, Search } from 'lucide-react';
import InventoryCard from './InventoryCard';

const cars = [
    {
        id: 1,
        name: 'Porsche 911 GT3 RS',
        year: '2023',
        trim: 'Weissach Package',
        price: '$425,000',
        image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg',
        accel: '3.0s',
        power: '518 HP',
        engine: '4.0L F6',
        engineType: 'Fuel',
        inStock: true
    },
    {
        id: 2,
        name: 'Ferrari SF90 Stradale',
        year: '2022',
        trim: 'Assetto Fiorano',
        price: '$650,000',
        image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2574&auto=format&fit=crop',
        accel: '2.5s',
        power: '986 HP',
        engine: 'Hybrid',
        engineType: 'Hybrid'
    },
    {
        id: 3,
        name: 'McLaren 765LT Spider',
        year: '2022',
        trim: 'Napier Green',
        price: '$580,000',
        image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg',
        accel: '2.7s',
        power: '755 HP',
        engine: '4.0L V8',
        engineType: 'Fuel'
    },
    {
        id: 4,
        name: 'Rolls-Royce Ghost',
        year: '2024',
        trim: 'Black Badge',
        price: '$485,000',
        image: 'https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg',
        accel: '4.6s',
        power: '592 HP',
        engine: 'Luxury',
        engineType: 'Luxury'
    }
];

const Inventory = () => {
    return (
        <div className="bg-[#050505] min-h-screen">
            <section id="inventory" className="py-24 max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <h2 className="font-serif text-3xl md:text-4xl text-white mb-4 tracking-tight">The Showroom</h2>
                        <p className="text-neutral-500 text-sm max-w-md">Filter through our meticulously curated list of engineering marvels.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 text-white bg-white/5 rounded border border-white/10 hover:border-lux-gold hover:text-lux-gold transition-all">
                            <LayoutGrid className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                        <button className="p-2 text-neutral-500 hover:text-white transition-all">
                            <List className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-64 space-y-10 shrink-0">
                        {/* Search */}
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search model..."
                                className="w-full bg-lux-panel border border-white/10 text-white text-sm px-4 py-3 rounded focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-600"
                            />
                            <Search className="absolute right-3 top-3.5 text-neutral-600 w-4 h-4" />
                        </div>

                        {/* Brand Filter */}
                        <div>
                            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Marque</h3>
                            <div className="space-y-3">
                                {[
                                    { name: 'Ferrari', count: '04', checked: false },
                                    { name: 'Porsche', count: '12', checked: true },
                                    { name: 'Lamborghini', count: '03', checked: false },
                                    { name: 'Aston Martin', count: '06', checked: false }
                                ].map((brand) => (
                                    <label key={brand.name} className="flex items-center gap-3 group cursor-pointer">
                                        <div className="w-4 h-4 border border-neutral-600 rounded-sm flex items-center justify-center group-hover:border-lux-gold transition-colors">
                                            <div className={`w-2 h-2 bg-lux-gold ${brand.checked ? 'opacity-100' : 'opacity-0'} group-hover:opacity-50`}></div>
                                        </div>
                                        <span className={`text-sm ${brand.checked ? 'text-white' : 'text-neutral-400'} group-hover:text-white transition-colors`}>{brand.name}</span>
                                        <span className="ml-auto text-xs text-neutral-600">{brand.count}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Price Slider */}
                        <div>
                            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Price Range</h3>
                            <div className="flex items-center justify-between text-xs text-neutral-400 mb-2">
                                <span>$100k</span>
                                <span>$5M+</span>
                            </div>
                            <input type="range" className="lux-range w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer" />
                        </div>

                        {/* Engine Type */}
                        <div>
                            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">Propulsion</h3>
                            <div className="flex flex-wrap gap-2">
                                <button className="px-3 py-1.5 text-xs font-medium border border-lux-gold text-lux-gold rounded hover:bg-lux-gold hover:text-lux-black transition-colors">ICE</button>
                                <button className="px-3 py-1.5 text-xs font-medium border border-white/10 text-neutral-400 rounded hover:border-white hover:text-white transition-colors">Hybrid</button>
                                <button className="px-3 py-1.5 text-xs font-medium border border-white/10 text-neutral-400 rounded hover:border-white hover:text-white transition-colors">EV</button>
                            </div>
                        </div>
                    </aside>

                    {/* Car Grid */}
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {cars.map(car => (
                            <InventoryCard key={car.id} car={car} />
                        ))}
                    </div>
                </div>

                <div className="mt-16 flex justify-center">
                    <button className="text-xs text-neutral-400 uppercase tracking-widest border-b border-transparent hover:border-lux-gold hover:text-white transition-all pb-1">Load More Inventory</button>
                </div>
            </section>
        </div>
    );
};

export default Inventory;