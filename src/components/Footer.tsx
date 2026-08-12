"use client";

import React from "react";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";
import { IoSend } from "react-icons/io5";

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold text-xl">
                C
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Custom<span className="text-purple-500">Hub</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm">
              Your one-stop marketplace for premium custom-made products, personalized gifts, and graphic design services. Create, customize, flourish.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                <FaFacebookF className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
                <FaLinkedinIn className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Shop Links */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Shop Categories</h4>
            <ul className="space-y-2.5">
              <li><Link href="/shop?categoryId=custom-t-shirts" className="hover:text-purple-400 transition-colors">Custom T-Shirts</Link></li>
              <li><Link href="/shop?categoryId=mugs-cups" className="hover:text-purple-400 transition-colors">Mugs & Cups</Link></li>
              <li><Link href="/shop?categoryId=phone-cases" className="hover:text-purple-400 transition-colors">Phone Cases</Link></li>
              <li><Link href="/shop?categoryId=wall-art-frames" className="hover:text-purple-400 transition-colors">Wall Art & Frames</Link></li>
              <li><Link href="/shop?categoryId=logo-branding" className="hover:text-purple-400 transition-colors">Logo & Branding</Link></li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Company</h4>
            <ul className="space-y-2.5">
              <li><Link href="/shop" className="hover:text-purple-400 transition-colors">About Us</Link></li>
              <li><Link href="/shop" className="hover:text-purple-400 transition-colors">How It Works</Link></li>
              <li><Link href="/shop" className="hover:text-purple-400 transition-colors">Careers</Link></li>
              <li><Link href="/shop" className="hover:text-purple-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/shop" className="hover:text-purple-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-base mb-4">Newsletter</h4>
            <p className="text-xs mb-3 text-slate-400">Subscribe to get special discounts and custom gift ideas.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:border-purple-500"
                />
                <button type="submit" className="absolute right-3 top-3 text-purple-400 hover:text-purple-300">
                  <IoSend className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} CustomHub. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Visa</span>
            <span>MasterCard</span>
            <span>bKash</span>
            <span>Nagad</span>
            <span>PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};