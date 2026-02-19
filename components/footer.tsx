import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
    return (
        <>
            <footer id="contact" className="bg-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* <!-- Brand & Contact --> */}
                        <div>
                            <div className="flex items-center gap-3 group">
                                <Link href="/"><Image src="/logo.jpg" alt="company logo footer" width={300} height={100} /></Link>
                            </div>

                            <div className="mt-5 space-y-2 text-[14px] text-slate-700">
                                <p className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="phone" className="lucide lucide-phone w-4 h-4 text-red-600"><path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"></path></svg>
                                    <a href="tel:18882357486">888-235-7486 ext 210</a></p>
                                <p className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="mail" className="lucide lucide-mail w-4 h-4 text-red-600"><path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"></path><rect x="2" y="4" width="20" height="16" rx="2"></rect></svg> <a href="mailto:Nicholas@Belsito.com" className="hover:underline">Nicholas@Belsito.com</a></p>
                                <p className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" data-lucide="map-pin" className="lucide lucide-map-pin w-4 h-4 text-red-600"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"></path><circle cx="12" cy="10" r="3"></circle></svg> 1
                                    Ardmore St.,New Windsor, NY 12553</p>
                            </div>
                        </div>

                        {/* <!-- Links --> */}
                        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
                            <div>
                                <h5 className="text-slate-900 text-[14px] font-semibold tracking-tight">Explore</h5>
                                <ul className="mt-3 space-y-2 text-[14px]">
                                    <li><Link href="/news" className="text-slate-700 hover:text-slate-900">System News</Link></li>
                                    <li><Link href="/whatwedeliver" className="text-slate-700 hover:text-slate-900">What We Deliver</Link></li>
                                    <li><Link href="/signup" className="text-slate-700 hover:text-slate-900">Sign Up for Service</Link>
                                    </li>
                                    <li><Link href="/contactus" className="text-slate-700 hover:text-slate-900">Contact us</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="text-slate-900 text-[14px] font-semibold tracking-tight">Accounts</h5>
                                <ul className="mt-3 space-y-2 text-[14px]">
                                    <li><Link href="/login" className="text-slate-700 hover:text-slate-900">Account Login</Link></li>
                                    <li><Link href="/reporterinfo" className="text-slate-700 hover:text-slate-900">Become a Dispatcher</Link></li>
                                </ul>
                            </div>
                            <div>
                                <h5 className="text-slate-900 text-[14px] font-semibold tracking-tight">Legal</h5>
                                <ul className="mt-3 space-y-2 text-[14px]">
                                    <li><a href="#" className="text-slate-700 hover:text-slate-900">Terms of Service</a></li>
                                    <li><a href="#" className="text-slate-700 hover:text-slate-900">Privacy Policy</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 flex items-center justify-between gap-4 border-t border-slate-200 pt-6">
                        <p className="text-slate-500 text-[13px]">© 2026 Belsito Communications, Inc. All rights reserved</p>
                        <p className="text-slate-500 text-[13px]">Powered by 1st Responder Wireless News</p>
                    </div>
                </div>
            </footer>
        </>

        
    )
}