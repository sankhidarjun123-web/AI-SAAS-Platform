import { Map } from "lucide-react";
import { Link } from "react-router-dom";
const SubscribeBtn = () => {

    return <Link to="/billing" className="flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-violet-200 hover:text-violet-700 dark:border-white/10 dark:bg-white/[.05] dark:text-slate-200 dark:hover:text-violet-200 sm:px-4">
        <Map size={17} />
        <span>
            See Plans
        </span>
    </Link>
}


export default SubscribeBtn;
