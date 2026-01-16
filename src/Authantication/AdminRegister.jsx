"use client";
import React from 'react';
// Added Image icon
import { User, Mail, Lock, ArrowRight, ShieldCheck, Key, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { useForm } from "react-hook-form";
import UseAuth from '../Auth/UseAuth';

const AdminRegister = () => {
    const { handleRegister, insertInfo, user, setUser, } = UseAuth();
    console.log(user)
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        // data.profileImage will be a FileList. 
        // To get the actual file: data.profileImage[0]
        const submissionData = {
            ...data,
            role: 'admin',
            // profileImage: data.profileImage[0] 
        };

        console.log("Admin Form Data:", submissionData);

        const { email, password, fullName, profileImage } = submissionData;

        handleRegister(email, password)
            .then((res) => {

                insertInfo({ displayName: fullName, photoURL: profileImage })
                    .then(() => {
                        console.log("User profile updated successfully");
                    })
                    .catch((error) => {
                        // An error occurred
                        console.error("Error updating profile:", error);
                    });
                setUser(res.user);
                alert("Registration successful");
            })
            .catch((err) => {
                console.error(err);
            });
    };

    return (
        <div className="relative h-screen w-full overflow-hidden flex items-center justify-center px-6">

            {/* --- HERO BACKGROUND SYSTEM --- */}
            <div className="absolute inset-0 bg-lux-charcoal">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-50 scale-105 animate-pulse"
                    style={{ animationDuration: '10s' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
            </div>

            <div className="relative z-10 w-full max-w-md mt-8 animate-fade-in overflow-y-auto max-h-[90vh] custom-scrollbar">
                <div className="text-center mb-6">
                    <p className="text-lux-gold text-[10px] font-semibold tracking-[0.3em] uppercase mb-3">System Access</p>
                    <h1 className="font-serif text-4xl text-white mb-2 tracking-tight">Admin Portal</h1>
                    <p className="text-neutral-400 text-xs font-light">Secure access for platform oversight.</p>
                </div>

                <div className="bg-black/40 border border-white/10 p-8 rounded-xl backdrop-blur-md shadow-2xl">
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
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
                                    className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.fullName && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.fullName.message}</p>}
                        </div>

                        {/* Profile Image Input - NEW SECTION */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest ml-1">Profile Picture</label>
                            <div className="relative">
                                <ImageIcon className="absolute left-3 top-3 text-neutral-500 w-4 h-4" />
                                <input
                                    type="url"
                                    accept="image/*"
                                    {...register("profileImage", { required: "Profile image is required" })}
                                    className={`w-full bg-white/5 border ${errors.profileImage ? 'border-red-500' : 'border-white/10'} text-white text-xs pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold file:mr-4 file:py-1 file:px-2 file:rounded-md file:border-0 file:text-[10px] file:font-semibold file:bg-lux-gold file:text-black hover:file:bg-white transition-all`}
                                />
                            </div>
                            {errors.profileImage && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.profileImage.message}</p>}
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
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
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
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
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
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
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
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-2.5 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-2 bg-lux-gold text-lux-black font-bold py-3.5 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-all group active:scale-[0.98]"
                        >
                            <span className="text-xs tracking-widest">REGISTER ADMIN</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-4 pt-4 border-t border-white/10 text-center">
                        <p className="text-neutral-500 text-xs">
                            Switch Role? {' '}
                            <Link href="/login" className="text-lux-gold hover:text-white transition-colors">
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