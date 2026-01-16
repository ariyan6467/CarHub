"use client";
import React, { useState } from 'react';
import { 
  Upload, 
  MapPin, 
  Settings, 
  UploadCloud, 
  Car, 
  Gauge, 
  Users,
  Link as LinkIcon 
} from 'lucide-react';

const SellCarForm = () => {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    trim: '',
    mileage: '',
    transmission: 'Automatic',
    fuelType: 'Gasoline',
    engineSize: '',
    drivetrain: 'RWD',
    exteriorColor: '',
    owners: '1',
    hasAccident: false,
    accidentDescription: '',
    serviceHistory: false,
    price: '',
    isNegotiable: false,
    description: '',
    location: '',
    phone: '',
    email: '',
    imageUrl: '' // Added field for image link
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const toggleAccident = () => {
    setFormData(prev => ({ ...prev, hasAccident: !prev.hasAccident }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("--- Car Listing Data ---", formData);
    
    try {
      const res = await fetch("http://localhost:3000/api/Cars", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      alert("Listing published successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mb-20 px-4">
      <div className="mb-10">
        <h1 className="text-4xl font-serif text-white mb-2">List Your Masterpiece</h1>
        <p className="text-gray-400 font-light">Provide the details of your vehicle for our discerning collectors.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* SECTION 1: CORE VEHICLE INFORMATION */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <Car size={20} />
            </div>
            <h2 className="text-xl font-semibold text-white">Core Vehicle Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 ml-1">Make</label>
              <select 
                name="make"
                value={formData.make}
                onChange={handleChange}
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none appearance-none text-white"
              >
                <option value="">Select Make</option>
                <option value="Porsche">Porsche</option>
                <option value="Ferrari">Ferrari</option>
                <option value="Lamborghini">Lamborghini</option>
                <option value="Aston Martin">Aston Martin</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 ml-1">Model</label>
              <input 
                name="model"
                type="text" 
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g. 911 GT3 RS" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none transition-all text-white" 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Year</label>
                <input 
                  name="year"
                  type="number" 
                  value={formData.year}
                  onChange={handleChange}
                  placeholder="2024" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Trim</label>
                <input 
                  name="trim"
                  type="text" 
                  value={formData.trim}
                  onChange={handleChange}
                  placeholder="Weissach Pkg" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 ml-1 flex items-center gap-2">
                <Gauge size={14} /> Mileage
              </label>
              <input 
                name="mileage"
                type="text" 
                value={formData.mileage}
                onChange={handleChange}
                placeholder="e.g. 5,000 km" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
              />
            </div>
          </div>
        </div>

        {/* SECTION 2: TECHNICAL & CONDITION */}
        {/* ... (Kept same as your original) ... */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl">
           <div className="flex items-center gap-3 mb-8">
             <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
               <Settings size={20} />
             </div>
             <h2 className="text-xl font-semibold text-white">Technical & Condition Details</h2>
           </div>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-400 ml-1">Engine Size</label>
               <input name="engineSize" type="text" value={formData.engineSize} onChange={handleChange} placeholder="e.g. 4.0L V8" className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none transition-all text-white" />
             </div>
             <div className="space-y-2">
               <label className="text-sm font-medium text-gray-400 ml-1">Drivetrain</label>
               <select name="drivetrain" value={formData.drivetrain} onChange={handleChange} className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none appearance-none text-white">
                 <option value="RWD">RWD</option>
                 <option value="AWD">AWD</option>
                 <option value="FWD">FWD</option>
                 <option value="4WD">4WD</option>
               </select>
             </div>
           </div>
        </div>

        {/* SECTION 3: VISUALS & PRICING (Updated with Image Link) */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <UploadCloud size={20} />
            </div>
            <h2 className="text-xl font-semibold text-white">Visuals & Pricing</h2>
          </div>

          {/* New Image URL Input */}
          <div className="space-y-4">
            <label className="text-sm font-medium text-gray-400 ml-1 flex items-center gap-2">
              <LinkIcon size={14} /> Car Image URL
            </label>
            <input 
              name="imageUrl"
              type="url" 
              value={formData.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/your-car-image.jpg" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
            />
            {formData.imageUrl && (
              <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 aspect-video bg-black/20">
                <img 
                  src={formData.imageUrl} 
                  alt="Car Preview" 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.src = 'https://via.placeholder.com/800x450?text=Invalid+Image+URL'; }}
                />
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="relative">
              <label className="text-sm font-medium text-gray-400 ml-1">Asking Price</label>
              <div className="relative mt-2">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-yellow-500 font-bold">$</span>
                <input 
                  name="price"
                  type="number" 
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl pl-10 pr-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
                />
              </div>
            </div>
            <div className="flex items-end pb-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <input 
                  name="isNegotiable"
                  type="checkbox" 
                  checked={formData.isNegotiable}
                  onChange={handleChange}
                  className="w-6 h-6 rounded bg-white/5 border-white/10 accent-yellow-500" 
                />
                <span className="text-sm text-gray-400 group-hover:text-white transition-colors">Price is Negotiable</span>
              </label>
            </div>
          </div>
        </div>

        {/* SECTION 4: DESCRIPTION & CONTACT */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[40px] p-8 md:p-12 shadow-2xl">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500">
              <MapPin size={20} />
            </div>
            <h2 className="text-xl font-semibold text-white">Seller Description & Contact</h2>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-400 ml-1">Detailed Description</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={5}
                placeholder="Describe modifications, quirks, or service history highlights..." 
                className="w-full bg-white/5 border border-white/10 rounded-3xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none transition-all text-white"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Location</label>
                <input 
                  name="location"
                  type="text" 
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400 ml-1">Phone Number</label>
                <input 
                  name="phone"
                  type="tel" 
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 focus:border-yellow-500/50 focus:outline-none text-white" 
                />
              </div>
            </div>
          </div>

          <button type="submit" className="w-full mt-12 bg-yellow-500 hover:bg-yellow-400 text-black font-black py-5 rounded-2xl shadow-[0_20px_40px_rgba(234,179,8,0.2)] hover:scale-[1.01] transition-all uppercase tracking-widest">
            Publish Listing
          </button>
        </div>
      </form>
    </div>
  );
};

export default SellCarForm;