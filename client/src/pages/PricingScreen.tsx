import PaymentInfo from "../components/Payment/PaymentInfo";
import { useAccount } from "../context/AuthContext";

export default function PricingScreen() {

    const { accountData } = useAccount();
    const plans = [
        {
            money: 0,
            name: "Observer",
            details: [
                "Chat with Mentor",
                "Loose analysis of your resume"
            ],
            current: accountData.plan === "observer"
        },
        {
            money: 199,
            name: "Committed",
            details: [
                "Efficient, Limitless Chat with Mentor",
                "Advanced Resume Analysis",
                "Mock Interviews"
            ],
            current: accountData.plan === "committed"
        }
    ];
    return (
        <main
            className="
                relative
                min-h-screen
                overflow-hidden

                bg-[#f6f7fb]
                dark:bg-[#0b1020]

                text-slate-900
                dark:text-slate-100

                transition-colors
                duration-300
            "
        >
            {/* =====================================================
                BACKGROUND AMBIENT GRADIENT
            ====================================================== */}

            <div
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    -z-10
                    overflow-hidden
                "
            >

                {/* Center glow */}
                <div
                    className="
                        absolute
                        left-1/2
                        top-1/2

                        h-[600px]
                        w-[600px]

                        -translate-x-1/2
                        -translate-y-1/2

                        rounded-full

                        bg-gradient-to-br
                        from-violet-300/15
                        via-indigo-300/10
                        to-cyan-300/10

                        dark:from-violet-500/10
                        dark:via-indigo-500/5
                        dark:to-cyan-500/5

                        blur-[140px]
                    "
                />

                {/* Top-left glow */}
                <div
                    className="
                        absolute
                        -left-40
                        -top-40

                        h-96
                        w-96

                        rounded-full

                        bg-violet-300/10
                        dark:bg-violet-500/5

                        blur-[100px]
                    "
                />

                {/* Bottom-right glow */}
                <div
                    className="
                        absolute
                        -bottom-40
                        -right-40

                        h-96
                        w-96

                        rounded-full

                        bg-cyan-300/10
                        dark:bg-cyan-500/5

                        blur-[100px]
                    "
                />

            </div>


            {/* =====================================================
                MAIN CONTENT
            ====================================================== */}

            <section
                className="
                    mx-auto

                    flex
                    min-h-screen
                    max-w-5xl

                    flex-col
                    items-center
                    justify-center

                    px-4
                    py-20
                    sm:px-6
                    lg:px-8
                "
            >

                {/* Badge */}

                <span
                    className="
                        rounded-full

                        border
                        border-violet-300
                        dark:border-violet-500/30

                        bg-violet-50
                        dark:bg-violet-500/10

                        px-4
                        py-1.5

                        text-xs
                        font-bold
                        uppercase
                        tracking-wider

                        text-violet-700
                        dark:text-violet-300

                        backdrop-blur-md
                    "
                >
                    Simple Plans
                </span>


                {/* Heading */}

                <h1
                    className="
                        mt-5

                        text-center

                        text-4xl
                        sm:text-5xl

                        font-extrabold
                        tracking-tight

                        text-slate-900
                        dark:text-white
                    "
                >
                    Invest in Your Career
                </h1>


                {/* Description */}

                <p
                    className="
                        mt-4

                        max-w-lg

                        text-center

                        text-sm
                        sm:text-base

                        leading-7

                        text-slate-600
                        dark:text-slate-400
                    "
                >
                    Choose the plan that fits your goals and unlock
                    powerful AI tools to accelerate your career.
                </p>


                {/* Pricing */}

                <div className="mt-12 flex w-full flex-col items-stretch gap-5 md:flex-row md:items-center">
                    {plans.map((plan, _) => (
                        <PaymentInfo details={plan.details} money={plan.money} current={plan.current} name={plan.name} />
                    ))}
                </div>

            </section>

        </main>
    );
}
