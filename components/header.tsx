import Link from 'next/link';
import Image from 'next/image';

export default function Header() {

    return(
      <>
        <div className="relative w-full bg-gradient-to-r from-red-600 via-amber-500 to-red-600 text-white">
        <div className="absolute inset-x-0 -top-px h-px bg-white/20"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-3 text-[13px]">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="alert-triangle" className="lucide lucide-alert-triangle w-4 h-4 opacity-90 motion-safe:animate-pulse"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>
            <span className="font-medium">Breaking Incident News Alerts • 24/7/365 Coverage</span>
        </div>
        <div className="absolute inset-x-0 -bottom-px h-px bg-white/20"></div>
    </div> 

    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/100 bg-white/100 border-b border-slate-200/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between header_logo">
            {/*Brand*/}
                <Link href="/" className="flex items-center gap-3 group">
                    <div className="relative" style={{width:"auto", height:"auto"}}>
                    <Image
                        src="/logo.jpg"
                        alt="Company Logo"
                        width={240}
                        height={200}
                        priority
                    />
                    </div>
                </Link>

                {/*Desktop Nav*/}
                <nav className="hidden md:flex items-center gap-7">
                    <Link href="/news" className="relative text-gray-900 hover:text-slate-900 text-[14px] font-medium transition-colors">
                        News
                        <span className="absolute left-0 -bottom-1 h-px w-0 bg-slate-900 transition-all group-hover:w-full"></span>
                    </Link>
                    <Link href="/whatwedeliver" className="relative text-gray-900 hover:text-slate-900 text-[14px] font-medium transition-colors">What We Deliver</Link>
                    <Link href="/services" className="relative text-gray-900 hover:text-slate-900 text-[14px] font-medium transition-colors">Services</Link>
                    <Link href="/contactus" className="relative text-gray-900 hover:text-slate-900 text-[14px] font-medium transition-colors">Contact</Link>
                    <div className="h-5 w-px bg-slate-300/70"></div>
                    <Link href="/signup" className="text-gray-900 hover:text-slate-900 text-[14px] font-medium">Sign Up</Link>
                    <Link href="/login" className="text-gray-900 hover:text-slate-900 text-[14px] font-medium">Login</Link>
                </nav>

                {/*Action*/}
                <div className="hidden md:flex items-center gap-3">
                    <Link href="tel:18882357486" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-600 to-amber-500 px-3.5 py-2 text-[13px] font-medium text-white shadow-sm hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 hover:ring-2 hover:ring-white/30 hover:ring-offset-0 transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="phone" className="lucide lucide-phone w-4 h-4"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
                        <span>888-235-7486 ext 210</span>
                    </Link>
                </div>

                {/*Mobile Menu Button*/}
                <button id="menuBtn" className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-200/60 focus:outline-none focus:ring-2 focus:ring-slate-300 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="menu" className="lucide lucide-menu w-6 h-6"><path d="M4 5h16"></path><path d="M4 12h16"></path><path d="M4 19h16"></path></svg>
                </button>
            </div>
        </div>

        {/* Mobile Menu */}
        <div id="mobileMenu" className="md:hidden hidden border-t border-slate-200/60 bg-white/90 backdrop-blur">
            <nav className="px-4 sm:px-6 py-4 space-y-3">
                <Link href="/news" className="block text-slate-800 text-[15px] font-medium">News</Link>
                <Link href="/whatwedeliver" className="block text-slate-800 text-[15px] font-medium">What We Deliver</Link>
                <Link href="/services" className="block text-slate-800 text-[15px] font-medium">Services</Link>
                <Link href="/contactus" className="block text-slate-800 text-[15px] font-medium">Contact</Link>
                <div className="h-px bg-slate-200/70 my-2"></div>
                <Link href="#signup" className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-600 to-amber-500 px-3.5 py-2 text-[13px] font-medium text-white shadow-sm hover:brightness-95">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="zap" className="lucide lucide-zap w-4 h-4"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"></path></svg>
                    <span>Sign Up</span>
                </Link>
                <Link href="/login" className="inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-[13px] font-medium text-slate-800 hover:bg-slate-100/60">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="log-in" className="lucide lucide-log-in w-4 h-4"><path d="m10 17 5-5-5-5"></path><path d="M15 12H3"></path><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path></svg>
                    <span>Login</span>
                </Link>
            </nav>
        </div>
    </header>
      </>  
    
    );

}