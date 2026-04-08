import { Calculator, Menu, X } from "lucide-react";
import React, { useEffect, useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [useLightNav, setUseLightNav] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const servicesSection = document.getElementById("services");

      if (!servicesSection) return;

      const navTriggerY = 88;
      const sectionTop = servicesSection.getBoundingClientRect().top;
      setUseLightNav(sectionTop <= navTriggerY);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navBase = "fixed top-0 left-0 right-0 z-50 transition-all duration-300";
  const navTheme = useLightNav
    ? "bg-slate-100/95 text-slate-900 shadow-sm"
    : "bg-transparent text-white";
  const linkTheme = useLightNav ? "text-slate-700" : "text-white/95";
  const mobilePanelTheme = useLightNav
    ? "bg-slate-100 text-slate-900"
    : "bg-blue-900/95 text-white";

  return (
    <>
      <nav className={`${navBase} ${navTheme}`}>
        <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
          <div className="flex items-center gap-2">
            <Calculator
              size={45}
              className="bg-blue-500 px-2 py-2 rounded-2xl"
            />
            <h1 className="text-2xl font-bold">
              <a href="#home">Finexpert</a>
            </h1>
          </div>
          <ul className="hidden md:flex items-center gap-6">
            <li className="flex items-center">
              <a href="#services" className={linkTheme}>
                Services
              </a>
            </li>
            <li className="flex items-center">
              <a href="#about" className={linkTheme}>
                About
              </a>
            </li>
            <li className="flex items-center">
              <a href="#pricing" className={linkTheme}>
                Pricing
              </a>
            </li>
            <li className="flex items-center">
              <a href="#contact" className={linkTheme}>
                Contact
              </a>
            </li>
            <li className="flex items-center">
              <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition">
                Get Started
              </button>
            </li>
          </ul>
          <button
            onClick={() => setOpen(!open)}
            className="cursor-pointer md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <>
            <div className={`md:hidden px-4 pb-4 ${mobilePanelTheme}`}>
              <ul className="flex flex-col gap-4">
                <li>
                  <a href="#services">Services</a>
                </li>
                <li>
                  <a href="#about">About</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
                </li>
                <li>
                  <button className="rounded bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 transition">
                    Get Started
                  </button>
                </li>
              </ul>
            </div>
          </>
        )}
      </nav>
    </>
  );
};

export default Navbar;
