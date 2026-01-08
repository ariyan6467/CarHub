import React from 'react';
import { Eye, FileText, Gauge, Zap, Fuel, BatteryCharging, Star } from 'lucide-react';

const InventoryCard = ({ car }) => {
    return (
        <article className="group relative bg-lux-panel border border-white/5 rounded-sm overflow-hidden hover:border-lux-gold/30 transition-all duration-500">
            <div className="relative h-64 overflow-hidden">
                {/* Placeholder for 'In Stock' badge if needed, though HTML only had it on first card. 
            I'll make it conditional or just add it if present in data. 
            For now, strict copy of structure but dynamic data. 
        */}
                {car.inStock && (
                    <div className="absolute top-4 right-4 z-20 bg-lux-black/80 backdrop-blur px-3 py-1 text-[10px] uppercase tracking-wider text-white border border-white/10">
                        In Stock
                    </div>
                )}
                <img
                    src={car.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt={car.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lux-panel to-transparent opacity-80"></div>

                {/* Hover Actions */}
                <div className="absolute bottom-0 left-0 w-full p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-between items-center bg-lux-black/90 backdrop-blur-md border-t border-white/10">
                    <span className="text-xs text-white uppercase tracking-wide cursor-pointer hover:text-lux-gold flex items-center gap-2">
                        <Eye className="w-3.5 h-3.5" /> View 360°
                    </span>
                    <span className="text-xs text-white uppercase tracking-wide cursor-pointer hover:text-lux-gold flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" /> PDF
                    </span>
                </div>
            </div>
            <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="font-serif text-xl text-white tracking-tight group-hover:text-lux-gold transition-colors">{car.name}</h3>
                        <p className="text-xs text-neutral-500 mt-1">{car.year} • {car.trim}</p>
                    </div>
                    <p className="font-medium text-white">{car.price}</p>
                </div>
                <div className="h-px w-full bg-white/5 my-4"></div>
                <div className="flex justify-between items-center text-neutral-400">
                    <div className="flex flex-col items-center gap-1">
                        <Gauge className="w-4 h-4" strokeWidth={1.5} />
                        <span className="text-[10px] uppercase">{car.accel}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        <Zap className="w-4 h-4" strokeWidth={1.5} />
                        <span className="text-[10px] uppercase">{car.power}</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                        {car.engineType === 'Hybrid' ? (
                            <BatteryCharging className="w-4 h-4" strokeWidth={1.5} />
                        ) : car.engineType === 'Luxury' ? (
                            <Star className="w-4 h-4" strokeWidth={1.5} />
                        ) : (
                            <Fuel className="w-4 h-4" strokeWidth={1.5} />
                        )}
                        <span className="text-[10px] uppercase">{car.engine}</span>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default InventoryCard;
