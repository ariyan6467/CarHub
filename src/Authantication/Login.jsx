"use client";
import React from 'react';
import { Mail, Lock, LogIn } from 'lucide-react';
import Link from 'next/link';
import { useForm } from "react-hook-form"; // 1. Import the hook
import UseAuth from '../Auth/UseAuth';

const Login = () => {
    const { handleLogin } = UseAuth();

    // 2. Initialize useForm
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    // 3. Define the submission handler
    const onSubmit = (data) => {
        console.log("Form Data:", data);
        const email = data.email;
        const password = data.password;
        handleLogin(email, password)
            .then((res) => {
                console.log(res.user);
                alert("login done")
            })
            .catch((err) => {
                console.error(err);
            })
    };

    return (
        <div className="relative min-h-screen w-full flex items-center justify-center px-6 py-12 overflow-hidden">
            {/* Background Simulation */}
            <div className="absolute inset-0 bg-lux-charcoal">
                <img
                    src="https://images.unsplash.com/photo-1614200179396-2bdb77ebf81b?q=80&w=2532&auto=format&fit=crop"
                    alt="Luxury Car Background"
                    className="w-full h-full object-cover opacity-50 scale-105 animate-pulse"
                    style={{ animationDuration: '10s' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lux-black via-lux-black/60 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-lux-black/80 via-transparent to-lux-black/80"></div>
            </div>

            <div className="relative z-10 w-full max-w-md animate-fade-in">
                <div className="text-center mb-10">
                    <p className="text-lux-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Private Access</p>
                    <h1 className="font-serif text-4xl text-white mb-3 tracking-tight">Welcome Back</h1>
                    <p className="text-neutral-400 text-sm">Access your private collection and preferences.</p>
                </div>

                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md shadow-2xl">
                    {/* 4. Use handleSubmit to wrap your onSubmit function */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                        {/* Email Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-3 text-neutral-600 w-4 h-4" />
                                <input
                                    type="email"
                                    placeholder="name@luxury.com"
                                    {...register("email", { required: "Email is required" })} // 5. Register input
                                    className={`w-full bg-lux-black/40 border ${errors.email ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.email && <p className="text-red-500 text-[10px] uppercase mt-1 ml-1">{errors.email.message}</p>}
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
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: { value: 6, message: "Minimum 6 characters" }
                                    })} // 5. Register input with validation
                                    className={`w-full bg-lux-black/40 border ${errors.password ? 'border-red-500' : 'border-white/10'} text-white text-sm pl-10 pr-4 py-3 rounded-lg focus:outline-none focus:border-lux-gold transition-colors placeholder:text-neutral-700`}
                                />
                            </div>
                            {errors.password && <p className="text-red-500 text-[10px] uppercase mt-1 ml-1">{errors.password.message}</p>}
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-white text-lux-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-lux-gold transition-all group"
                        >
                            <span className="tracking-widest text-sm">SIGN IN</span>
                            <LogIn className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="mt-8 pt-6 border-t border-white/5 text-center">
                        <p className="text-neutral-500 text-sm">
                            New to the showroom? {' '}
                            <Link href="/register" className="text-lux-gold hover:text-white transition-colors font-medium">
                                Create Account
                            </Link>
                        </p>
                    </div>
                </div>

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