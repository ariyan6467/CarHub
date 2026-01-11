import React from 'react';
import { User, Mail, Lock, ArrowRight, Phone, Car, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router';
import { useForm } from "react-hook-form";
import UseAuth from '../Auth/UseAuth';

const BuyerRegister = () => {
    const { handleRegister, insertInfo, setUser } = UseAuth();
    // 1. Initialize useForm
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // 2. Define the submit handler
    const onSubmit = (data) => {
        // Tagging as 'buyer' for your single-sheet database logic as requested
        const submissionData = { ...data, role: 'buyer' };
        console.log("Buyer Form Data:", submissionData);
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
        <header className="relative min-h-screen w-full overflow-hidden flex items-center justify-center py-12 px-6">
            
            {/* --- HERO STYLE VIDEO/IMAGE BACKGROUND --- */}
            <div className="absolute inset-0 bg-lux-charcoal">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-50 scale-105 animate-pulse"
                    style={{ animationDuration: '12s' }}
                />
                {/* Cinematic Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
            </div>

            {/* --- REGISTRATION FORM CONTAINER --- */}
            <div className="relative z-10 w-full max-w-md animate-fade-in">
                
                {/* Header Section */}
                <div className="text-center mb-8">
                    <p className="text-lux-gold text-[10px] font-semibold tracking-[0.3em] uppercase mb-3">
                        Membership Enrollment
                    </p>
                    <h1 className="font-serif text-4xl text-white mb-2 tracking-tight">
                        Create Account
                    </h1>
                    <p className="text-neutral-400 text-sm font-light">
                        Join our exclusive circle of automotive enthusiasts.
                    </p>
                </div>

                {/* Glassmorphism Card */}
                <div className="bg-white/[0.03] border border-white/10 p-8 rounded-2xl backdrop-blur-xl shadow-2xl">
                    <form 
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-5"
                    >
                        {/* Name Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="John Doe"
                                    {...register("fullName", { required: "Full name is required" })}
                                    className={`w-full bg-black/20 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.fullName && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.fullName.message}</p>}
                        </div>

                        {/* Profile Image Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Profile Picture</label>
                            <div className="relative">
                                <ImageIcon className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="url" 
                                    placeholder="https://example.com/profile.jpg"
                                    {...register("profileImage", { required: "Profile image is required" })}
                                    className={`w-full bg-black/20 border ${errors.profileImage ? 'border-red-500' : 'border-white/10'} text-white text-xs pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.profileImage && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.profileImage.message}</p>}
                        </div>

                        {/* Phone Number Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Phone Number</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="tel" 
                                    placeholder="+1 (555) 000-0000"
                                    {...register("phone", { required: "Phone number is required" })}
                                    className={`w-full bg-black/20 border ${errors.phone ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                        </div>

                        {/* Interest Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Interested In</label>
                            <div className="relative">
                                <Car className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4 pointer-events-none" />
                                <select 
                                    {...register("interest")}
                                    className="w-full bg-black/40 border border-white/10 text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all appearance-none cursor-pointer"
                                >
                                    <option value="luxury" className="bg-lux-black text-white">Luxury Sedans</option>
                                    <option value="sports" className="bg-lux-black text-white">Sports Cars</option>
                                    <option value="suv" className="bg-lux-black text-white">Premium SUVs</option>
                                </select>
                            </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="email" 
                                    placeholder="name@luxury.com"
                                    {...register("email", { 
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        }
                                    })}
                                    className={`w-full bg-black/20 border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.email.message}</p>}
                        </div>

                        {/* Password Input */}
                        <div className="space-y-1.5">
                            <label className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3.5 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    {...register("password", { 
                                        required: "Password is required",
                                        minLength: { value: 8, message: "Minimum 8 characters" }
                                    })}
                                    className={`w-full bg-black/20 border ${errors.password ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-all placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.password && <p className="text-red-500 text-[9px] mt-1 uppercase tracking-wider">{errors.password.message}</p>}
                        </div>

                        {/* Submit Button - Hero Style */}
                        <button 
                            type="submit"
                            className="w-full mt-4 group relative px-8 py-4 bg-white text-lux-black text-xs font-bold tracking-widest overflow-hidden transition-all hover:bg-lux-gold"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                COMPLETE REGISTRATION
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </form>

                    {/* Footer Links */}
                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-neutral-500 text-xs">
                            Already part of the circle? {' '}
                            <Link to="/login" className="text-lux-gold hover:text-white transition-colors underline underline-offset-4 decoration-lux-gold/30">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Legal Disclaimer */}
                <p className="mt-8 text-center text-[9px] text-neutral-600 uppercase tracking-[0.2em] leading-relaxed">
                    By registering, you agree to our <br />
                    <span className="text-neutral-500 cursor-pointer hover:text-white transition-colors">Terms of Service</span> & <span className="text-neutral-500 cursor-pointer hover:text-white transition-colors">Privacy Policy</span>
                </p>
            </div>
        </header>
    );
};

export default BuyerRegister;