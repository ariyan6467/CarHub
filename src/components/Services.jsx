"use client";
import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

const Services = () => {
    const [loanValue, setLoanValue] = useState(250000);
    const [downPayment, setDownPayment] = useState(50000);
    const [term, setTerm] = useState(60);

    // Simple calculation for display (not accounting for exact interest logic if simply linear or compound, 
    // but using a rough estimate to match the static feeling or make it dynamic)
    // Formula: P * r * (1 + r)^n / ((1 + r)^n - 1)
    const calculatePayment = () => {
        const P = loanValue - downPayment;
        const r = 0.059 / 12; // 5.9% APR
        const n = term;
        if (P <= 0) return 0;
        const payment = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
        return Math.round(payment).toLocaleString();
    };

    return (
        <section id="finance" className="py-24 bg-[#0A0A0A] border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20">

                {/* Loan Calculator */}
                <div className="space-y-8">
                    <div>
                        <h2 className="font-serif text-3xl text-white mb-4 tracking-tight">Financial Services</h2>
                        <p className="text-neutral-500 text-sm leading-relaxed">Tailored financing solutions for your automotive investments. Calculate your estimated monthly payments below.</p>
                    </div>

                    <div className="bg-lux-panel p-8 rounded-sm border border-white/5 space-y-8">
                        <div>
                            <div className="flex justify-between text-xs text-white uppercase tracking-wide mb-3">
                                <span>Vehicle Price</span>
                                <span className="text-lux-gold">${loanValue.toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="50000"
                                max="1000000"
                                step="5000"
                                value={loanValue}
                                onChange={(e) => setLoanValue(Number(e.target.value))}
                                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer mb-2"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between text-xs text-white uppercase tracking-wide mb-3">
                                <span>Down Payment ({Math.round(downPayment / loanValue * 100)}%)</span>
                                <span className="text-lux-gold">${downPayment.toLocaleString()}</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max={loanValue}
                                step="5000"
                                value={downPayment}
                                onChange={(e) => setDownPayment(Number(e.target.value))}
                                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer mb-2"
                            />
                        </div>

                        <div>
                            <div className="flex justify-between text-xs text-white uppercase tracking-wide mb-3">
                                <span>Term (Months)</span>
                                <span className="text-lux-gold">{term}</span>
                            </div>
                            <input
                                type="range"
                                min="12"
                                max="84"
                                step="12"
                                value={term}
                                onChange={(e) => setTerm(Number(e.target.value))}
                                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer mb-2"
                            />
                        </div>

                        <div className="pt-6 border-t border-white/5 flex items-end justify-between">
                            <div>
                                <p className="text-xs text-neutral-500 uppercase tracking-wide">Est. Monthly Payment</p>
                                <p className="text-xs text-neutral-600 mt-1">*Based on 5.9% APR</p>
                            </div>
                            <div className="text-3xl font-serif text-white">${calculatePayment()}<span className="text-lg text-neutral-500">/mo</span></div>
                        </div>
                    </div>
                </div>

                {/* Consignment Form */}
                <div id="consign" className="space-y-8">
                    <div>
                        <h2 className="font-serif text-3xl text-white mb-4 tracking-tight">Sell Your Vehicle</h2>
                        <p className="text-neutral-500 text-sm leading-relaxed">Leverage our global network to sell your exotic vehicle. Submit your vehicle details for a preliminary valuation.</p>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2 group-focus-within:text-lux-gold transition-colors">Year</label>
                                <input type="text" className="w-full bg-transparent border-b border-neutral-800 py-2 text-white outline-none focus:border-lux-gold transition-colors font-medium" />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2 group-focus-within:text-lux-gold transition-colors">Make</label>
                                <input type="text" className="w-full bg-transparent border-b border-neutral-800 py-2 text-white outline-none focus:border-lux-gold transition-colors font-medium" />
                            </div>
                        </div>
                        <div className="group">
                            <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2 group-focus-within:text-lux-gold transition-colors">Model & Trim</label>
                            <input type="text" className="w-full bg-transparent border-b border-neutral-800 py-2 text-white outline-none focus:border-lux-gold transition-colors font-medium" />
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2 group-focus-within:text-lux-gold transition-colors">Mileage</label>
                                <input type="text" className="w-full bg-transparent border-b border-neutral-800 py-2 text-white outline-none focus:border-lux-gold transition-colors font-medium" />
                            </div>
                            <div className="group">
                                <label className="block text-[10px] uppercase tracking-widest text-neutral-500 mb-2 group-focus-within:text-lux-gold transition-colors">VIN (Optional)</label>
                                <input type="text" className="w-full bg-transparent border-b border-neutral-800 py-2 text-white outline-none focus:border-lux-gold transition-colors font-medium" />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button type="button" className="w-full py-4 bg-white text-lux-black font-semibold text-sm tracking-wide hover:bg-lux-gold transition-colors flex justify-center items-center gap-2">
                                SUBMIT FOR VALUATION
                                <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Services;
