import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom Made, Just For You</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Custom Products & <br className="hidden sm:inline" />
              Services <span className="text-purple-600">Marketplace</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-600 max-w-lg leading-relaxed">
              Order custom products or services made just the way you imagine. Quality, creativity, and delivery you can trust.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="px-7 py-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium text-sm transition-all shadow-lg shadow-purple-600/25 flex items-center gap-2"
              >
                Shop Now
              </Link>
              <Link
                href="#how-it-works"
                className="px-7 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 font-medium text-sm border border-slate-200 transition-all shadow-sm"
              >
                How It Works
              </Link>
            </div>
          </div>

          {/* Right Image Collage Grid */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none h-[420px] sm:h-[480px]">
              
              {/* Background Card / Backdrop Element */}
              <div className="absolute right-4 top-2 w-72 sm:w-80 h-96 sm:h-[420px] bg-purple-100/70 rounded-3xl transform rotate-6 shadow-xl border border-purple-200/50 overflow-hidden flex items-center justify-center">
                {/* Placeholder or mock for hoodie background card */}
              </div>

              {/* Hoodie Card (Main Top Right) */}
              <div className="absolute right-6 top-6 w-64 sm:w-72 bg-white p-3 rounded-2xl shadow-xl border border-slate-100 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="bg-slate-100 rounded-xl h-44 sm:h-48 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 to-slate-800 flex flex-col items-center justify-center text-white p-4 text-center">
                    <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-1">Apparel</span>
                    <h3 className="text-lg font-bold">Your Design Here</h3>
                  </div>
                </div>
              </div>

              {/* Mug Card (Top Left) */}
              <div className="absolute left-0 top-12 w-44 sm:w-48 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 transform -rotate-6 hover:rotate-0 transition-transform duration-300">
                <div className="bg-slate-50 rounded-xl h-32 sm:h-36 flex items-center justify-center border border-slate-100">
                  <div className="text-center p-2">
                    <span className="text-[10px] text-slate-400 block font-medium">Mug Mockup</span>
                    <p className="text-xs font-bold text-slate-800 mt-1">Your Design Here</p>
                  </div>
                </div>
              </div>

              {/* Phone Case Card (Bottom Left) */}
              <div className="absolute left-4 bottom-4 w-40 sm:w-44 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="bg-pink-50/50 rounded-xl h-36 sm:h-40 flex items-center justify-center border border-pink-100">
                  <div className="text-center p-2">
                    <span className="text-[10px] text-pink-400 block font-medium">Phone Case</span>
                    <p className="text-xs font-bold text-slate-800 mt-1">Your Design Here</p>
                  </div>
                </div>
              </div>

              {/* Frame Card (Bottom Right) */}
              <div className="absolute right-12 bottom-0 w-48 sm:w-52 bg-white p-2.5 rounded-2xl shadow-xl border border-slate-100 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="bg-slate-100 rounded-xl h-28 sm:h-32 flex items-center justify-center border border-slate-200">
                  <div className="text-center p-2">
                    <span className="text-[10px] text-slate-400 block font-medium">Wall Frame</span>
                    <p className="text-xs font-bold text-slate-800 mt-1">Your Design Here</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};