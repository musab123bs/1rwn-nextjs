import Image from 'next/image'
import Link from 'next/link'
import Businessservice from '../../components/corporateservice'
import Soloservice from '../../components/individualservice'
import Channels from '../../components/channel'

export default function Whatwedeliver() {
    return (
        <>
            <section className="py-16">
                <section className="px-6 max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider text-slate-900">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary "></span>
                        </span>
                        Live Incident Dispatch
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
                        Breaking Incident News <span className="text-primary">24/7/365</span>
                    </h1>
                    <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                        Delivering critical intelligence takes dedication and elite infrastructure. Our Wireless News Dispatch
                        team—comprised of public safety personnel and communications experts—is the core of our service.
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <span className="material-icons-outlined text-secondary-red">verified</span>
                            Expert Verified
                        </div>
                        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                            <span className="material-icons-outlined text-secondary-red">speed</span>
                            Zero Latency
                        </div>
                    </div>
                </section>
                <section className="max-w-7xl mx-auto px-6 py-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Fire dispatch scene"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/fire_thumbnail-new.png" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Fire Alerts</h3>
                                        <span className="material-icons-outlined text-secondary-red">local_fire_department</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Structural, brush, and chemical incident
                                        reports.</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Emergency rescue"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/rescue.jpg" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Rescue</h3>
                                        <span className="material-icons-outlined text-secondary-red">medical_services</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">EMS, search and rescue, and major medical
                                        emergencies.</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Police operations"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/police.png" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Police</h3>
                                        <span className="material-icons-outlined text-secondary-red">local_police</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Tactical updates, perimeter logs, and major
                                        crime alerts.</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Police operations"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/svcs.jpg" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Service</h3>
                                        <span className="material-icons-outlined text-secondary-red">medical_services</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Our Professional Staff of experienced Dispatchers</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Traffic flow"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/traffic.jpg" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Traffic</h3>
                                        <span className="material-icons-outlined text-secondary-red">traffic</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Major highway closures, accidents, and route
                                        warnings.</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Police operations"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/wx.jpg" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Weather</h3>
                                        <span className="material-icons-outlined text-secondary-red">cloud</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Real-time weather alerts and critical forecasts.</p>
                                </div>
                            </div>
                        </Link>
                        <Link href="/">
                            <div className="group relative overflow-hidden rounded-2xl bg-white  shadow-sm hover:shadow-xl transition-all border border-slate-200 ">
                                <div className="aspect-video overflow-hidden">
                                    <Image alt="Police operations"
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        src="/police.png" width={300} height={300} />
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-2">
                                        <h3 className="text-xl font-bold text-slate-900">Police</h3>
                                        <span className="material-icons-outlined text-secondary-red">local_police</span>
                                    </div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Tactical updates, perimeter logs, and major
                                        crime alerts.</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                </section>

                {/* Our Channels */}
                <Channels />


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
                            <Businessservice />

                            {/* Individual */}
                            <Soloservice />
                        </div>
                    </div>
                </section>
            </section>
        </>
    )
}