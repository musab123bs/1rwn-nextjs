export default function ContactForm() {
    return (
        <section className="pt-16 pb-10 max-w-7xl mx-auto">
                <section className="px-6 max-w-7xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 uppercase tracking-wider text-slate-900">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary "></span>
                        </span>
                        Speak With Our Team Today
                    </div>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-slate-900">
                        Contact Us
                    </h1>
                    <p className="max-w-7xl mx-auto text-lg md:text-xl text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
                        To help us serve you better, please complete the form below to email us your questions, suggestions, or comments.
                    </p>
                </section>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start mt-15">
                    <div className="md:col-span-5 space-y-8">
                        <div className="bg-white  p-8 rounded-2xl shadow-sm border border-slate-200">
                            <h2 className="text-xl font-semibold mb-8">Get In Touch</h2>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                                        <span className="material-icons-outlined text-primary text-xl text-secondary-red">location_on</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Office Address</p>
                                        <address className="not-italic text-slate-600 dark:text-slate-400 mt-1">
                                            1st Responder Wireless News<br />
                                            1 Ardmore St.<br />
                                            New Windsor, NY 12553
                                        </address>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                                        <span className="material-icons-outlined text-primary text-xl text-secondary-red">phone</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Phone Number</p>
                                        <p className="text-slate-600 dark:text-slate-400 mt-1">
                                            845-534-9700 <span className="text-slate-400">ext. 210</span>
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-red-900/20 flex items-center justify-center flex-shrink-0">
                                        <span className="material-icons-outlined text-primary text-xl text-secondary-red">email</span>
                                    </div>
                                    <div>
                                        <p className="font-medium">Email Address</p>
                                        <a className="text-primary hover:underline mt-1 block" href="mailto:Nicholas@Belsito.com">
                                            Nicholas@Belsito.com
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-10 pt-8 border-t border-slate-100">
                                <p className="text-sm text-slate-500 dark:text-slate-500 italic">
                                    You will receive either a telephone or email response within twenty-four hours.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-7">
                        <form action="#"
                            className="bg-white  p-8 rounded-2xl shadow-sm border border-slate-200"
                            method="POST">
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-sm font-medium   mb-1"
                                        htmlFor="full_name">
                                        Full Name <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                        id="full_name" name="full_name" placeholder="First and last name" required
                                        type="text" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium   mb-1"
                                        htmlFor="email">
                                        E-mail Address <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                        id="email" name="email" placeholder="example@email.com" required type="email" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium   mb-1"
                                        htmlFor="phone">
                                        Phone Number <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                        id="phone" name="phone" placeholder="(555) 000-0000" required type="tel" />
                                </div>
                                <fieldset>
                                    <legend className="text-sm font-medium   mb-2">Existing
                                        Customer?</legend>
                                    <div className="flex items-center space-x-6">
                                        <label className="flex items-center cursor-pointer">
                                            <input
                                                className="w-4 h-4 text-primary border-slate-300 dark:border-slate-600 focus:ring-primary "
                                                name="customer" type="radio" value="yes" />
                                            <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">Yes</span>
                                        </label>
                                        <label className="flex items-center cursor-pointer">
                                            <input defaultChecked
                                                className="w-4 h-4 text-primary border-slate-300 dark:border-slate-600 focus:ring-primary "
                                                name="customer" type="radio" value="no" />
                                            <span className="ml-2 text-sm text-slate-600 dark:text-slate-400">No</span>
                                        </label>
                                    </div>
                                </fieldset>
                                <div>
                                    <label className="block text-sm font-medium   mb-1"
                                        htmlFor="message">
                                        Your Message <span className="text-primary">*</span>
                                    </label>
                                    <textarea
                                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 focus:ring-primary focus:border-primary text-slate-500"
                                        id="message" name="message" placeholder="Enter your question or request..." required
                                        rows="5"></textarea>
                                </div>
                                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                                    <button
                                        className="flex-1 bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-all active:scale-[0.98]"
                                        type="submit">
                                        Send Message
                                    </button>
                                    <button
                                        className="px-6 py-3 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                                        type="reset">
                                        Cancel
                                    </button>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-500">
                                    * Fields are mandatory. Your privacy is important to us.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
        </section>
    )
}