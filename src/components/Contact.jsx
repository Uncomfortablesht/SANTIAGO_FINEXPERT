import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <>
      <section id="contact" className="bg-slate-100 py-24 md:py-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
            <div>
              <h2 className="text-4xl md:text-4xl font-bold text-slate-900 leading-tight">
                Let&apos;s Discuss Your Finances
              </h2>
              <p className="mt-5 max-w-xl text-lg text-slate-600 leading-relaxed">
                Ready to take the first step towards financial clarity? Fill out
                the form and our team will reach out within 24 hours.
              </p>

              <div className="mt-9 space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Phone size={18} />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900">
                      Phone
                    </p>
                    <p className="text-lg text-slate-600">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900">
                      Email
                    </p>
                    <p className="text-lg text-slate-600">
                      contact@finexpert.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="mt-1 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-xl font-semibold text-slate-900">
                      Office
                    </p>
                    <p className="text-lg text-slate-600">
                      100 Financial District, Suite 400
                    </p>
                    <p className="text-lg text-slate-600">New York, NY 10005</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-200 p-6 shadow-md md:p-8">
              <form className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      First Name
                    </label>
                    <input
                      id="firstName"
                      type="text"
                      placeholder="John"
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 text-slate-700 outline-none transition focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lastName"
                      className="block text-sm font-semibold text-slate-700"
                    >
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      type="text"
                      placeholder="Doe"
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 text-slate-700 outline-none transition focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 text-slate-700 outline-none transition focus:border-blue-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Service Interest
                  </label>
                  <select
                    id="service"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 text-slate-700 outline-none transition focus:border-blue-500"
                    defaultValue="Tax Preparation"
                  >
                    <option>Tax Preparation</option>
                    <option>Bookkeeping</option>
                    <option>Financial Analysis</option>
                    <option>Audit Defense</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="How can we help you?"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-100 px-3 py-2.5 text-slate-700 outline-none transition focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-blue-600 px-6 py-3 text-lg font-semibold text-white transition hover:bg-blue-700"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
