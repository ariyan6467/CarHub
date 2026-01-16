import Link from 'next/link';
import React from 'react';

const CarCard = ({ car }) => {
  // Check if car exists to prevent errors
  if (!car) return null;
 console.log(car);
  return (
    <div className="w-[280px] h-[380px] relative border border-solid border-white/20 rounded-2xl overflow-hidden group bg-[#111]">
      
      {/* 1. Background Image Layer - Increased opacity so you can actually see it */}
      <div className="absolute inset-0 z-0">
        <img 
          src={car.imageUrl} 
          alt={car.make} 
          className="w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-110 group-hover:opacity-90"
        />
        {/* Darker gradient at the bottom to make text readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
      </div>

      {/* 2. The Asymmetric Shape Layer - Reduced blur so it doesn't hide the car */}
      <div className="w-full h-full p-1 absolute z-10 pointer-events-none">
        <div className="w-full h-full rounded-xl rounded-tr-[100px] rounded-br-[40px] bg-black/30 backdrop-blur-[1px] border border-white/10" />
      </div>

      {/* 3. Animated Spin Layer - Moved slightly and lowered opacity */}
      <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
        <div 
          className="w-48 h-48 rounded-full bg-gradient-to-tr from-blue-600 to-purple-500 animate-spin opacity-20 blur-2xl group-hover:opacity-40" 
          style={{ animationDuration: '8s' }} 
        />
      </div>

      {/* 4. Data Overlay Layer - The content */}
      <div className="w-full h-full p-3 flex justify-between absolute inset-0 z-30">
        
        {/* Left Info Panel */}
        <div className="w-[75%] p-4 pt-5 pb-4 flex flex-col rounded-xl backdrop-blur-md bg-black/50 text-gray-200 font-mono border border-white/10 shadow-2xl self-start mt-2">
          <span className="text-[10px] text-blue-400 uppercase tracking-[0.2em] font-bold">
            {car.make}
          </span>
          <h3 className="text-xl font-black truncate leading-tight mt-1 text-white">
            {car.model}
          </h3>
          
          <div className="flex gap-2 mt-2">
            <span className="text-[9px] px-2 py-0.5 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-200">
              {car.fuelType}
            </span>
          </div>
          
          <div className="w-full mt-6 flex items-center justify-between border-t border-white/10 pt-3">
            <span className="text-xs text-gray-400 font-bold">{car.year}</span>
            <span className="text-sm font-black text-blue-400">${car.price.toLocaleString()}</span>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="h-full pt-4 flex flex-col items-end text-white/70">
          <div className="flex flex-col items-end bg-black/60 p-2 rounded-lg backdrop-blur-md border border-white/10">
              <span className="text-[9px] font-bold uppercase tracking-tighter text-gray-400">Trans</span>
              <span className="text-[10px] text-blue-300 font-bold uppercase">
                {car.transmission?.slice(0, 4)}
              </span>
          </div>
          
         
          <div className="w-11 h-11 mt-auto mb-2 flex items-center justify-center rounded-full backdrop-blur-xl bg-blue-600/30 border border-white/20 cursor-pointer transition-all duration-300 hover:bg-blue-600 hover:scale-110 hover:shadow-[0_0_15px_rgba(37,99,235,0.6)]">

 <Link href={`AllCars/${car._id}`}>
            <span className="text-white">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" className="w-6 h-6 fill-current">
                <path d="M4.646 2.146a.5.5 0 0 0 0 .708L7.793 6L4.646 9.146a.5.5 0 1 0 .708.708l3.5-3.5a.5.5 0 0 0 0-.708l-3.5-3.5a.5.5 0 0 0-.708 0z" />
              </svg>
            </span>
 </Link>
            
          </div>
         
          
        </div>
      </div>
    </div>
  );
}

export default CarCard;