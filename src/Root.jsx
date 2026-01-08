import React from 'react';
import Navbar from './components/Navbar';
import { Outlet } from 'react-router';
import Footer from './components/Footer';

const Root = () => {
    return (
        /* - min-h-screen: Ensures the black background fills the whole height.
           - flex-col: Works with flex-grow on the main tag to push the footer down.
           - selection: Custom gold text highlighting to match your theme.
        */
        <div className="min-h-screen bg-[#050505] flex flex-col selection:bg-lux-gold/30 selection:text-lux-gold">
            
            {/* The Navbar remains at the top */}
            <Navbar />

            {/* The main tag uses flex-grow so it takes up all available space,
                ensuring the Footer stays at the very bottom of the page.
            */}
            <main className="flex-grow">
                <Outlet />
            </main>

            {/* The Footer will now stay at the bottom regardless of content size */}
            <Footer />
            
        </div>
    );
};

export default Root;