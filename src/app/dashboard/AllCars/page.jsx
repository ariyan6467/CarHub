import CarCard from '@/Layout/Dashboard/Component/Card/CarCard';
import React from 'react';

export const metadata = {
  title: "Car Listings",
};

async function getCarsData() {
  const res = await fetch("http://localhost:3000/api/Cars", {
    cache: "force-cache",
    next: { revalidate: 30 },
  });
  return await res.json();
}

const AllCarsPage = async () => {
  const cars = await getCarsData();

  return (
    // Changed to a deep gradient background to make the transparency visible
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black p-8 text-white">
      
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Premium <span className="text-blue-500">Fleet</span>
        </h1>
        <p className="mt-4 text-gray-400">Explore our exclusive collection of vehicles.</p>
      </header>

      {/* Transparent Card Holder Container */}
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/5 bg-white/[0.02] backdrop-blur-sm p-6 lg:p-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {cars.map((car) => (
            <CarCard key={car._id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default AllCarsPage;