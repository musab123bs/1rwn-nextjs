import Image from 'next/image'

export default function Channels() {
    return (
        <section className="bg-slate-900 py-20 mt-12">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight font-bold mb-4 text-white">Multi-Channel Delivery</h2>
                    <p className="text-slate-600 dark:text-slate-400">We push alerts to the devices you rely on most.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-center">
                    <div
                        className="flex flex-col items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <Image src="/iphone.svg" alt="smart phone SVG" width={100} height={100} />
                        <span className="font-medium text-white">Mobile Phone</span>
                    </div>
                    <div
                        className="flex flex-col items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <Image src="/organizer-tablet.svg" alt="tablet SVG" width={100} height={100} />
                        <span className="font-medium text-white">PDA/Tablet</span>
                    </div>
                    <div
                        className="flex flex-col items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <Image src="/pager.svg" alt="pager SVG" width={100} height={100} />
                        <span className="font-medium text-white">Pager Services</span>
                    </div>
                    <div
                        className="flex flex-col items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <Image src="/email.svg" alt="email SVG" width={100} height={100} />
                        <span className="font-medium text-white">Email Dispatch</span>
                    </div>
                    <div
                        className="flex flex-col items-center gap-4 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
                        <Image src="/computers-network.svg" alt="comouters network SVG" width={100} height={100} />
                        <span className="font-medium text-white">Desktop Hub</span>
                    </div>
                </div>
            </div>
        </section>
    )
}