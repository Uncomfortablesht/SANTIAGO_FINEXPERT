import { Calculator, Icon } from "lucide-react";
import React from "react";

const Hero = () => {
  return (
    <>
      <section
        id="home"
        className="h-screen bg-cover bg-center flex items-center justify-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(rgba(37, 99, 235, 0.75), rgba(37, 99, 235, 0.75)), url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <span className=" flex  items-center w-fit gap-2 rounded-full border border-blue-200/30 bg-blue-500/50 px-4 py-1 text-sm font-semibold text-blue-100">
              <Calculator size={1} className="bg-blue-600 py-1 px-1 rounded" />
              Trusted by 500+ Businesses
            </span>

            <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
              Precision Accounting for
              <span className="block text-blue-200">Growing Businesses</span>
            </h1>

            <p className="mt-6 text-lg md:text-2xl text-blue-100/90 leading-relaxed">
              We handle the numbers so you can handle the business. Expert tax
              strategy, bookkeeping, and CFO services tailored to your goals.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700">
                Schedule Consultation
              </button>
              <button className="rounded-lg border border-blue-200/40 bg-transparent px-6 py-3 font-semibold text-white transition hover:bg-white/10">
                View Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
