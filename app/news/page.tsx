import Link from 'next/link'
export default function News() {
    return (
        <>
            <section className="py-15">
                <section className="text-center mb-16">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider text-slate-900">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary "></span>
                        </span>
                        Live System Status Reports
                    </div>
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
                    System News & Updates
                </h1>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            Greetings 1RWN Customers! We have made a major commitment to regularly update you on system changes done to the 1rwn.com home page. We want to keep all of you advised of company changes and overall additions to General System operations.
          </p>
         
        </div>
        </section>
             
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                        <div className="lg:col-span-8 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3 p-4 bg-blue-50 rounded-xl border border-blue-100 dark:border-blue-800">
                                    <span className="material-icons-outlined custom-text-primary">notifications_active</span>
                                    <div>
                                        <h3 className="font-semibold custom-text-primary dark:text-blue-300">Enhanced Alerts</h3>
                                        <p className="text-sm text-slate-600 ">Our criteria for sending alerts to
                                            customers has been modified for better merit.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-green-50 rounded-xl border border-green-300 ">
                                    <span className="material-icons-outlined text-green-700">contact_support</span>
                                    <div>
                                        <h3 className="font-semibold text-green-700 ">New Support</h3>
                                        <p className="text-sm text-slate-600 ">Reach out to us at
                                            Feedback@1rwn.net with your ideas for improvement.</p>
                                    </div>
                                </div>
                            </div>
                            <section>
                                <div className="flex items-center gap-2 mb-6">
                                    <span className="material-icons-outlined text-secondary-red">label_important</span>
                                    <h2 className="text-xl font-bold uppercase tracking-wider text-slate-700 ">New
                                        Alert "Sub-Types"</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div
                                        className="p-4 bg-gray-50  rounded-xl border border-slate-200  flex gap-4">
                                        <div className="mt-1 h-2 w-2 rounded-full bg-secondary-red shrink-0"></div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Suspicious Fire</h4>
                                            <p className="text-sm text-slate-500  mt-1">Sent when Fire Dept on-scene
                                                determines circumstances are suspicious and request investigation.</p>
                                        </div>
                                    </div>
                                    <div
                                        className="p-4 bg-gray-50  rounded-xl border border-slate-200  flex gap-4">
                                        <div className="mt-1 h-2 w-2 rounded-full bg-secondary-red shrink-0"></div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Sledding Acc</h4>
                                            <p className="text-sm text-slate-500  mt-1">Sent when people are
                                                seriously injured using non-motorized sledding equipment.</p>
                                        </div>
                                    </div>
                                    <div
                                        className="p-4 bg-gray-50  rounded-xl border border-slate-200  flex gap-4">
                                        <div className="mt-1 h-2 w-2 rounded-full bg-secondary-red shrink-0"></div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Tubing Acc</h4>
                                            <p className="text-sm text-slate-500  mt-1">Sent when people are
                                                seriously injured when using an inner tube on snow or water.</p>
                                        </div>
                                    </div>
                                    <div
                                        className="p-4 bg-gray-50  rounded-xl border border-slate-200  flex gap-4">
                                        <div className="mt-1 h-2 w-2 rounded-full bg-secondary-red shrink-0"></div>
                                        <div>
                                            <h4 className="font-bold text-slate-900">Wilderness Rescue</h4>
                                            <p className="text-sm text-slate-500  mt-1">Sent when people are injured
                                                deep in the woods and require specialized equipment.</p>
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section className="bg-slate-100  p-6 rounded-2xl border border-dashed border-slate-300 ">
                                <h2 className="text-sm font-bold custom-text-primary dark:text-blue-400 uppercase tracking-widest mb-4">
                                    Services for Corporate Accounts</h2>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <span className="material-icons-outlined custom-text-primary text-sm mt-1">check_circle</span>
                                        <p className="text-sm leading-relaxed text-slate-600 "><strong
                                            className="text-slate-900 ">Bio Hazard:</strong> Sent whenever a
                                            bio-hazardous (Blood or bodily fluids) situation exists.</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="material-icons-outlined custom-text-primary text-sm mt-1">check_circle</span>
                                        <p className="text-sm leading-relaxed text-slate-600 "><strong
                                            className="text-slate-900 ">Disabled Vessel:</strong> For use when a
                                            Marine Vessel of any size is under-weigh and in need of towing.</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <span className="material-icons-outlined custom-text-primary text-sm mt-1">check_circle</span>
                                        <p className="text-sm leading-relaxed text-slate-600 "><strong
                                            className="text-slate-900 ">Minor Fire:</strong> For small fires that
                                            have damaged the inside of an occupied building.</p>
                                    </div>
                                </div>
                            </section>
                            <section className="space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-200  pb-2">
                                    <h2 className="text-xl font-bold text-slate-800 ">News Archive</h2>
                                    <span className="text-xs font-medium text-slate-400">Total Entries: 24</span>
                                </div>
                                <article className="relative pl-8 border-l-2 border-slate-200  pb-8 last:pb-0">
                                    <div
                                        className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-primary border-4 border-background-light dark:border-background-dark">
                                    </div>
                                    <div
                                        className="bg-gray-50  p-6 rounded-xl border border-slate-200  shadow-sm hover:shadow-md transition-shadow">
                                        <time
                                            className="inline-block px-3 py-1 rounded bg-slate-100  text-xs font-bold text-slate-500  mb-4">AUGUST
                                            2010</time>
                                        <h3 className="text-lg font-bold text-slate-900 mb-3">New Web Presence goes
                                            Online</h3>
                                        <p className="text-slate-600  text-sm leading-relaxed">
                                            Our major redesign and transition to a modern CMS has been successfully completed. This
                                            ensures faster updates and a more responsive interface for all our mobile users.
                                        </p>
                                    </div>
                                </article>
                                <article className="relative pl-8 border-l-2 border-slate-200  pb-8">
                                    <div
                                        className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-slate-400 dark:bg-slate-600 border-4 border-background-light dark:border-background-dark">
                                    </div>
                                    <div
                                        className="bg-gray-50  p-6 rounded-xl border border-slate-200  shadow-sm">
                                        <time
                                            className="inline-block px-3 py-1 rounded bg-slate-100  text-xs font-bold text-slate-500  mb-4">MARCH
                                            2006</time>
                                        <h3 className="text-lg font-bold text-slate-900 mb-3">1st Responder Wireless
                                            Expands</h3>
                                        <p className="text-slate-600  text-sm leading-relaxed">
                                            1st Responder Wireless News has completed the acquisition of four companies to add to
                                            its growing emergency alert notification system: TAC-9 Paging, East Coast Paging,
                                            Wireless Systems, and Toronto Fire Net. This acquisition strengthens our network of
                                            dispatchers across the country.
                                        </p>
                                        <div
                                            className="mt-4 pt-4 border-t border-slate-100  italic text-sm text-slate-500">
                                            "We are not only looking forward to integrating the tremendous base of dispatchers...
                                            but also expanding our reach." - Joseph Belsito, CEO.
                                        </div>
                                    </div>
                                </article>
                                <article className="relative pl-8 border-l-2 border-slate-200  pb-8">
                                    <div
                                        className="absolute -left-2 top-0 h-4 w-4 rounded-full bg-slate-400 dark:bg-slate-600 border-4 border-background-light dark:border-background-dark">
                                    </div>
                                    <div
                                        className="bg-gray-50  p-6 rounded-xl border border-slate-200  shadow-sm">
                                        <time
                                            className="inline-block px-3 py-1 rounded bg-slate-100  text-xs font-bold text-slate-500  mb-4">SEPTEMBER
                                            2005</time>
                                        <h3 className="text-lg font-bold text-slate-900 mb-3">Website Hits 100,000
                                            Unique Users</h3>
                                        <p className="text-slate-600  text-sm leading-relaxed">
                                            A major milestone reached this month! Our reporter network and alert services have
                                            driven unprecedented traffic to the 1RWN platform, solidified by our WebTrends reporting
                                            system verification.
                                        </p>
                                    </div>
                                </article>
                            </section>
                        </div>
                        <aside className="lg:col-span-4 space-y-6">
                            <div className="bg-gray-50  p-6 rounded-2xl border border-slate-200  shadow-lg sticky top-24">
                                <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                    <span className="material-icons-outlined custom-text-primary">folder</span>
                                    Resources
                                </h2>
                                <div className="space-y-4">
                                    <Link className="group block p-4 rounded-xl bg-white  border border-slate-100  hover:border-primary dark:hover:border-blue-400 transition-all"
                                        href="/covmap">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-gray-50  p-3 rounded-lg shadow-sm">
                                                <span
                                                    className="material-icons-outlined custom-text-primary group-hover:scale-110 transition-transform">map</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 ">Coverage Map</h4>
                                                <p className="text-xs text-slate-500 ">View nationwide paging reach
                                                </p>
                                            </div>
                                        </div>
                                    </Link>
                                    <a className="group block p-4 rounded-xl bg-white  border border-slate-100  hover:border-primary dark:hover:border-blue-400 transition-all"
                                        href="#">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-gray-50  p-3 rounded-lg shadow-sm">
                                                <span
                                                    className="material-icons-outlined custom-text-primary group-hover:scale-110 transition-transform">list_alt</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 ">Abbreviations</h4>
                                                <p className="text-xs text-slate-500 ">Codes and terms used in alerts
                                                </p>
                                            </div>
                                        </div>
                                    </a>
                                    <a className="group block p-4 rounded-xl bg-secondary/5 dark:bg-red-900/10 hover:border-secondary transition-all"
                                        href="#">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-gray-50  p-3 rounded-lg shadow-sm">
                                                <span
                                                    className="material-icons-outlined text-secondary group-hover:scale-110 transition-transform text-secondary-red">support_agent</span>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-slate-800 ">File Trouble Ticket</h4>
                                                <p className="text-xs text-slate-500 ">Report system issues 24/7</p>
                                            </div>
                                        </div>
                                    </a>
                                </div>
                                <div className="mt-8 p-4 bg-primary text-white rounded-xl bg-primary">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-bold uppercase tracking-wider opacity-80">Dispatch Center</span>
                                        <span className="flex h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
                                    </div>
                                    <p className="text-xl font-bold">Online</p>
                                    <p className="text-[10px] mt-2 opacity-70 leading-tight">Our dispatchers are on duty 24 hours a day,
                                        365 days a year to provide comprehensive news &amp; alerts.</p>
                                </div>

                                <div className="bg-white /50 p-6 rounded-2xl border border-slate-200 text-center mt-10">
                                    <span className="material-icons-outlined text-slate-400 text-3xl mb-2">phone_in_talk</span>
                                    <h3 className="font-bold text-slate-800 ">Need Assistance?</h3>
                                    <p className="text-sm text-slate-500  mt-1">Call our support hotline</p>
                                    <p className="text-lg font-mono font-bold custom-text-primary dark:text-blue-400 mt-2">888-235-7486 ext 210</p>
                                </div>
                            </div>

                        </aside>
                    </div>
                </section>
            </section>
        </>
    )
}