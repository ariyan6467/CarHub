import DashNavbar from "@/Layout/Dashboard/DashNavbar";
import React from "react";

export const metadata = {
  title: "Dashboard | Premium Cars",
  description: "Manage your luxury fleet and performance.",
};

const DashboardLayout = ({ children }) => {
  return (
    // Main wrapper with the Hero background image
    <div className="relative min-h-screen w-full overflow-hidden text-gray-100 font-sans selection:bg-yellow-500/30">
      {/* Video Background Simulation - Same as Hero */}
      <div className="fixed inset-0 bg-lux-charcoal">
        <img
          src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
          alt="Luxury Car"
          className="w-full h-full object-cover opacity-60 scale-105 animate-pulse"
          style={{ animationDuration: "10s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
      </div>

      {/* Sticky Navbar with z-index to stay above background effects */}
      <div className="fixed z-50 top-0 left-0 right-0 px-6 py-4">
        <div className="max-w-[1600px] mx-auto">
          <DashNavbar />
        </div>
      </div>

      {/* Main Content Area */}
      <main className="relative z-10 pt-28 pb-12 px-6">
        <div className="max-w-[1600px] mx-auto relative">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
