"use client";

import Image from "next/image";
import { useState } from "react";

export default function CorporateTrial() {
  const [formData, setFormData] = useState({
    companyName: "",
    companyAddress: "",
    city: "",
    state: "",
    zip: "",
    fullName: "",
    phone1: "",
    phone2: "",
    phone3: "",
    email: "",
    deliveryMethod: "",
    areasOfInterest: "",
    notRobot: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  return (
    <>
      
      <section className="pt-16 pb-10 px-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-gray-900">
            Instant Breaking Alert Services
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Stay ahead with real-time incident notifications. Empower your business with critical information when
            it matters most.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Left Column - Trial Info */}
          <div className="lg:col-span-5 space-y-8">
            {/* Trial Card */}
            <div className="bg-amber-50 border border-amber-200 p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="material-icons-outlined text-amber-600 text-3xl">workspace_premium</span>
                <h2 className="text-2xl font-bold text-amber-800">30-Day Free Trial</h2>
              </div>
              <p className="text-amber-700 mb-6">
                Experience the full power of our corporate alert network with no commitment. Start your trial
                today, no payment needed.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <span className="material-icons-outlined text-amber-600">check_circle</span>
                  <span className="text-amber-800 font-medium">Real-time incident updates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-icons-outlined text-amber-600">check_circle</span>
                  <span className="text-amber-800 font-medium">Full historical data access</span>
                </li>
              </ul>
            </div>

            {/* Coverage Areas */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold px-2 text-gray-900">Key Coverage Areas</h3>
              <div className="grid gap-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-200">
                  <div className="p-2 bg-red-100 rounded-lg">
                    <span className="material-icons-outlined text-red-600">local_fire_department</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Fire & Smoke Damage</h4>
                    <p className="text-sm text-gray-500">Immediate structure fire alerts</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-200">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <span className="material-icons-outlined text-blue-600">water_drop</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Water & Wind Damage</h4>
                    <p className="text-sm text-gray-500">Severe weather and flooding incidents</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-gray-200">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <span className="material-icons-outlined text-orange-600">directions_car</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Property Impacts</h4>
                    <p className="text-sm text-gray-500">Vehicle vs. building/house collisions</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 py-6 border-y border-gray-200">
              <div className="text-center flex-1">
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">Coverage</p>
                <p className="font-bold text-lg text-green-900">24/7/365</p>
              </div>
              <div className="w-px h-10 bg-gray-200"></div>
              <div className="text-center flex-1">
                <p className="text-sm uppercase tracking-widest text-gray-500 mb-1">Customizable</p>
                <p className="font-bold text-lg text-red-500">Instant Alerts</p>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="bg-white shadow-xl border border-gray-200 rounded-3xl overflow-hidden">
              {/* Form Header */}
              <div className="p-8 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-900">Register Your Business</h2>
                <p className="text-gray-500 text-sm mt-1">Fields marked with an asterisk (*) are required</p>
              </div>

              {/* Form Body */}
              <div className="p-8 space-y-8">
                {/* Company Information */}
                <section>
                  <h3 className="text-sm font-semibold custom-text-primary uppercase tracking-wider mb-4">Company Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Company Name *</label>
                      <input
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        placeholder="e.g. Acme Corp"
                        required
                        type="text"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Company Address *</label>
                      <textarea
                        name="companyAddress"
                        value={formData.companyAddress}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        placeholder="Street address, suite, etc."
                        required
                        rows="2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">City *</label>
                      <input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        required
                        type="text"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5 text-gray-700">State *</label>
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                          required
                        >
                          <option value="">Select</option>
                          <option value="NY">NY</option>
                          <option value="CA">CA</option>
                          <option value="TX">TX</option>
                          <option value="FL">FL</option>
                          <option value="IL">IL</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5 text-gray-700">Zip *</label>
                        <input
                          name="zip"
                          value={formData.zip}
                          onChange={handleChange}
                          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                          required
                          type="text"
                          pattern="[0-9]{5}"
                          maxLength="5"
                        />
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Details */}
                <section>
                  <h3 className="text-sm font-semibold custom-text-primary uppercase tracking-wider mb-4">Contact Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Full Name *</label>
                      <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        required
                        type="text"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Phone Number *</label>
                      <div className="flex gap-2">
                        <input
                          name="phone1"
                          value={formData.phone1}
                          onChange={handleChange}
                          className="w-20 rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                          placeholder="555"
                          required
                          type="tel"
                          maxLength="3"
                        />
                        <input
                          name="phone2"
                          value={formData.phone2}
                          onChange={handleChange}
                          className="w-20 rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                          placeholder="555"
                          required
                          type="tel"
                          maxLength="3"
                        />
                        <input
                          name="phone3"
                          value={formData.phone3}
                          onChange={handleChange}
                          className="flex-1 w-36 rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                          placeholder="5555"
                          required
                          type="tel"
                          maxLength="4"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Email Address *</label>
                      <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        placeholder="you@company.com"
                        required
                        type="email"
                      />
                    </div>
                  </div>
                </section>

                {/* Alert Preferences */}
                <section>
                  <h3 className="text-sm font-semibold text-red-600 uppercase tracking-wider mb-4">Alert Preferences</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Delivery Method *</label>
                      <input
                        name="deliveryMethod"
                        value={formData.deliveryMethod}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        placeholder="Enter cell phone number or email address"
                        required
                        type="text"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5 text-gray-700">Area(s) of interest *</label>
                      <textarea
                        name="areasOfInterest"
                        value={formData.areasOfInterest}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:custom-text-primary focus:custom-text-primary transition-colors outline-none"
                        placeholder="Which geographic areas should we monitor?"
                        required
                        rows="3"
                      />
                    </div>
                  </div>
                </section>
                {/* Captcha */}
              </div>

              {/* Form Footer */}
              <div className="p-8 bg-gray-50">
                <button
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-red-600 to-amber-500 hover:from-red-700 hover:to-amber-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-red-500/30 transition-all active:scale-[0.98]"
                >
                  Request 30-Day Free Trial
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">
                  By clicking, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}