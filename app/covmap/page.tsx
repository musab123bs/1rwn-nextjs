import Image from 'next/image'
import Link from 'next/link'
import Businessservice from '../../components/corporateservice'
import Soloservice from '../../components/individualservice'
import Channels from '../../components/channel'

export default function CoverageMap() {
    return (
        <>
            <div className="py-16">
                <section className="px-6 max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider text-slate-900">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary "></span>
                        </span>
                        Live Coverage
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
                        Service Coverage Area
                    </h1>
                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                        Real-time status of our emergency alert wireless network across North America. We are rapidly expanding to ensure critical communication for first responders everywhere.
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

                {/* map  */}

                <section className='MapHolder'>
                    <Image src="/coveragemap.gif" className='mx-auto mt-10' alt="map image" width={750} height={750} />
                </section>
             

                {/* Our Channels */}
                <Channels />

            </div>
        </>
    )
}