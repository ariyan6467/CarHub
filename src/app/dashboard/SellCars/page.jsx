
import React from 'react';

import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import SellCarForm from '@/Layout/Dashboard/SellCarForm';

export const metadata = {
  title: "Sell-Cars | Dashboard",
  description: "Manage your luxury fleet and performance.",
};

const AddSellingCarsPage = () => {
  return (
    <div className="relative animate-in fade-in duration-700">
      {/* Back Button & Breadcrumbs */}
      <div className="mb-8 flex items-center gap-4">
        <Link 
          href="/dashboard" 
          className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full transition-all group"
        >
          <ChevronLeft className="group-hover:-translate-x-0.5 transition-transform" size={20} />
        </Link>
        <div>
          <h4 className="text-yellow-500 text-[10px] font-bold uppercase tracking-[0.3em]">Inventory Management</h4>
          <p className="text-white text-sm font-medium">Create New Listing</p>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col items-center">
        {/* Progress Indicator (Optional) */}
        <div className="w-full max-w-4xl flex justify-between mb-12 px-2">
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-yellow-500 text-black flex items-center justify-center font-bold text-xs">1</div>
            <span className="text-[10px] font-bold text-white uppercase tracking-tighter">Specs</span>
          </div>
          <div className="flex-1 h-[2px] bg-white/10 self-center mx-4 mt-[-18px]"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/20 text-white flex items-center justify-center font-bold text-xs">2</div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Media</span>
          </div>
          <div className="flex-1 h-[2px] bg-white/10 self-center mx-4 mt-[-18px]"></div>
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-white/5 border border-white/20 text-white flex items-center justify-center font-bold text-xs">3</div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">Review</span>
          </div>
        </div>

        {/* The Transparent Form */}
        <SellCarForm />
      </div>

      {/* Footer Info */}
      <div className="max-w-4xl mx-auto text-center pb-20">
        <p className="text-gray-500 text-xs">
          By publishing, you agree to our <span className="text-white underline cursor-pointer">Seller Guidelines</span> and <span className="text-white underline cursor-pointer">Terms of Service</span>.
          <br />Your listing will be reviewed by our curators before going live.
        </p>
      </div>
    </div>
  );
};

export default AddSellingCarsPage;