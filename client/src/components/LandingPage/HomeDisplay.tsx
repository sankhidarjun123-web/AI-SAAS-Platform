import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, BadgeCheck, BriefcaseBusiness, Check, FileText, MessageCircle, Mic2, Sparkles, Target, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { stats } from "../../data/reviews";

const HomeDisplay: React.FC = () => {
    const [currentState, setCurrentState] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setCurrentState((prev) => (prev + 1) % stats.length), 3200);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative isolate overflow-hidden bg-[#fffdf5] dark:bg-[#11120f]">
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute -right-36 -top-40 h-[540px] w-[540px] rounded-full bg-amber-300/25 blur-[110px] dark:bg-amber-500/10" />
                <div className="absolute -bottom-64 left-[-8%] h-[480px] w-[480px] rounded-full bg-orange-200/35 blur-[120px] dark:bg-orange-500/10" />
                <div className="absolute inset-0 opacity-[.16] [background-image:radial-gradient(#a98a43_0.7px,transparent_0.7px)] [background-size:23px_23px] dark:opacity-[.12]" />
            </div>
            <div className="mx-auto grid min-h-[650px] max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.02fr_.98fr] lg:gap-10 lg:px-12">
                <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
                    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} className="mx-auto inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-amber-100/70 px-4 py-2 text-xs font-bold text-amber-900 shadow-sm dark:border-amber-300/20 dark:bg-amber-300/10 dark:text-amber-200 lg:mx-0">
                        <Sparkles size={14} /> A smarter way to get career-ready
                    </motion.div>
                    <AnimatePresence mode="wait">
                        <motion.p key={currentState} initial={{ opacity: 0, y: 7 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -7 }} transition={{ duration: .25 }} className="mt-7 min-h-5 text-xs font-bold uppercase tracking-[.18em] text-stone-500 dark:text-stone-400">{stats[currentState]}</motion.p>
                    </AnimatePresence>
                    <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .06 }} className="mt-3 text-5xl font-extrabold leading-[1.02] tracking-[-.055em] text-stone-950 dark:text-white sm:text-6xl lg:text-[4.35rem]">
                        Build your career.<br /><span className="relative inline-block text-amber-500 dark:text-amber-300">With AI.<span className="absolute -bottom-1 left-0 -z-10 h-3 w-full -rotate-1 rounded-full bg-amber-200/80 dark:bg-amber-400/20" /></span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .14 }} className="mx-auto mt-6 max-w-xl text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg lg:mx-0">
                        Make every part of your job search stronger. Improve your resume, practice interviews, and get career guidance in one place.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, delay: .2 }} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                        <Link to="/dashboard" className="group inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-bold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:-translate-y-0.5 hover:bg-amber-300">Start your journey <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" /></Link>
                        <a href="#features" className="inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white/70 px-6 py-3.5 text-sm font-semibold text-stone-700 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 dark:border-white/15 dark:bg-white/[.05] dark:text-stone-100">See how it works <ArrowDown size={16} /></a>
                    </motion.div>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-stone-500 dark:text-stone-400 lg:justify-start">
                        {["Resume insights", "Realistic interview practice", "Personalized guidance"].map((item) => <span key={item} className="inline-flex items-center gap-1.5"><Check size={14} className="text-emerald-600 dark:text-emerald-400" />{item}</span>)}
                    </div>
                </div>

                <motion.div initial={{ opacity: 0, y: 22, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7, delay: .1 }} className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
                    <div className="absolute -inset-6 rounded-[2.8rem] bg-gradient-to-br from-amber-300/40 via-orange-200/30 to-yellow-100/40 blur-2xl dark:from-amber-500/15 dark:via-orange-500/10" />
                    <div className="relative rounded-[1.8rem] border border-amber-100 bg-white/90 p-3 shadow-[0_35px_100px_-35px_rgba(133,94,18,.34)] backdrop-blur-xl dark:border-white/10 dark:bg-stone-900/90 sm:p-4">
                        <div className="flex items-center justify-between border-b border-stone-100 px-3 pb-3 dark:border-white/10"><div className="flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-300" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-300" /></div><span className="text-[10px] font-bold tracking-[.16em] text-stone-400">YOUR CAREER STUDIO</span><span className="grid h-7 w-7 place-items-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-300/15 dark:text-amber-200"><Sparkles size={14} /></span></div>
                        <div className="grid gap-3 p-2 pt-4 sm:grid-cols-[1.1fr_.9fr]">
                            <div className="rounded-2xl bg-[#fffaf0] p-4 dark:bg-white/[.045]">
                                <div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-stone-400">Weekly progress</p><p className="mt-1 text-sm font-bold text-stone-800 dark:text-white">You’re moving forward</p></div><TrendingUp size={17} className="text-emerald-600" /></div>
                                <div className="mt-5 flex h-28 items-end gap-1.5" aria-label="Progress chart">{[32,44,39,57,50,70,62,86,75,100,89,108].map((height, i) => <motion.span key={i} initial={{ height: 0 }} animate={{ height }} transition={{ delay: .32 + i * .035, duration: .4 }} className={`flex-1 rounded-t-md ${i === 9 ? "bg-amber-400" : "bg-amber-200 dark:bg-amber-200/20"}`} />)}</div>
                                <div className="mt-2 flex justify-between text-[9px] font-semibold text-stone-400"><span>WEEK 1</span><span>WEEK 4</span></div>
                                <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/80 p-3 dark:border-emerald-300/10 dark:bg-emerald-300/[.07]"><div className="flex items-center gap-2 text-xs font-semibold text-stone-700 dark:text-stone-200"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm dark:bg-white/10"><Target size={14} /></span>Practice streak <span className="ml-auto text-emerald-700 dark:text-emerald-300">4 days</span></div></div>
                            </div>
                            <div className="space-y-3">
                                <div className="rounded-2xl bg-stone-900 p-4 text-white shadow-lg dark:bg-amber-300 dark:text-stone-950"><div className="flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-xl bg-white/10 dark:bg-black/10"><FileText size={16} /></span><span className="rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold dark:bg-black/10">RESUME</span></div><p className="mt-4 text-[10px] font-semibold opacity-70">ATS MATCH SCORE</p><div className="mt-1 flex items-baseline gap-1"><span className="text-3xl font-extrabold">86</span><span className="text-xs opacity-70">/ 100</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20 dark:bg-black/10"><motion.div initial={{ width: 0 }} animate={{ width: "86%" }} transition={{ delay: .55, duration: .7 }} className="h-full rounded-full bg-amber-300 dark:bg-stone-900" /></div></div>
                                <div className="rounded-2xl border border-stone-100 bg-white p-4 dark:border-white/10 dark:bg-white/[.04]"><div className="flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-300/10 dark:text-amber-200"><Mic2 size={16} /></span><span className="text-[9px] font-bold text-stone-400">INTERVIEW PRACTICE</span></div><p className="mt-3 text-xs font-bold text-stone-800 dark:text-white">Your next session</p><p className="mt-1 text-[10px] text-stone-400">A little practice goes a long way.</p><div className="mt-3 flex items-center gap-2 text-[10px] font-bold text-amber-700 dark:text-amber-300"><BriefcaseBusiness size={13} /> Start a mock interview <ArrowRight size={12} className="ml-auto" /></div></div>
                                <div className="flex items-center gap-2 rounded-2xl border border-stone-100 bg-white p-3 dark:border-white/10 dark:bg-white/[.04]"><MessageCircle size={16} className="text-amber-600 dark:text-amber-300" /><span className="text-[10px] font-semibold text-stone-600 dark:text-stone-200">Ask your career mentor</span><ArrowRight size={12} className="ml-auto text-stone-400" /></div>
                            </div>
                        </div>
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-5 top-[43%] hidden items-center gap-2 rounded-2xl border border-amber-100 bg-white px-3 py-2.5 shadow-xl sm:flex dark:border-white/10 dark:bg-stone-800"><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-300/10"><BadgeCheck size={16} /></span><span className="text-[10px] font-bold text-stone-700 dark:text-stone-100">Profile strength improved</span></motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HomeDisplay;
