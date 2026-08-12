import React from 'react';
import { Sparkles, ShieldCheck, Lock, Truck } from 'lucide-react';

export const Benefits = () => {
  const benefitsList = [
    {
      icon: <Sparkles className="w-6 h-6 text-purple-600" />,
      title: "Unique & Custom Made",
      description: "Made to match your needs",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-purple-600" />,
      title: "Quality Guaranteed",
      description: "Premium quality products",
    },
    {
      icon: <Lock className="w-6 h-6 text-purple-600" />,
      title: "Secure Payments",
      description: "100% safe & secure",
    },
    {
      icon: <Truck className="w-6 h-6 text-purple-600" />,
      title: "On-Time Delivery",
      description: "Fast & reliable delivery",
    },
  ];

  return (
    <section className="py-12 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefitsList.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-purple-50/30 hover:border-purple-100 transition-all duration-300"
            >
              {/* Icon Container with light purple background */}
              <div className="w-12 h-12 rounded-xl bg-purple-100/80 flex items-center justify-center shrink-0">
                {item.icon}
              </div>

              {/* Text Info */}
              <div>
                <h4 className="text-sm font-bold text-slate-900 tracking-tight">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};