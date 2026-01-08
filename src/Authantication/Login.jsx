import React from 'react';
import { Mail, Lock, LogIn, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 py-12 relative overflow-hidden">
            {/* Background Decorative Glows */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-lux-gold/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-lux-gold/5 blur-[120px] rounded-full"></div>
            </div>

            <div className="w-full max-w-md z-10">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="font-serif text-4xl text-white mb-3 tracking-tight">Welcome Back</h1>
                    <p className="text-neutral-500 text-sm">Access your private collection and preferences.</p>
                </div>

                {/* Form Card */}
                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm shadow-2xl">
                    <form className="space-y-6">
                        {/* Email Input */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                            </div>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="email" 
                                    placeholder="name@luxury.com"
                                    className="w-full bg-lux-panel border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                                <button type="button" className="text-[10px] text-lux-gold hover:text-white uppercase tracking-tighter transition-colors">
                                    Forgot?
                                </button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    className="w-full bg-lux-panel border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        {/* Submit Button */}
                        <button 
                            type="submit"
                            className="w-full bg-lux-gold text-lux-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-all group"
                        >
                            <span className="tracking-widest">SIGN IN</span>
                            <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    {/* Footer Links */}
                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-neutral-500 text-sm">
                            New to the showroom? {' '}
                            <Link to="/register" className="text-lux-gold hover:text-white transition-colors font-medium">
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Secure Note */}
                <div className="mt-8 flex items-center justify-center gap-2 opacity-40">
                    <div className="h-px w-8 bg-neutral-600"></div>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-[0.3em]">Secure Encryption</span>
                    <div className="h-px w-8 bg-neutral-600"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;