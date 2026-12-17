import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, Check, FileText, Mic2, Sparkles, TrendingUp } from "lucide-react";
import { stats } from "../../data/reviews";

const HomeDisplay: React.FC = () => {
    const [currentState, setCurrentState] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => setCurrentState((prev) => (prev + 1) % stats.length), 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative isolate overflow-hidden bg-[#f6f7fb] dark:bg-[#0b1020]">
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <motion.div className="animate-soft-pulse absolute -right-48 -top-48 h-[600px] w-[600px] rounded-full bg-violet-400/20 blur-[110px] dark:bg-violet-600/15" />
                <div className="absolute -bottom-72 left-[-10%] h-[550px] w-[550px] rounded-full bg-cyan-300/20 blur-[130px] dark:bg-cyan-700/10" />
                <div className="absolute inset-0 opacity-[.22] [background-image:radial-gradient(#8586a5_0.7px,transparent_0.7px)] [background-size:22px_22px] dark:opacity-[.12]" />
            </div>
            <div className="mx-auto grid min-h-[660px] max-w-[1320px] items-center gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[1.03fr_.97fr] lg:gap-8 lg:px-12">
                <div className="relative z-10 mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="mx-auto inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-white/75 px-3.5 py-2 text-xs font-semibold text-violet-700 shadow-sm backdrop-blur dark:border-violet-300/15 dark:bg-white/[.06] dark:text-violet-200 lg:mx-0">
                        <span className="grid h-5 w-5 place-items-center rounded-full bg-violet-100 dark:bg-violet-400/15"><Sparkles size={12} /></span>
                        Your next career move starts here
                        <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]" />
                    </motion.div>
                    <AnimatePresence mode="wait">
                        <motion.p key={currentState} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }} className="mt-7 min-h-5 text-xs font-semibold uppercase tracking-[.18em] text-slate-500 dark:text-slate-400">{stats[currentState]}</motion.p>
                    </AnimatePresence>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .08 }} className="mt-3 text-5xl font-bold leading-[1.04] tracking-[-.055em] text-slate-950 dark:text-white sm:text-6xl lg:text-[4.45rem]">
                        Make your next move <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent dark:from-violet-300 dark:via-indigo-300 dark:to-cyan-300">your best one.</span>
                    </motion.h1>
                    <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, delay: .17 }} className="mx-auto mt-6 max-w-xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg lg:mx-0">
                        Turn career uncertainty into a clear plan with thoughtful AI guidance, sharper resumes, and interview practice that feels real.
                    </motion.p>
                    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5, delay: .24 }} className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
                        <button className="common-btn group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold">Start Learning <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></button>
                        <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:bg-white dark:border-white/10 dark:bg-white/[.05] dark:text-slate-100 dark:hover:bg-white/10">Explore Features <ArrowUpRight size={16} /></button>
                    </motion.div>
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-medium text-slate-500 dark:text-slate-400 lg:justify-start">
                        {["Resume feedback that makes sense", "Practice at your own pace"].map((item) => <span key={item} className="inline-flex items-center gap-2"><span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"><Check size={12} /></span>{item}</span>)}
                    </div>
                </div>
                <motion.div initial={{ opacity: 0, y: 25, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, delay: .15, ease: [.2,.7,.2,1] }} className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
                    <div className="absolute -inset-7 rounded-[3rem] bg-gradient-to-br from-violet-400/25 via-indigo-400/15 to-cyan-300/20 blur-2xl" />
                    <div className="relative rounded-[2rem] border border-white/80 bg-white/75 p-3 shadow-[0_35px_100px_-35px_rgba(64,55,145,.35)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/75 sm:p-4">
                        <div className="flex items-center justify-between border-b border-slate-100 px-3 pb-3 dark:border-white/10">
                            <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" /></div>
                            <div className="rounded-full bg-slate-50 px-3 py-1 text-[10px] font-semibold tracking-wide text-slate-500 dark:bg-white/[.06] dark:text-slate-400">CAREER WORKSPACE</div>
                            <span className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-400 to-cyan-400" />
                        </div>
                        <div className="grid gap-3 p-2 pt-4 sm:grid-cols-[1.12fr_.88fr]">
                            <div className="rounded-2xl bg-[#f7f7fc] p-4 dark:bg-white/[.045]">
                                <div className="flex items-center justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Your career snapshot</p><p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">You’re building momentum</p></div><TrendingUp size={17} className="text-emerald-500" /></div>
                                <div className="mt-5 flex items-end gap-1.5" aria-hidden="true">{[34,48,42,60,54,76,68,92,81,100,88,112].map((height, i) => <motion.span key={i} initial={{ height: 0 }} animate={{ height }} transition={{ delay: .45 + i * .04, duration: .45, ease: "easeOut" }} className={`flex-1 rounded-t-md ${i === 9 ? "bg-gradient-to-t from-violet-600 to-indigo-400" : "bg-violet-200 dark:bg-violet-300/20"}`} />)}</div>
                                <div className="mt-2 flex justify-between text-[9px] font-medium text-slate-400"><span>WEEK 1</span><span>WEEK 4</span></div>
                                <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 dark:border-emerald-300/10 dark:bg-emerald-300/[.07]"><div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200"><span className="grid h-7 w-7 place-items-center rounded-lg bg-white text-emerald-600 shadow-sm dark:bg-white/10"><TrendingUp size={14} /></span>Interview confidence <span className="ml-auto text-emerald-600 dark:text-emerald-300">+18%</span></div></div>
                            </div>
                            <div className="space-y-3">
                                <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-700 p-4 text-white shadow-lg shadow-indigo-500/15"><div className="flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-xl bg-white/15"><FileText size={16} /></span><span className="rounded-full bg-white/15 px-2 py-1 text-[9px] font-semibold">RESUME</span></div><p className="mt-4 text-[10px] text-violet-100">ATS MATCH SCORE</p><div className="mt-1 flex items-baseline gap-1"><span className="text-3xl font-bold tracking-tight">86</span><span className="text-xs text-violet-200">/ 100</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/20"><motion.div initial={{ width: 0 }} animate={{ width: "86%" }} transition={{ delay: .65, duration: .8 }} className="h-full rounded-full bg-cyan-300" /></div></div>
                                <div className="rounded-2xl border border-slate-100 bg-white p-4 dark:border-white/10 dark:bg-white/[.04]"><div className="flex items-center justify-between"><span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-50 text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-300"><Mic2 size={16} /></span><span className="text-[9px] font-semibold text-slate-400">PRACTICE</span></div><p className="mt-3 text-xs font-semibold text-slate-800 dark:text-white">Mock interview</p><p className="mt-1 text-[10px] text-slate-400">Your next session is one click away.</p><div className="mt-3 flex items-center gap-2 text-[10px] font-semibold text-violet-600 dark:text-violet-300"><BriefcaseBusiness size={13} /> Pick up where you left off <ArrowUpRight size={12} className="ml-auto" /></div></div>
                            </div>
                        </div>
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-5 top-[42%] hidden items-center gap-2 rounded-2xl border border-white bg-white/90 px-3 py-2.5 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/90 sm:flex"><span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-300/10 dark:text-emerald-300"><Check size={16} /></span><span className="text-[10px] font-semibold text-slate-700 dark:text-slate-100">Profile strength improved</span></motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HomeDisplay;
