'use client';
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { fetchApi } from '@/lib/api';
import { Sparkles, ArrowRight } from 'lucide-react';

export const PopularCategories = () => {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        // তোমার ব্যাকএন্ডের ক্যাটাগরি রাউট অনুযায়ী এন্ডপয়েন্ট সেট করো (যেমন: "/categories" বা "/products/categories")
        const res = await fetchApi<any[]>('/categories');
        if (res.success && res.data) {
          setCategories(res.data);
        }
      } catch (error) {
        console.error("Failed to load categories", error);
      } finally {
        setLoading(false);
      }
    }
    loadCategories();
  }, []);

  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Explore Categories</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Popular <span className="text-purple-600">Categories</span>
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Browse through our most popular custom products and design services.
            </p>
          </div>
          <Link 
            href="/shop" 
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:text-purple-700 transition-colors"
          >
            View All Categories <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-48 bg-slate-200 animate-pulse rounded-2xl"></div>
            ))}
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-slate-500 text-sm bg-white rounded-2xl border border-slate-100">
            No categories found from the database.
          </div>
        ) : (
          /* Categories Grid Cards */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat: any) => (
              <Link 
                href={`/shop?category=${cat.slug || cat._id}`} 
                key={cat._id || cat.id}
                className="group relative bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-purple-200 transition-all duration-300 flex flex-col items-center text-center"
              >
                {/* Category Icon / Image */}
                <div className="w-16 h-16 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform duration-300">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-10 h-10 object-contain" />
                  ) : (
                    <Sparkles className="w-8 h-8" />
                  )}
                </div>

                {/* Category Name */}
                <h3 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition-colors">
                  {cat.name}
                </h3>
                
                {/* Item Count / Description */}
                <p className="text-xs text-slate-500 mt-1">
                  {cat.productCount ? `${cat.productCount} Products Available` : 'Explore custom designs'}
                </p>
              </Link>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};