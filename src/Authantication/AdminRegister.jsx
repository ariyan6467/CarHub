import React from 'react';
import { User, Mail, Lock, ArrowRight, ShieldCheck, Key } from 'lucide-react';
import { Link } from 'react-router';
import { useForm } from "react-hook-form";
import UseAuth from '../Auth/UseAuth';

const AdminRegister = () => {
    const {handleRegister}= UseAuth();
    // console.log(handleRegister);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        const submissionData = { ...data, role: 'admin' };
        console.log("Admin Form Data:", submissionData);
        const email = submissionData.email;
        const password = submissionData.password; 
        handleRegister(email,password)
        .then((res)=> {
            console.log(res.user);
            alert("register done")
        })
        .catch((err)=> {
            console.error(err);
        })
    };

    return (
        /* Added h-screen and changed relative positioning to match Hero structure */
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center px-6">
            
            {/* --- HERO BACKGROUND SYSTEM --- */}
            <div className="absolute inset-0 bg-lux-charcoal">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-50 scale-105 animate-pulse"
                    style={{ animationDuration: '10s' }}
                />
                {/* Vertical Gradient (Bottom to Top) */}
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/40 to-transparent"></div>
                {/* Horizontal Gradient (Sides to Center) */}
                <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
            </div>
            {/* ------------------------------- */}

            <div className="relative z-10 w-full max-w-md mt-8 animate-fade-in">
                <div className="text-center mb-8">
                    <p className="text-lux-gold text-[10px] font-semibold tracking-[0.3em] uppercase mb-3">System Access</p>
                    <h1 className="font-serif text-4xl text-white mb-2 tracking-tight">Admin Portal</h1>
                    <p className="text-neutral-400 text-xs font-light">Secure access for platform oversight.</p>
                </div>

                {/* Added backdrop-blur-md for better glassmorphism effect against the car image */}
                <div className="bg-black/40 border border-white/10 p-8 rounded-xl backdrop-blur-md shadow-2xl">
                    <form 
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        {/* Name Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="Admin Name"
                                    {...register("fullName", { required: "Full name is required" })}
                                    className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.fullName && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.fullName.message}</p>}
                        </div>

                        {/* Staff ID Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Staff ID</label>
                            <div className="relative">
                                <ShieldCheck className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="ADM-2026-001"
                                    {...register("staffId", { required: "Staff identification is required" })}
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Corporate Email</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input 
                                    type="email" 
                                    placeholder="admin@luxury.com"
                                    {...register("email", { required: "Email is required" })}
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        {/* Access Key */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Access Key</label>
                            <div className="relative">
                                <Key className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="System Secret"
                                    {...register("accessKey", { required: "Key required" })}
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    {...register("password", { required: "Password required" })}
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full mt-4 bg-lux-gold text-lux-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-all group active:scale-[0.98]"
                        >
                            <span className="text-xs tracking-widest">REGISTER ADMIN</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-white/10 text-center">
                        <p className="text-neutral-500 text-xs">
                            Switch Role? {' '}
                            <Link to="/login" className="text-lux-gold hover:text-white transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminRegister;