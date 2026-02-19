export default function Fire() {
    return(
        <div className="max-w-7xl mx-auto px-6 py-12">
        <header className="mb-12 border-b border-slate-200  pb-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <span
                        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30  mb-3">
                        Incident Category
                    </span>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900  uppercase">
                        Fire Category - Incident News We Deliver
                    </h1>
                    <p className="mt-2 text-slate-500 dark:text-slate-400 max-w-2xl">
                        Reference list for active fire dispatch and emergency response alert categories. Updated in
                        real-time.
                    </p>
                </div>
                <div className="w-full md:w-96 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="material-icons-outlined text-slate-400 text-sm">search</span>
                    </div>
                    <input
                        className="block w-full pl-10 pr-3 py-2.5 border border-slate-300  rounded-md leading-5 bg-white  placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary sm:text-sm transition-all shadow-sm"
                        id="searchInput" placeholder="Search fire alert types..." type="text" />
                </div>
            </div>
        </header>
        <main className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 relative">
            <div className="space-y-1 alert-column">
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    10-75</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    10-76</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    10-77</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    1ST - 12th ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    1ST - 9th ALARM BRUSH FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    1ST - 4th ALARM HAZ-MAT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    2-11 thru 5-11+</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    4-25+ PUMP FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H BRUSH FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H CO EMERG</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H GAS LEAK</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H HAZ-MAT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    A/H HIGH RISE FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    ACW (All companies working)</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default text-primary font-medium">
                    AIRCRAFT ALERT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    AIRCRAFT CRASH</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    AIRCRAFT FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    AIRCRAFT INCIDENT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    AIRPORT INCIDENT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    ALL HANDS</div>
            </div>
            <div className="space-y-1 border-l border-slate-200  pl-8 alert-column">
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    BOAT FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    BOAT IN DISTRESS</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    BOX ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    BRUSH FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    BUS FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    DAM COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    DAM FAILURE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    EMS STATION FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    EVACUATIONS</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    EXPLOSION</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FACADE COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FATAL CAR FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FD ASSIST</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FD OBIT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FD L.O.D.D.</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FD-INV MVA</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FF DOWN</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FIRE STATION FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FIRE TEST</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FIRE W/ HAZ-MAT</div>
            </div>
            <div className="space-y-1 border-l border-slate-200  pl-8 alert-column">
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    FIRE WEATHER</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    GAS MAIN BREAK W/ FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    GENERAL ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    GREATER ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HAZ-MAT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HAZ-MAT W/ FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HAZ-MAT W/ VIC</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HIGH RISE FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HIGH RISE STILL ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HIGH RISE STILL &amp; BOX ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    HOSPITAL FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    INJ FF</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    LARGE BRUSH FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default text-primary font-medium">
                    LARGE FUEL SPILL</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    LOCAL NEWS</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MAJOR BRUSH FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MAJOR COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MAJOR EMERGENCY</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MAJOR HAZ-MAT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MAJOR HAZ-MAT W/ VIC</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MINE COLLAPSE</div>
            </div>
            <div className="space-y-1 border-l border-slate-200  pl-8 alert-column">
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    MINE EXPLOSION</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    NAT GAS LEAK</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    NAT GAS LEAK W/ VIC</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    PARTIAL COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    POLICE STATION FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    PROPANE LEAK</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    SCAFFOLDING COLLAPSE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    SHIP FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    SIGNAL 309</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    STILL ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    SUSP FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    TANKER FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    TASK FORCE ALARM</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    TRAIN CRASH</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default text-primary font-medium">
                    TRAIN DERAILMENT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    TRAIN FIRE</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    TRAIN INCIDENT</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    UNSTABLE BLDG</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default">
                    WATER MAIN BREAK</div>
                <div
                    className="alert-item py-1.5 px-3 hover:bg-slate-100 dark:hover:bg-slate-800/50 rounded transition-colors border-l-2 border-transparent hover:border-primary cursor-default font-semibold text-primary">
                    WORKING FIRE</div>
            </div>
        </main>
        <div className="hidden py-24 text-center" id="emptyState">
            <span className="material-icons-outlined text-slate-300 dark:text-slate-700 text-6xl mb-4">search_off</span>
            <p className="text-slate-500 dark:text-slate-400 text-lg">No alert categories found matching your search.</p>
        </div>
    </div>
    )
}