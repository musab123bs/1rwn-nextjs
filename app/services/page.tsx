import Image from 'next/image'

export default function Services() {
    return(
        <section className="pt-16 pb-10 px-6 max-w-7xl mx-auto">
        <section className="text-center mb-16">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider text-slate-900">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary "></span>
                        </span>
                        Live Service Updates
                    </div>
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
                    Services Category News
                </h1>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            This category was strictly designed with Services Companies (Restoration, Chimney sweeps, Bio-Hazard companies etc) like yours in mind. We want YOU to be the first to be notified by our Professional Staff of experienced Dispatchers, anytime and anywhere there is an incident is ongoing where your Services may be needed.
          </p>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            1RWN is the first company to design these type of  Categories to expand our Customer base from just the Photographer that wants the “cover shot” and fire, police enthusiasts to help you, our Services Clients, get the job done and know right where to go!! Right when it happens!!! We pride ourselves on sending ONLY confirmed incidents and 100% accurate information which meet our guidelines.
          </p>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            To While our offices are located in New Windsor NY, we have Dispatchers strategically located in many of our 51 States and/or Territories in the US, and also provide coverage in the Province of Ontario, Canada.
          </p>
          <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
            Here is a rundown of our Current Services Categories. Please note that if you have interest in a Services category that we currently don’t cover,  please don’t hesitate to let us know and we can possibly tailor our Alerts to assist you!!
          </p>
        </div>
        </section>
        <section className="space-y-12 mb-20 max-w-4xl mx-auto">
            <h2
                className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 dark:text-slate-500 border-b border-slate-200  pb-2 mb-8">
                Service Sub-Categories</h2>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Minor kitchen fire damage" className="w-full h-full object-cover"
                        src="/1rwnminor.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Minor Fire</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Covers any fire inside a structure causing level damage to the building and contents. Includes
                        appliance or machine fires requiring suppression and post-incident clean-up for soot and smoke
                        damage.
                    </p>
                    <a className="inline-block mt-3 text-xs font-semibold text-primary uppercase hover:underline"
                        href="#">View recent fire alerts</a>
                </div>
            </div>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Water damage from sprinkler" className="w-full h-full object-cover"
                        src="/1sprink.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Sprinkler Activation</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Used for any sprinkler activation whether good intent or not. This includes water discharge from
                        standpipe systems causing immediate need for professional clean-up and restoration.
                    </p>
                </div>
            </div>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Biohazard cleanup professionals" className="w-full h-full object-cover"
                        src="/biohz.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Bio-Haz</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Alerts for serious trauma, injury, or bodily fluid situations within habitable structures. These
                        incidents require significant clean-up, decontamination, and specialized disposal services.
                    </p>
                </div>
            </div>
            
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="A disabled boat on the water" className="w-full h-full object-cover"
                        src="/towboat.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Disabled Vessel</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Used for marine vessels of any size that have lost propulsion due to mechanical or structural
                        failure. These alerts are specifically tailored for marine towing and salvage companies.
                    </p>
                </div>
            </div>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Basement flooding damage" className="w-full h-full object-cover"
                        src="/1water.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Water Damage</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        High-demand alerts triggered by pooling water or significant flooding resulting from broken
                        water pipes or weather-related acts of nature. Ideal for restoration and clean-up crews.
                    </p>
                </div>
            </div>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Tree fallen onto a house" className="w-full h-full object-cover"
                        src="/treeblg.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Tree vs Building</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Substantial damage to occupied houses, garages, or commercial structures caused by fallen trees
                        or large limbs. alerts tree removal and restoration services of the immediate need for service.
                    </p>
                </div>
            </div>
            <div className="flex gap-8 group">
                <div
                    className="thumbnail-container bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden">
                    <Image alt="Flames coming from a chimney" className="w-full h-full object-cover"
                        src="/1sf.jpg" width={118} height={118} />
                </div>
                <div className="flex-1">
                    <h3
                        className="text-lg font-bold text-slate-900  mb-2 uppercase tracking-tight group-hover:text-primary transition-colors">
                        Chimney Fire</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed max-w-xl">
                        Reporting of confirmed fires confined to chimneys. Alerts are updated if Fire Departments report
                        extension to the structure, critical for chimney sweeps and repair specialists.
                    </p>
                </div>
            </div>
        </section>
        <section className="bg-slate-50  rounded-2xl p-10 mb-20 border border-slate-200 max-w-4xl mx-auto">
            <div className="flex items-start gap-6">
                <div className="p-3 bg-gradient-to-r from-red-600 to-amber-500 rounded-lg">
                    <span className="material-icons-outlined text-white">local_shipping</span>
                </div>
                <div>
                    <h2 className="text-xl font-bold text-slate-900  mb-3">Towing Company Services</h2>
                    <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
                        In addition to the services above, we provide specialized alerts for Towing companies. We
                        monitor and dispatch many different <a className="text-primary font-medium hover:underline"
                            href="#">MOTOR VEHICLE</a> incident types specifically for recovery and towing fleets.
                    </p>
                    <button
                        className="inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-red-600 to-amber-500 px-3.5 py-2 text-[13px] font-medium text-white shadow-sm hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500/50 hover:ring-2 hover:ring-white/30 hover:ring-offset-0 transition text-white">Explore
                        Motor Vehicle Alerts</button>
                </div>
            </div>
        </section>
        <section className="text-center py-12 border-t border-slate-200 ">
            <h3 className="text-lg font-bold text-slate-900  uppercase tracking-tight mb-2">Think you can
                take the heat?</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Join our professional network of incident
                dispatchers.</p>
            <a className="inline-flex items-center gap-2 px-8 py-3 bg-slate-900 rounded font-bold text-sm uppercase tracking-widest hover:bg-primary dark:hover:bg-primary dark:hover:text-white transition-all bg-gradient-to-r from-red-600 to-amber-500 text-white"
                href="#">
                Become a Dispatcher
                <span className="material-icons-outlined text-sm">arrow_forward</span>
            </a>
        </section>
    </section>
    )
}