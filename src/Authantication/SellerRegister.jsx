import React from 'react';
import { User, Mail, Lock, ArrowRight, Phone, Store, Briefcase, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router'; // Changed to react-router-dom as it's the standard
import { useForm } from "react-hook-form";
import UseAuth from '../Auth/UseAuth';

const SellerRegister = () => {
    const { handleRegister, insertInfo, setUser } = UseAuth();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        const submissionData = { ...data, role: 'seller' };
        console.log("Seller Form Data:", submissionData);
        const { email, password, fullName, profileImage } = submissionData;
        
        handleRegister(email, password)
            .then((res) => {
                insertInfo({ displayName: fullName, photoURL: profileImage })
                    .then(() => {
                        console.log("User profile updated successfully");
                    })
                    .catch((error) => {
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
        <div className="relative min-h-screen w-full flex items-center justify-center px-6 py-12 overflow-hidden">
            
            {/* HERO BACKGROUND LOGIC APPLIED HERE */}
            <div className="absolute inset-0 bg-[#050505]">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-40 scale-105 animate-pulse"
                    style={{ animationDuration: '10s' }}
                />
                {/* The Gradients that give it the 'Hero' depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/50"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]"></div>
            </div>

            {/* FORM CONTAINER - Now with z-index to sit above background */}
            <div className="relative z-10 w-full max-w-lg mt-10 animate-fade-in">
                <div className="text-center mb-8">
                    <p className="text-amber-500 text-[10px] font-semibold tracking-[0.3em] uppercase mb-3">Partner with Excellence</p>
                    <h1 className="font-serif text-4xl md:text-5xl text-white mb-3 tracking-tight">
                        Seller <span className="italic text-neutral-300">Registration</span>
                    </h1>
                    <p className="text-neutral-400 text-sm font-light max-w-xs mx-auto">
                        List your luxury inventory and reach the world's most discerning collectors.
                    </p>
                </div>

                <div className="bg-black/40 border border-white/10 p-8 rounded-xl backdrop-blur-md shadow-2xl">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        
                        {/* Full Name */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="John Doe"
                                    {...register("fullName", { required: "Full name is required" })}
                                    className={`w-full bg-white/5 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.fullName && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.fullName.message}</p>}
                        </div>

                        {/* Profile Image Input */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Profile Picture</label>
                            <div className="relative">
                                <ImageIcon className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="url" 
                                    placeholder="https://example.com/profile.jpg"
                                    {...register("profileImage", { required: "Profile image is required" })}
                                    className={`w-full bg-white/5 border ${errors.profileImage ? 'border-red-500' : 'border-white/10'} text-white text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.profileImage && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.profileImage.message}</p>}
                        </div>

                        {/* Dealership Name */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Dealership Name</label>
                            <div className="relative">
                                <Store className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="Elite Motors"
                                    {...register("shopName", { required: "Shop name is required" })}
                                    className={`w-full bg-white/5 border ${errors.shopName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {/* Email */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                    <input 
                                        type="email" 
                                        {...register("email", { required: "Required" })}
                                        className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="space-y-1">
                                <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                    <input 
                                        type="tel" 
                                        placeholder="+1..."
                                        {...register("phone", { required: "Required" })}
                                        className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Seller Type */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Seller Type</label>
                            <div className="relative">
                                <Briefcase className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <select 
                                    {...register("sellerType", { required: "Select a type" })}
                                    className="w-full bg-black border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500 appearance-none"
                                >
                                    <option value="individual">Individual Private Seller</option>
                                    <option value="dealer">Certified Dealership</option>
                                    <option value="broker">Auto Broker</option>
                                </select>
                            </div>
                        </div>

                        {/* Password */}
                        <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    {...register("password", { required: "Password is required", minLength: 8 })}
                                    className="w-full bg-white/5 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-amber-500"
                                />
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-white text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-amber-500 transition-all group mt-6"
                        >
                            <span className="tracking-widest text-xs">CREATE SELLER ACCOUNT</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/10 text-center">
                        <p className="text-neutral-500 text-xs tracking-wide">
                            Already part of our network? {' '}
                            <Link to="/login" className="text-white hover:text-amber-500 transition-colors font-semibold underline underline-offset-4">Sign In</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellerRegister;