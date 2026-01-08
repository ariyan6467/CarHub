import React from 'react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { useForm } from "react-hook-form";

const Register = () => {
    // 1. Initialize useForm
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // 2. Define the submit handler
    const onSubmit = (data) => {
        console.log("Form Data:", data);
        // Add your API call logic here
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6 py-12">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-lux-gold/5 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-lux-gold/5 blur-[120px] rounded-full"></div>
            </div>

            <div className="w-full max-w-md z-10">
                <div className="text-center mb-10">
                    <h1 className="font-serif text-4xl text-white mb-3 tracking-tight">Create Account</h1>
                    <p className="text-neutral-500 text-sm">Join our exclusive circle of automotive enthusiasts.</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm shadow-2xl">
                    {/* 3. Wrap onSubmit with handleSubmit */}
                    <form 
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-6"
                    >
                        {/* Name Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="text" 
                                    placeholder="John Doe"
                                    {...register("fullName", { required: "Full name is required" })}
                                    className={`w-full bg-lux-panel border ${errors.fullName ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.fullName && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider">{errors.fullName.message}</p>}
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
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
                                    className={`w-full bg-lux-panel border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider">{errors.email.message}</p>}
                        </div>

                        {/* Password Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                                <input 
                                    type="password" 
                                    placeholder="••••••••"
                                    {...register("password", { 
                                        required: "Password is required",
                                        minLength: { value: 8, message: "Password must be at least 8 characters" }
                                    })}
                                    className={`w-full bg-lux-panel border ${errors.password ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.password && <p className="text-red-500 text-[10px] mt-1 uppercase tracking-wider">{errors.password.message}</p>}
                        </div>

                        <button 
                            type="submit"
                            className="w-full bg-lux-gold text-lux-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-all group"
                        >
                            <span>REGISTER</span>
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-neutral-500 text-sm">
                            Already have an account? {' '}
                            <Link to="/login" className="text-lux-gold hover:text-white transition-colors">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="mt-8 text-center text-[10px] text-neutral-600 uppercase tracking-[0.2em] leading-relaxed">
                    By registering, you agree to our <br />
                    <span className="text-neutral-500 cursor-pointer hover:text-white">Terms of Service</span> & <span className="text-neutral-500 cursor-pointer hover:text-white">Privacy Policy</span>
                </p>
            </div>
        </div>
    );
};

export default Register;