"use client";

import { useState } from "react";
import Image from "next/image";
import Link from 'next/link'

import Corporateservice from '../../components/corporateservice'
import Soloservice from '../../components/individualservice'

export default function Signup() {
  const [activeTab, setActiveTab] = useState("individual");

  return (
    <>
      <section className="pt-16 pb-10">
        <section className="px-6 max-w-7xl mx-auto text-center">
          
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
            Stay Ahead of the Emergency
          </h1>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            Real-time breaking news alerts delivered 24 hours a day, 7 days a week, exactly as the incidents happen.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-6 py-6 flex justify-center mb-10">
          <div className="inline-flex p-1 bg-gray-200 rounded-lg shadow-inner">
            <button
              className={`px-8 py-2.5 rounded-md font-semibold text-sm transition-all ${
                activeTab === "individual"
                  ? "text-white shadow-md bg-gradient-to-r from-red-600 via-amber-500 to-red-600"
                  : "text-gray-900 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("individual")}
            >
              Individual View
            </button>
            <button
              className={`px-8 py-2.5 rounded-md font-semibold text-sm transition-all ${
                activeTab === "corporate"
                  ? "text-white shadow-md bg-gradient-to-r from-red-600 via-amber-500 to-red-600"
                  : "text-gray-900 hover:text-gray-700"
              }`}
              onClick={() => setActiveTab("corporate")}>
              Corporate View
            </button>
          </div>
        </section>

        {/* Individual Content */}
        <section 
          className={`max-w-7xl mx-auto px-6 py-6 space-y-12 ${
            activeTab === "individual" ? "block" : "hidden"
          }`}
        >
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-primary transition-all">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Monthly</span>
              <div className="text-3xl font-bold my-2">$10</div>
              <button className="w-full mt-4 bg-gray-50 hover:text-gray-900 py-2 rounded text-sm font-medium transition-colors">
                Select
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-primary transition-all">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Quarterly</span>
              <div className="text-3xl font-bold my-2">$28</div>
              <p className="text-[10px] text-green-600 font-bold">SAVE 7%</p>
              <button className="w-full mt-4 bg-gray-50 py-2 rounded text-sm font-medium transition-colors">
                Select
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-primary-red relative text-center">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider text-white bg-gradient-to-r from-red-600 via-amber-500 to-red-600">
                Most Popular
              </div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Semi-Annual</span>
              <div className="text-3xl font-bold my-2">$55</div>
              <p className="text-[10px] text-green-600 font-bold">SAVE 9%</p>
              <button className="w-full mt-4 py-2 rounded text-sm font-medium hover:bg-red-800 transition-colors text-white bg-gradient-to-r from-red-600 via-amber-500 to-red-600">
                Select
              </button>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center hover:border-primary transition-all">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Annual</span>
              <div className="text-3xl font-bold my-2">$100</div>
              <p className="text-[10px] text-green-600 font-bold">SAVE 17%</p>
              <button className="w-full mt-4 bg-gray-50 hover:text-gray-900 py-2 rounded text-sm font-medium transition-colors">
                Select
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 pt-8">
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="material-icons-outlined mr-2 text-red-600">groups</span>
                Who is this for?
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="material-icons-outlined text-green-500 mr-3 mt-0.5">check_circle</span>
                  <div>
                    <p className="font-semibold text-gray-900">Scanner Enthusiasts &amp; Firefighters</p>
                    <p className="text-sm text-slate-500">Real-time radio monitoring alerts direct to your device.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="material-icons-outlined text-green-500 mr-3 mt-0.5">check_circle</span>
                  <div>
                    <p className="font-semibold text-gray-900">EMTs &amp; Police Officers</p>
                    <p className="text-sm text-slate-500">Critical situational awareness for active duty responders.</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="material-icons-outlined text-green-500 mr-3 mt-0.5">check_circle</span>
                  <div>
                    <p className="font-semibold text-gray-900">Commuters &amp; Travelers</p>
                    <p className="text-sm text-slate-500">Avoid major traffic delays and hazardous incidents on your route.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <span className="material-icons-outlined mr-2 text-red-600">notifications_active</span>
                Included Alerts
              </h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Fire Incidents
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Police Activity
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Rescue Ops
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Traffic &amp; Transit
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Severe Weather
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Major Breaking News
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Daily Digest
                </div>
                <div className="flex items-center text-sm">
                  <span className="material-icons-outlined text-xs mr-2 text-red-600">stars</span> Online Portal
                </div>
              </div>
            </div>
          </div>

          <div className="text-gray-900 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between shadow-lg bg-gradient-to-r from-red-600 via-amber-500 to-red-600">
            <div className="mb-6 md:mb-0">
              <h2 className="text-2xl font-bold text-white">Ready to secure your service?</h2>
              <p className="opacity-90 text-white">Join the thousands who trust us for real-time alerts.</p>
            </div>
            <a
              className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold hover:scale-105 transition-transform"
              href="#"
            >
              Sign Up for Individual Account
            </a>
          </div>
        </section>

        {/* Corporate Content */}
        <section
          className={`max-w-7xl mx-auto px-6 py-6 space-y-12 ${
            activeTab === "corporate" ? "block" : "hidden"
          }`}
        >
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Corporate &amp; Business Licensing</h2>
              <p className="text-slate-600 mb-6">
                We provide tailored multi-user licensing and high-priority data feeds for organizations that need instant news delivery.
              </p>
              <div className="space-y-4">
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="material-icons-outlined text-red-600 mr-3">phone</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-gray-400">Phone Support</p>
                    <p className="font-semibold text-gray-900"><a href="tel:18455349700" rel="noopener noreferrer">845-534-9700 ext 210</a></p>
                  </div>
                </div>
                <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                  <span className="material-icons-outlined text-red-600 mr-3">email</span>
                  <div>
                    <p className="text-xs uppercase font-bold text-gray-400">Sales Inquiries</p>
                    <p className="font-semibold text-gray-900 underline"><a href="mailto:nicholas@belsito.com">nicholas@belsito.com</a></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center">
              <div className="w-full h-64 bg-slate-100 rounded-xl flex items-center justify-center overflow-hidden">
                <Image alt="Professional Business Group"
                  className="object-cover w-full h-full opacity-80 mix-blend-overlay"
                  src="/banner_img.jpg"
                  width={600}
                  height={400}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <span className="material-icons-outlined text-red-600 text-5xl mb-2">business</span>
                    <p className="font-bold text-lg">Custom Pricing Models</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold border-b border-gray-100 pb-3 mb-4 text-red-600">Media &amp; News</h3>
              <ul className="text-sm space-y-2 text-slate-600">
                <li>• Newspapers &amp; Digital Media</li>
                <li>• Television News Stations</li>
                <li>• Cable News Networks</li>
                <li>• Freelance Journalists</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold border-b border-gray-100 pb-3 mb-4 text-red-600">Public Service</h3>
              <ul className="text-sm space-y-2 text-slate-600">
                <li>• Federal Agencies</li>
                <li>• Local Government Units</li>
                <li>• Public Works Depts</li>
                <li>• Transit Authorities</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold border-b border-gray-100 pb-3 mb-4 text-red-600">Emergency Service</h3>
              <ul className="text-sm space-y-2 text-slate-600">
                <li>• Restoration Contractors</li>
                <li>• Disaster Cleanup Crews</li>
                <li>• Haz-Mat Cleanup Co</li>
                <li>• Towing &amp; Salvage</li>
              </ul>
            </div>
          </div>

          <div className="bg-slate-900 p-10 rounded-2xl relative overflow-hidden">
            <div className="relative z-10 grid md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-xl font-bold mb-6 text-white">Service Features</h3>
                <div className="space-y-4">
                  <div className="flex items-center text-white">
                    <span className="material-icons-outlined text-red-500 mr-3">verified</span>
                    <span>Full Corporate Account Control</span>
                  </div>
                  <div className="flex items-center text-white">
                    <span className="material-icons-outlined text-red-500 mr-3">verified</span>
                    <span>Priority Phone &amp; Email Tech Support</span>
                  </div>
                  <div className="flex items-center text-white">
                    <span className="material-icons-outlined text-red-500 mr-3">verified</span>
                    <span>Multi-Region Alert Filtering</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center items-center md:items-end">
                <Link href="/corporate-trial" className="bg-gradient-to-r from-red-600 via-amber-500 to-red-600 hover:opacity-90 text-white px-10 py-4 rounded-xl font-bold shadow-xl transition-all">
                  Request Corporate Account NOW
                </Link>
                <p className="text-xs mt-4 text-white opacity-60">Terms and conditions apply to volume licensing.</p>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-gradient-to-r from-red-600/20 to-amber-500/20 opacity-10 rounded-full"></div>
          </div>
        </section>

         {/* We Offer */}
              <section id="offer" className="relative py-15 sm:py-10 bg-white">
                <div className="absolute inset-x-0 top-0 bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                  <div className="max-w-3xl">
                    <h2 className="text-slate-900 tracking-tight text-3xl font-semibold">We Offer</h2>
                    <p className="mt-2 text-slate-600 text-[15px]">
                      Two levels of service, Corporate & Individual.
                    </p>
                  </div>
        
                  <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Business */}
                    <Corporateservice />
        
                    {/* Individual */}
                    <Soloservice />
                  </div>
                </div>
              </section>
      </section>


    </>
  );
}