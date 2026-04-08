import React from "react";
import { CheckCircle2 } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "$199",
      suffix: "/month",
      features: [
        "Monthly Bookkeeping",
        "Annual Tax Filing",
        "Email Support",
        "Basic Reports",
      ],
      featured: false,
      ctaStyle: "outlined",
    },
    {
      name: "Business",
      price: "$499",
      suffix: "/month",
      features: [
        "Weekly Bookkeeping",
        "Quarterly Tax Strategy",
        "Priority Phone Support",
        "CFO Dashboard",
        "Payroll Management",
      ],
      featured: true,
      ctaStyle: "solid",
    },
    {
      name: "Enterprise",
      price: "Custom",
      suffix: "",
      features: [
        "Dedicated Accounting Team",
        "Daily Reconciliation",
        "Audit Representation",
        "Financial Forecasting",
        "Custom Integrations",
      ],
      featured: false,
      ctaStyle: "outlined",
    },
  ];

  return (
    <>
      <section id="pricing" className="bg-gray-300 py-24 md:py-28">
        <div className="max-w-4xl mx-auto px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-xm text-slate-600">
              No hidden fees. Choose a plan that fits your business size.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border bg-slate-100 p-7 md:p-8 ${
                  plan.featured
                    ? "border-blue-500 shadow-[0_8px_20px_rgba(37,99,235,0.15)]"
                    : "border-slate-300"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-5 py-1 text-sm font-semibold text-white shadow-md">
                    Most Popular
                  </span>
                )}

                <h3 className="text-2xl font-bold text-slate-900">
                  {plan.name}
                </h3>

                <div className="mt-4 flex items-end gap-1">
                  <p className="text-4xl font-bold leading-none text-slate-900">
                    {plan.price}
                  </p>
                  {plan.suffix && (
                    <p className=" text-xm text-slate-500">{plan.suffix}</p>
                  )}
                </div>

                <ul className="mt-6 space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-xm text-slate-600"
                    >
                      <CheckCircle2 size={18} className="text-blue-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-9 w-full rounded-xl px-6 py-3 text-xm font-semibold transition ${
                    plan.ctaStyle === "solid"
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "border-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                  }`}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;
