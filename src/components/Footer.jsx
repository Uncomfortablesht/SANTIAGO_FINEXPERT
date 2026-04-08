import React from "react";
import { Calculator } from "lucide-react";

const Footer = () => {
  const services = ["Tax Planning", "Bookkeeping", "Audit Support", "Payroll"];
  const company = ["About Us", "Careers", "Blog", "Contact"];
  const legal = ["Privacy Policy", "Terms of Service", "Cookie Policy"];

  return (
    <footer className="bg-slate-950 py-14 md:py-16">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-white">
              <Calculator size={18} />
              <h3 className="text-xl font-bold">FinExpert</h3>
            </div>
            <p className="mt-5 max-w-xs text-base leading-relaxed text-slate-400">
              Professional accounting services you can trust. Helping businesses
              grow since 2008.
            </p>
          </div>

          <div>
            <h4 className="text-xm font-semibold text-white">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {services.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-base text-slate-400 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xm font-semibold text-white">Company</h4>
            <ul className="mt-4 space-y-2.5">
              {company.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-base text-slate-400 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xm font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2.5">
              {legal.map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-base text-slate-400 transition hover:text-white"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-500">
            © 2026 FinExpert Accounting. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
