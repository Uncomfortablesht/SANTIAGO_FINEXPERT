import React from "react";
import {
  ArrowRight,
  ChartNoAxesCombined,
  FileText,
  ShieldCheck,
} from "lucide-react";

const About = () => {
  const services = [
    {
      title: "Tax Preparation",
      description:
        "Strategic tax planning and preparation to maximize your returns and ensure compliance.",
      icon: FileText,
    },
    {
      title: "Financial Analysis",
      description:
        "In-depth reporting and forecasting to help you make informed business decisions.",
      icon: ChartNoAxesCombined,
    },
    {
      title: "Audit Defense",
      description:
        "Expert representation and support during IRS audits and financial reviews.",
      icon: ShieldCheck,
    },
  ];

  return (
    <>
      <section id="services" className="bg-slate-100 py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Our Expertise
            </p>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
              Comprehensive Financial Solutions
            </h2>
            <p className="mt-5 text-xm text-slate-600">
              From daily bookkeeping to complex tax litigation, we provide a
              full spectrum of accounting services.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.title}
                  className="rounded-2xl border border-slate-200 bg-gray-200 p-7 md:p-8"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-600 shadow-sm">
                    <Icon size={22} strokeWidth={2.2} />
                  </div>

                  <h3 className="mt-6 text-3xl font-bold text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-lg leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <a
                    href="#"
                    className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-blue-600 transition hover:text-blue-700"
                  >
                    Learn more
                    <ArrowRight size={18} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
