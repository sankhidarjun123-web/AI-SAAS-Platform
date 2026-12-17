
import { CheckCircle2 } from "lucide-react";
import { useEffect, type SetStateAction } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";

const EndScreen = () => {
    const navigate = useNavigate();
    const { setToFullScreen }: { setToFullScreen: React.Dispatch<SetStateAction<boolean>> } = useOutletContext();

    useEffect(() => {
        setToFullScreen(false);
    },[]);
    return (

        <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#f6f7fb] px-4 dark:bg-[#0b1020]">

            <div className="w-full max-w-lg rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-[0_30px_90px_-30px_rgba(31,41,75,.25)] dark:border-white/10 dark:bg-slate-900 sm:p-10">

                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 dark:bg-emerald-400/10">
                    <CheckCircle2
                        size={48}
                        className="text-green-500"
                    />
                </div>

                {/* Heading */}
                <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                    Interview Completed
                </h1>

                {/* Message */}
                <p className="mt-4 dark:text-slate-400 leading-relaxed">
                    Your interview has successfully ended.
                    Thank you for completing the interview.
                </p>

                <p className="mt-2 text-sm dark:text-slate-500">
                    Your interview has been submitted successfully.
                </p>

                {/* Button */}
                <button
                    onClick={() => navigate("/")}
                        className="common-btn
                        mt-8
                        cursor-pointer
                        w-full
                        rounded-xl
                        px-6
                        py-3
                        font-medium
                        active:scale-[0.98]
                    "
                >
                    Return to Dashboard
                </button>

            </div>

        </div>
    );
};

export default EndScreen;
