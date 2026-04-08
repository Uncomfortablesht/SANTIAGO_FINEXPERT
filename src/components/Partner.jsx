import React from "react";
import { CheckCircle2 } from "lucide-react";

const Partner = () => {
  const benefits = [
    "Certified Public Accountants",
    "24/7 Online Portal Access",
    "Dedicated Account Manager",
    "Transparent Flat-Fee Pricing",
  ];

  const stats = [
    { value: "15+", label: "Years Experience", color: "text-sky-400" },
    { value: "$2M+", label: "Taxes Saved", color: "text-emerald-400" },
    { value: "500+", label: "Clients Served", color: "text-violet-400" },
    { value: "100%", label: "Commitment", color: "text-amber-400" },
  ];

  return (
    <>
      <section
        id="about"
        className="py-20 md:py-24"
        style={{
          backgroundImage:
            "radial-gradient(circle at 0% 100%, rgba(6, 182, 212, 0.24), rgba(6, 182, 212, 0) 36%), radial-gradient(circle at 100% 0%, rgba(59, 130, 246, 0.22), rgba(59, 130, 246, 0) 40%), linear-gradient(90deg, #061330 0%, #08173f 55%, #0a1f5a 100%)",
        }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 lg:items-start">
            <div>
              <h2 className="text-4xl md:text-4xl font-bold leading-tight text-white">
                Why Partner With FinExpert?
              </h2>
              <p className="mt-6 max-w-xl text-xm leading-relaxed text-slate-200">
                We believe in proactive accounting. Instead of just reporting
                what happened, we help you plan for what&apos;s next. Our team
                of CPAs and financial advisors are dedicated to your success.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-center gap-3 text-xm text-slate-100"
                  >
                    <CheckCircle2 size={22} className="text-green-400" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 py-7">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-sm"
                >
                  <p className={`text-4xl font-bold ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xm text-slate-300">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partner;
