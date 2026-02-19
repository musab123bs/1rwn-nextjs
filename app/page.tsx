"use client";

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import Corporateservice from '../components/corporateservice'
import Soloservice from '../components/individualservice'
  

export default function Home() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const openVideoModal = () => setIsVideoModalOpen(true)
  const closeVideoModal = () => setIsVideoModalOpen(false)
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gray-950" style={{ height: "calc(100vh - 100px)" }}>
        <Image 
          src="/banner_img.jpg" 
          alt="Firefighters in action" 
          className="absolute inset-0 h-full w-full object-cover opacity-60" 
          width={1920} 
          height={1080}
          loading="lazy" 
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-950/80 to-transparent"></div>
        <div className="pointer-events-none absolute inset-0"></div>
        <div className="absolute inset-0"></div>
        <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-tr from-amber-500/40 to-red-600/40 blur-3xl"></div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16" style={{ justifyContent: "center", top: "50%", transform: "translateY(-50%)" }}>
          <div className="max-w-3xl">
            <p className="text-amber-400 text-[13px] font-medium mb-3">Breaking News • Alert Information • Notification Services</p>
            <h1 className="text-white tracking-tight text-4xl sm:text-5xl font-semibold leading-tight">
              We Deliver Breaking Incident News Alerts{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-400">24 hours a day</span>{" "}
              365 days a year.
            </h1>
            <p className="mt-5 text-slate-300 text-[15px] leading-relaxed max-w-2xl">
              Instant alerts for fire, water damage, tree through house, police, rescue, traffic/transit, weather, and major incidents as they happen.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <a href="tel:18455345700" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-600 to-amber-500 px-4 py-2.5 text-[14px] font-medium text-white shadow-sm hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 hover:ring-2 hover:ring-white/30 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone w-4 h-4"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
                Call 845-534-5700 ext 210
              </a>
              <a href="#signup" className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/20 hover:bg-white/15 hover:ring-white/30 transition">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-plus w-4 h-4"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>
                Sign Up Today
              </a>
            </div>

            {/* Hero Stats */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-[12px] ring-1 ring-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap w-3.5 h-3.5 text-amber-400"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                <span className="text-slate-200">Avg. alert to device: <span className="font-medium text-white">42s</span></span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-[12px] ring-1 ring-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check w-3.5 h-3.5 text-amber-400"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>
                <span className="text-slate-200">99.95% uptime</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1.5 text-[12px] ring-1 ring-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe w-3.5 h-3.5 text-amber-400"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
                <span className="text-slate-200">Nationwide coverage</span>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div id="categories" className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3" style={{ position: "absolute", bottom: "0", display: "flex", width: "100%" }}>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-amber-500 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-flame w-4 h-4"><path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"></path></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Fire</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-amber-500 to-red-600 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-life-buoy w-4 h-4"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path><circle cx="12" cy="12" r="4"></circle></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Rescue</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-amber-500 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-alert w-4 h-4"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Police</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-amber-500 to-red-600 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings w-4 h-4"><path d="M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"></path><circle cx="12" cy="12" r="3"></circle></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Services</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-amber-500 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-car w-4 h-4"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path><circle cx="7" cy="17" r="2"></circle><path d="M9 17h6"></path><circle cx="17" cy="17" r="2"></circle></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Traffic/Transit</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-amber-500 to-red-600 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-lightning w-4 h-4"><path d="M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973"></path><path d="m13 12-3 5h4l-3 5"></path></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Weather</span>
            </div>
          </div>
          <div className="group rounded-lg bg-white/5 ring-1 ring-white/10 p-4 hover:bg-white/10 transition transform hover:-translate-y-0.5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-red-600 to-amber-500 text-white ring-1 ring-white/20 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-newspaper w-4 h-4"><path d="M15 18h-5"></path><path d="M18 14h-8"></path><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"></path><rect width="8" height="4" x="10" y="6" rx="1"></rect></svg>
              </span>
              <span className="font-medium text-[14px] text-white">Major News</span>
            </div>
          </div>
        </div>

        {/* Floating Live Card */}
        <div className="pointer-events-none absolute right-0 top-0" style={{ zIndex: "10", width: "400px" }}>
          {/* Alert 1: Working Fire */}
          <div className="live-alert pointer-events-auto rounded-xl bg-white/10 backdrop-blur ring-1 ring-white/15 shadow-2xl p-4 w-full hover:bg-white/15 transition" style={{ display: "block" }}>
            <div className="flex items-center gap-2 text-[16px] text-amber-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              Live incident
            </div>
            <p className="mt-2 text-[18px] text-slate-100 leading-relaxed">
              UPPER MARLBORO, MD • <span className="text-amber-400">Working Fire </span>— Crews operating on scene. Use caution in the area.
            </p>
            <div className="mt-3 flex items-center justify-between text-[12px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5">
                  <path d="M12 6v6l4 2"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>2m ago
              </span>
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-3.5 h-3.5">
                  <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                </svg>Pushed
              </span>
            </div>
          </div>

          {/* Alert 2: Water Damage */}
          <div className="live-alert pointer-events-auto rounded-xl bg-white/10 backdrop-blur ring-1 ring-white/15 shadow-2xl p-4 w-full hover:bg-white/15 transition" style={{ display: "none" }}>
            <div className="flex items-center gap-2 text-[16px] text-amber-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              Live incident
            </div>
            <p className="mt-2 text-[18px] text-slate-100 leading-relaxed">
              PHILADELPHIA, PA • <span className="text-amber-400">Water Damage </span> — Major water main break at 2300 Market Street. Flooding multiple lanes.
            </p>
            <div className="mt-3 flex items-center justify-between text-[12px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5">
                  <path d="M12 6v6l4 2"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>23m ago
              </span>
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-3.5 h-3.5">
                  <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                </svg>Pushed
              </span>
            </div>
          </div>

          {/* Alert 3: Tree Through House */}
          <div className="live-alert pointer-events-auto rounded-xl bg-white/10 backdrop-blur ring-1 ring-white/15 shadow-2xl p-4 w-full hover:bg-white/15 transition" style={{ display: "none" }}>
            <div className="flex items-center gap-2 text-[16px] text-amber-400">
              <span className="inline-flex h-1.5 w-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              Live incident
            </div>
            <p className="mt-2 text-[18px] text-slate-100 leading-relaxed">
              FAIRFAX, VA • <span className="text-amber-400">Tree Through House</span> — Large oak tree down through residential structure. Two occupants trapped.
            </p>
            <div className="mt-3 flex items-center justify-between text-[12px] text-slate-300">
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-3.5 h-3.5">
                  <path d="M12 6v6l4 2"></path>
                  <circle cx="12" cy="12" r="10"></circle>
                </svg>1h ago
              </span>
              <span className="inline-flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-3.5 h-3.5">
                  <path d="M10.268 21a2 2 0 0 0 3.464 0"></path>
                  <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path>
                </svg>Pushed
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* We Offer */}
      <section id="offer" className="relative py-16 sm:py-20 bg-white">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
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

      {/* Daily Digest & Pitch */}
      <section id="deliver" className="relative py-16 sm:py-20" style={{backgroundColor: "#020618"}}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-700/20 via-slate-950 to-slate-950"></div>
        <div className="absolute inset-0 [background-image:linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"></div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Pitch */}
            <div>
              <h3 className="text-white tracking-tight text-2xl font-semibold">1st Responder Wireless News</h3>
              <p className="mt-3 text-slate-300 text-[15px]">
                delivers instant alerts for fire, police, rescue, traffic, and weather incidents as they happen.
              </p>

              <div id="signup" className="mt-6 rounded-xl bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/10 transition sticky top-24">
                <div className="flex items-center gap-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell w-5 h-5 text-amber-400"><path d="M10.268 21a2 2 0 0 0 3.464 0"></path><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"></path></svg>
                  <h4 className="text-white tracking-tight text-xl font-semibold">Sign up today</h4>
                </div>
                <p className="mt-2 text-slate-300 text-[14px]">
                  Receive notifications on your pager, phone, desktop, or email.
                </p>
                <ul className="mt-4 space-y-2 text-[14px]">
                  <li className="flex items-center gap-2 text-slate-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-4 h-4 text-amber-400"><path d="M20 6 9 17l-5-5"></path></svg>24/7 coverage with timely, reliable updates</li>
                  <li className="flex items-center gap-2 text-slate-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-4 h-4 text-amber-400"><path d="M20 6 9 17l-5-5"></path></svg>Customize the alerts you want</li>
                  <li className="flex items-center gap-2 text-slate-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check w-4 h-4 text-amber-400"><path d="M20 6 9 17l-5-5"></path></svg>Truly Where the News gets its News</li>
                </ul>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/signup" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-600 to-amber-500 px-4 py-2.5 text-[14px] font-medium text-white shadow-sm hover:brightness-95">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-plus w-4 h-4"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>
                    Create Account
                  </Link>
                  <Link href="/signup" className="inline-flex items-center gap-2 rounded-md bg-white/10 px-4 py-2.5 text-[14px] font-medium text-white ring-1 ring-white/15 hover:bg-white/15">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-info w-4 h-4"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
            {/* Digest */}
            <div className="lg:pl-8">
              <h2 className="text-white tracking-tight text-2xl font-semibold">Daily Digest of News We Delivered…</h2>
              <p className="text-slate-300 text-[13px] mt-1">(previous 24 hours of pages sent)</p>

              <div className="mt-6 space-y-4">
                {/* Working Fire Alert */}
                <div className="rounded-lg bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl hover:shadow-red-500/20" style={{ animation: "fadeInUp 0.5s ease-out" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-red-500 motion-safe:animate-pulse"></span>
                    <span className="text-red-400 text-[14px] font-semibold uppercase tracking-wider">Working Fire • Priority 1</span>
                  </div>
                  <p className="text-[18px] font-medium text-slate-100 leading-relaxed" style={{ animation: "slideInRight 0.6s ease-out" }}>
                    <span className="text-amber-400 font-bold">BALTIMORE, MD</span> — Working Fire at 124 Swiss Gap Rd. 2-story residential structure with heavy smoke showing. Crews operating on scene with interior attack. Use caution in the area. Multiple units responding including Engine 8, Truck 12, and Battalion 3.
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[13px] text-slate-400" style={{ animation: "fadeIn 0.8s ease-out" }}>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 5 min ago</span>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-4 h-4"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> 21201</span>
                  </div>
                </div>

                {/* Water Damage Alert */}
                <div className="rounded-lg bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/20" style={{ animation: "fadeInUp 0.6s ease-out 0.1s both" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-blue-500 motion-safe:animate-pulse"></span>
                    <span className="text-blue-400 text-[14px] font-semibold uppercase tracking-wider">Water Damage • Priority 2</span>
                  </div>
                  <p className="text-[18px] font-medium text-slate-100 leading-relaxed" style={{ animation: "slideInRight 0.6s ease-out 0.1s both" }}>
                    <span className="text-amber-400 font-bold">PHILADELPHIA, PA</span> — Major water main break at 2300 Market Street. 24-inch water main ruptured, flooding multiple lanes and adjacent properties. Water pouring into basement levels of three commercial buildings. Public works and utility crews responding for emergency shutoff.
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[13px] text-slate-400" style={{ animation: "fadeIn 0.8s ease-out 0.2s both" }}>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 23 min ago</span>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-4 h-4"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> 19103</span>
                  </div>
                </div>

                {/* Tree Through House Alert */}
                <div className="rounded-lg bg-white/5 ring-1 ring-white/10 p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl hover:shadow-orange-500/20" style={{ animation: "fadeInUp 0.6s ease-out 0.2s both" }}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="inline-flex h-2.5 w-2.5 rounded-full bg-orange-500 motion-safe:animate-pulse"></span>
                    <span className="text-orange-400 text-[14px] font-semibold uppercase tracking-wider">Tree Through House • Rescue</span>
                  </div>
                  <p className="text-[18px] font-medium text-slate-100 leading-relaxed" style={{ animation: "slideInRight 0.6s ease-out 0.2s both" }}>
                    <span className="text-amber-400 font-bold">FAIRFAX, VA</span> — Large oak tree down through residential structure at 7428 Maple Avenue. Tree penetrated roof and second floor. Two occupants trapped in upstairs bedroom. Rescue crews performing vertical ventilation for extraction. Heavy damage to structure.
                  </p>
                  <div className="mt-3 flex items-center gap-4 text-[13px] text-slate-400" style={{ animation: "fadeIn 0.8s ease-out 0.3s both" }}>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock w-4 h-4"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 1 hour ago</span>
                    <span className="inline-flex items-center gap-1 hover:text-amber-400 transition-colors duration-200"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin w-4 h-4"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> 22031</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Testimonials */}
      <section className="py-16 sm:py-20 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-amber-400 text-[12px] font-medium">Testimonials</p>
            <h3 className="mt-2 text-white tracking-tight text-3xl font-semibold">
              See what first responders and organizations are saying
            </h3>
          </div>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user w-5 h-5 text-amber-400"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                <div>
                  <p className="text-white text-[14px] font-medium">Sarah M.</p>
                  <p className="text-slate-400 text-[12px]">Parent</p>
                </div>
              </div>
              <p className="text-slate-300 text-[14px]">The alerts make safety top-of-mind for our family — we appreciate the timely updates.</p>
            </div>
            <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap w-5 h-5 text-amber-400"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>
                <div>
                  <p className="text-white text-[14px] font-medium">Ms. Lopez</p>
                  <p className="text-slate-400 text-[12px]">Middle School Teacher</p>
                </div>
              </div>
              <p className="text-slate-300 text-[14px]">Students follow local incidents responsibly and learn how responders work in real time.</p>
            </div>
            <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check w-5 h-5 text-amber-400"><path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path><path d="m9 12 2 2 4-4"></path></svg>
                <div>
                  <p className="text-white text-[14px] font-medium">Chief A.</p>
                  <p className="text-slate-400 text-[12px]">Fire Department</p>
                </div>
              </div>
              <p className="text-slate-300 text-[14px]">Reliable and fast. Our crews count on these notifications around the clock.</p>
            </div>
            <div className="rounded-xl bg-white/5 ring-1 ring-white/10 p-5 hover:bg-white/10 transition">
              <div className="flex items-center gap-3 mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users w-5 h-5 text-amber-400"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
                <div>
                  <p className="text-white text-[14px] font-medium">James R.</p>
                  <p className="text-slate-400 text-[12px]">Community Member</p>
                </div>
              </div>
              <p className="text-slate-300 text-[14px]">Informative, timely, and trustworthy — a valuable service for our community.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}