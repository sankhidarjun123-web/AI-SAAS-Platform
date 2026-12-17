import { ArrowRight, AudioLines, BriefcaseBusiness, FileCheck2, FileText, MessageCircle, Mic2, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { ATS, Meeting, Mock, Offer } from "../../assets/images";

const journeys = [
    {
        number: "01", eyebrow: "A stronger first impression", title: "Make your resume work harder.",
        description: "Get clear, role-aware feedback on your resume. Find gaps, sharpen your language, and build a version that is ready to send.",
        image: ATS, imageAlt: "Resume analysis preview", path: "/dashboard/resume-analyzer", action: "Analyze your resume", icon: FileText, points: ["ATS compatibility insights", "Skills and keyword suggestions", "Resume builder to polish your story"],
    },
    {
        number: "02", eyebrow: "Practice with purpose", title: "Walk into interviews prepared.",
        description: "Rehearse with realistic AI interviews, get feedback on your answers, and see where you can be more clear and confident.",
        image: Meeting, imageAlt: "Interview practice session", path: "/dashboard/mock-interview", action: "Practice an interview", icon: Mic2, points: ["Role-specific interview sessions", "Feedback on every answer", "Review progress across sessions"],
    },
    {
        number: "03", eyebrow: "Your personal career guide", title: "Get unstuck, one question at a time.",
        description: "Talk through career decisions, applications, and next steps with an AI mentor that helps turn big questions into a practical plan.",
        image: Offer, imageAlt: "Career planning and guidance", path: "/career-mentor", action: "Talk to your mentor", icon: MessageCircle, points: ["Explore roles and career paths", "Get help with applications", "Turn goals into next steps"],
    },
    {
        number: "04", eyebrow: "Keep learning as you go", title: "Build confidence through practice.",
        description: "Prepare for technical assessments with focused mock tests, learn from your results, and make your next practice session count.",
        image: Mock, imageAlt: "Mock assessment practice", path: "/dashboard/mock-interview", action: "Explore practice tools", icon: AudioLines, points: ["Practice common question formats", "Understand strengths and gaps", "Keep your preparation moving"],
    },
];

const Features = () => (
    <section id="features" className="relative overflow-hidden bg-white py-20 text-stone-900 dark:bg-[#171813] dark:text-white sm:py-28">
        <div className="pointer-events-none absolute -right-48 top-40 h-[450px] w-[450px] rounded-full bg-amber-300/10 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <header className="mx-auto mb-16 max-w-3xl text-center sm:mb-20">
                <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 dark:border-amber-300/15 dark:bg-amber-300/10 dark:text-amber-200"><Sparkles size={14} /> YOUR CAREER TOOLKIT</span>
                <h2 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">Everything you need for <span className="text-amber-500 dark:text-amber-300">what’s next.</span></h2>
                <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-stone-600 dark:text-stone-300 sm:text-lg">From the first draft of your resume to the final round interview, find useful tools for every step of your career journey.</p>
            </header>

            <div className="space-y-16 sm:space-y-24">
                {journeys.map(({ number, eyebrow, title, description, image, imageAlt, path, action, icon: Icon, points }, index) => (
                    <article key={number} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}>
                        <div className="group relative">
                            <div className="absolute -inset-3 rounded-[2rem] bg-amber-100/80 blur-xl transition-opacity group-hover:opacity-80 dark:bg-amber-300/10" />
                            <div className="relative overflow-hidden rounded-[1.6rem] border border-stone-200/80 bg-stone-50 shadow-[0_18px_50px_-30px_rgba(55,45,20,.3)] dark:border-white/10 dark:bg-stone-900">
                                <img src={image} alt={imageAlt} className="aspect-[1.38/1] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" loading="lazy" />
                                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
                                <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-extrabold text-stone-800 shadow-sm backdrop-blur dark:border-white/10 dark:bg-stone-900/85 dark:text-white">STEP {number}</span>
                            </div>
                        </div>
                        <div className="max-w-xl">
                            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-amber-700 dark:text-amber-300"><Icon size={15} /> {eyebrow}</span>
                            <h3 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">{title}</h3>
                            <p className="mt-4 text-base leading-7 text-stone-600 dark:text-stone-300">{description}</p>
                            <ul className="mt-6 space-y-3">
                                {points.map((point) => <li key={point} className="flex items-start gap-3 text-sm font-medium text-stone-700 dark:text-stone-200"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-100 text-amber-800 dark:bg-amber-300/15 dark:text-amber-200"><FileCheck2 size={12} /></span>{point}</li>)}
                            </ul>
                            <Link to={path} className="group/link mt-7 inline-flex items-center gap-2 rounded-lg font-bold text-stone-900 transition-colors hover:text-amber-700 dark:text-white dark:hover:text-amber-300">{action}<ArrowRight size={17} className="transition-transform group-hover/link:translate-x-1" /></Link>
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-20 overflow-hidden rounded-[1.8rem] bg-[#252317] px-6 py-12 text-center text-white sm:mt-28 sm:px-12 sm:py-16 dark:bg-amber-300">
                <div className="mx-auto max-w-2xl dark:text-stone-950">
                    <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-amber-300 dark:text-stone-700"><BriefcaseBusiness size={14} /> YOUR NEXT CHAPTER STARTS HERE</span>
                    <h3 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Small steps. Stronger applications. Better interviews.</h3>
                    <p className="mt-4 text-sm leading-6 text-stone-300 dark:text-stone-800 sm:text-base">Choose one thing to improve today and let Real Mentor help you take it from there.</p>
                    <Link to="/dashboard" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-extrabold text-stone-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300 dark:bg-stone-950 dark:text-white dark:hover:bg-stone-800">Get started <ArrowRight size={16} /></Link>
                </div>
            </div>
        </div>
    </section>
);

export default Features;
