import Link from 'next/link'
export default function Login() {
    return (
        <>
            <section className="bg-background-light dark:bg-background-dark transition-colors duration-200">
                <section className="p-8 max-w-7xl mx-auto w-full">
                         <h1 className="text-2xl font-bold tracking-tight text-slate-800 ">
                                Customer Login
                            </h1>
                </section>
                        
                     <div className="border-y border-slate-200  bg-white  py-16 shadow-sm">
                                <div className="max-w-7xl mx-auto px-8">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-12">
                                        <div className="max-w-md">
                                            <h2 className="text-3xl font-semibold text-slate-900  mb-2">Sign in to Customer Area</h2>
                                            <p className="text-slate-500 dark:text-slate-400">Access your emergency alert settings and notifications dashboard.</p>
                                        </div>
                                        <div className="flex-1 max-w-xl">
                                            <form action="#" className="space-y-4" method="POST">
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    <div className="space-y-1.5">
                                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300" for="user-id">User ID</label>
                                                        <div className="relative">
                                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                <span className="material-icons-outlined text-slate-400 text-sm">alternate_email</span>
                                                            </div>
                                                            <input className="block w-full pl-10 pr-3 py-2.5 bg-white  border border-slate-300  rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-slate-900  sm:text-sm transition-all" id="user-id" name="user-id" placeholder="JohnSmith@example.com" required="" type="text" />
                                                        </div>
                                                    </div>
                                                    <div className="space-y-1.5">
                                                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300" for="password">Password</label>
                                                        <div className="relative">
                                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                <span className="material-icons-outlined text-slate-400 text-sm">lock</span>
                                                            </div>
                                                            <input className="block w-full pl-10 pr-3 py-2.5 bg-white  border border-slate-300  rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-slate-900  sm:text-sm transition-all" id="password" name="password" placeholder="••••••••" required="" type="password" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-end pt-2">
                                                    <button className="w-full sm:w-32 flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-md text-sm font-semibold text-white bg-primary hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-all active:scale-95" type="submit">
                                                        Login
                                                    </button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0 mt-5">
                                    <div className="flex items-center space-x-6">
                                        <a className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-primary flex items-center transition-colors" href="#">
                                            <span className="material-icons-outlined text-lg mr-1">help_outline</span>
                                            Forget Your Password?
                                        </a>
                                    </div>
                                    <div className="text-sm text-slate-600 dark:text-slate-400">
                                        Don't have an account?
                                        <Link className="font-bold text-primary hover:underline ml-1" href="/signup">Sign Up Now</Link>
                                    </div>
                                </div>
                                </div>
                                
                            </div>
                            
                           
            </section>
        </>
    )
}