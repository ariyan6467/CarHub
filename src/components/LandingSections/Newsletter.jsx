"use client";
import React from 'react';

const Newsletter = () => {
    return (
        <section className="py-24 bg-[#080808] border-t border-white/5">
            <div className="max-w-3xl mx-auto px-6 text-center">
                <h2 className="font-serif text-3xl text-white mb-4">Stay Ahead of the Curve</h2>
                <p className="text-neutral-500 mb-8 max-w-lg mx-auto">Subscribe to our newsletter for exclusive updates on new inventory, private events, and market insights.</p>
                <form className="flex flex-col md:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="Enter your email address" className="flex-grow bg-lux-panel border border-white/10 px-6 py-4 text-white outline-none focus:border-lux-gold transition-colors" />
                    <button className="bg-lux-gold text-black font-bold uppercase tracking-widest px-8 py-4 hover:bg-white transition-colors duration-300">Subscribe</button>
                </form>
                <p className="mt-4 text-[10px] text-neutral-600 uppercase tracking-wide">No spam. Unsubscribe anytime.</p>
            </div>
        </section>
    );
};

export default Newsletter;
