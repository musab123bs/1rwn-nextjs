export default function ReporterInfo() {
    return(
        <section className="pt-16 pb-10 bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 min-h-screen">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start">
                    <div className="lg:w-2/5 lg:sticky lg:top-12">
                        <div className="mb-10">
                            <span className="inline-block bg-primary text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded mb-4 bg-gradient-to-r from-red-600 via-amber-500 to-red-600">
                                Recruitment Open
                            </span>
                            <h1 className="text-4xl font-extrabold text-slate-900 leading-tight mb-4">
                                Dispatcher Information
                            </h1>
                            <p className="text-lg text-slate-600 dark:text-slate-400">
                                Become an Emergency Incident Dispatcher with 1st Responder Wireless News and be a part of the 1st Team
                            </p>
                        </div>
                        <div className="space-y-8">
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 text-primary flex items-center justify-center rounded-xl text-white bg-secondary-red">
                                    <span className="material-icons-outlined">computer</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Full CAD Access</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Have FULL access to our computer aided dispatch system CAD</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 text-primary flex items-center justify-center rounded-xl text-white bg-secondary-red">
                                    <span className="material-icons-outlined">forum</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Private Incident Chat</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Chat with fellow Dispatchers in our Private Incident Chat rooms</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 text-primary flex items-center justify-center rounded-xl text-white bg-secondary-red">
                                    <span className="material-icons-outlined">card_giftcard</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Earn Great Rewards</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Earn Great Rewards from a HUGE selection  in our Rewards shop</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 text-primary flex items-center justify-center rounded-xl text-white bg-secondary-red">
                                    <span className="material-icons-outlined">notification_important</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">24/7 Impact</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Send alerts 24/7 from anywhere...Including while you are on the go!</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-shrink-0 w-12 h-12 text-primary flex items-center justify-center rounded-xl text-white bg-secondary-red">
                                    <span className="material-icons-outlined">support_agent</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">Professional Support</h3>
                                    <p className="text-sm text-slate-600 dark:text-slate-400">Access to our round the clock, staffed, Toll Free Hotline to send alerts.</p>
                                </div>
                            </div>
                        </div>
                      
                    </div>
                    <div className="lg:w-3/5 bg-white p-8 lg:p-12 rounded-3xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100">
                        <form action="#" className="space-y-10" method="POST">
                            <section>
                                <div className="flex items-center mb-6">
                                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                        <span className="text-primary material-icons-outlined text-xl text-secondary-red">person</span>
                                        Personal Details
                                    </h2>
                                    <div className="flex-1 h-px bg-slate-200 ml-4"></div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="first_name">First Name <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="first_name" name="first_name" placeholder="John" required type="text" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="last_name">Last Name <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="last_name" name="last_name" placeholder="Doe" required type="text" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold mb-1 text-gray-900">Date of Birth</label>
                                        <div className="grid grid-cols-3 gap-3">
                                            <select
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                name="dob_month">
                                                <option value="">Month</option>
                                                <option value="1">January</option>
                                                <option value="2">February</option>
                                                <option value="3">March</option>
                                            </select>
                                            <select
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                name="dob_day">
                                                <option value="">Day</option>
                                                <option value="1">01</option>
                                                <option value="2">02</option>
                                            </select>
                                            <select
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                name="dob_year">
                                                <option value="">Year</option>
                                                <option value="2000">2000</option>
                                                <option value="1999">1999</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="email">Email Address <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="email" name="email" placeholder="john@example.com" required type="email" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="phone">Phone Number <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="phone" name="phone" placeholder="(555) 000-0000" required type="tel" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="employer">Employer <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="employer" name="employer" required type="text" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="occupation">Occupation <span
                                                className="text-primary">*</span></label>
                                        <input
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="occupation" name="occupation" required type="text" />
                                    </div>
                                </div>
                            </section>
                            <section>
                                <div className="flex items-center mb-6">
                                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                        <span className="text-primary material-icons-outlined text-xl text-secondary-red">location_on</span>
                                        Location
                                    </h2>
                                    <div className="flex-1 h-px bg-slate-200  ml-4"></div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="address">Street Address <span
                                                className="text-primary">*</span></label>
                                        <textarea
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="address" name="address" required rows="2"></textarea>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="city">City <span
                                                    className="text-primary">*</span></label>
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="city" name="city" required type="text" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="county">County <span
                                                    className="text-primary">*</span></label>
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="county" name="county" required type="text" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="state">State <span
                                                    className="text-primary">*</span></label>
                                            <select
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="state" name="state" required>
                                                <option value="">Select State</option>
                                                <option value="NY">New York</option>
                                                <option value="CA">California</option>
                                                <option value="TX">Texas</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="zip">Zip Code <span
                                                    className="text-primary">*</span></label>
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="zip" name="zip" required type="text" />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <section>
                                <div className="flex items-center mb-6">
                                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                        <span className="text-primary material-icons-outlined text-xl text-secondary-red">settings_input_antenna</span>
                                        Technical Monitoring
                                    </h2>
                                    <div className="flex-1 h-px bg-slate-200  ml-4"></div>
                                </div>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="affiliations">Public Safety
                                            Affiliations <span className="text-primary">*</span></label>
                                        <textarea
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="affiliations" name="affiliations"
                                            placeholder="List any fire department, EMS, or police affiliations..." required
                                            rows="2"></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="equipment">Type of Monitoring
                                            Equipment <span className="text-primary">*</span></label>
                                        <p className="text-xs text-slate-500 mb-2">Scanner, Portable, Mobile, Base, 2-Way, etc.</p>
                                        <textarea
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="equipment" name="equipment" required rows="2"></textarea>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="areas">Areas Monitoring <span
                                                className="text-primary">*</span></label>
                                        <textarea
                                            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                            id="areas" name="areas" placeholder="Specific counties or regions..." required
                                            rows="2"></textarea>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="hours">Avg. Hours Monitoring /
                                                Day <span className="text-primary">*</span></label>
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="hours" name="hours" required type="number" />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-semibold mb-1 text-gray-900" htmlFor="referral">Referring Dispatcher
                                                ID <span className="text-primary">*</span></label>
                                            <input
                                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                                id="referral" name="referral" placeholder="ID or Full Name" required
                                                type="text" />
                                        </div>
                                    </div>
                                </div>
                            </section>
                            <div className="pt-8 border-t border-slate-200">
                                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                                    <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200">
                                        <div className="bg-white px-3 py-2 border rounded shadow-sm">
                                            <span className="font-mono text-xl tracking-widest text-secondary-red italic font-bold">154358</span>
                                        </div>
                                        <div className="flex-1">
                                            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1"
                                                htmlFor="captcha">Security Code</label>
                                            <input
                                                className="w-32 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm focus:ring-primary focus:border-primary text-slate-500"
                                                id="captcha" name="captcha" placeholder="Enter code" type="text" />
                                        </div>
                                    </div>
                                    <button
                                        className="w-full md:w-auto bg-primary hover:bg-red-700 text-white font-bold py-4 px-12 rounded-xl transition-all shadow-lg shadow-red-200 dark:shadow-none active:scale-95"
                                        type="submit">
                                        Submit Application
                                    </button>
                                </div>
                                <p className="text-center md:text-right mt-4 text-xs text-slate-400">
                                    By submitting, you agree to our Terms of Service and Privacy Policy.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}