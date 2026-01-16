import React from 'react';

const CarDetailsPage = async ({ params }) => {
    const { details } = await params;
    
    const res = await fetch(`http://localhost:3000/api/Cars/${details}`, {
        cache: 'no-store' // Ensures you get fresh data
    });
    const data = await res.json();

    if (!data) return <div className="text-white text-center mt-20">Loading...</div>;

    return (
        <div className="min-h-screen w-full bg-slate-950 relative flex items-center justify-center p-6">
            {/* Background Image Layer */}
            <div 
                className="absolute inset-0 z-0 opacity-40 bg-cover bg-center"
                style={{ backgroundImage: `url(${data.imageUrl})` }}
            />

            {/* Glassmorphism Card */}
            <div className="relative z-10 w-full max-w-5xl backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
                
                {/* Left Side: Car Image */}
                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden">
                    <img 
                        src={data.imageUrl} 
                        alt={`${data.make} ${data.model}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                </div>

                {/* Right Side: Details */}
                <div className="md:w-1/2 p-8 text-white flex flex-col justify-between">
                    <div>
                        <div className="flex justify-between items-start">
                            <h1 className="text-4xl font-bold tracking-tight">
                                {data.make} <span className="text-blue-400">{data.model}</span>
                            </h1>
                            <span className="bg-blue-600/80 px-3 py-1 rounded-full text-xs font-bold uppercase">
                                {data.year}
                            </span>
                        </div>
                        <p className="text-gray-300 mt-2 text-lg italic">"{data.description}"</p>
                        
                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <DetailItem label="Engine" value={data.engineSize} />
                            <DetailItem label="Transmission" value={data.transmission} />
                            <DetailItem label="DriveTrain" value={data.drivetrain} />
                            <DetailItem label="Mileage" value={`${data.mileage} miles`} />
                            <DetailItem label="Color" value={data.exteriorColor} />
                            <DetailItem label="Fuel" value={data.fuelType} />
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-white/10">
                        <div className="flex justify-between items-end">
                            <div>
                                <p className="text-gray-400 text-sm uppercase tracking-widest">Price</p>
                                <p className="text-4xl font-black text-green-400">
                                    ${Number(data.price).toLocaleString()}
                                </p>
                            </div>
                            <button className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all shadow-lg">
                                Contact Seller
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Small reusable component for the grid items
const DetailItem = ({ label, value }) => (
    <div>
        <p className="text-xs text-gray-400 uppercase">{label}</p>
        <p className="text-sm font-semibold">{value}</p>
    </div>
);

export default CarDetailsPage;