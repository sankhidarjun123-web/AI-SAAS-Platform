import { useMemo } from "react";
import { Companies as CompaniesData } from "../../assets/images";

const shuffle = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
};

export const Companies = () => {
    const row1 = useMemo(() => shuffle(CompaniesData), []);
    const row2 = useMemo(() => shuffle(CompaniesData), []);

    const renderRow = (
        companies: typeof CompaniesData,
        reverse = false
    ) => {
        const loopCompanies = [...companies, ...companies];

        return (
            <div className="relative h-20 w-full overflow-hidden">
                <div
                    className={`absolute left-0 top-0 flex items-center gap-16 ${
                        reverse
                            ? "animate-marquee-reverse"
                            : "animate-marquee"
                    }`}
                >
                    {loopCompanies.map((company, index) => (
                        <img
                            key={`${company.id}-${index}`}
                            src={company.logo}
                            alt={company.name}
                            className="h-12 w-auto shrink-0 object-contain"
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <section id="companies" className="relative w-full overflow-hidden border-y border-amber-100/80 bg-[#fffaf0] py-14 dark:border-white/10 dark:bg-[#1d1c16]">
            <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
                <p className="text-xs font-extrabold uppercase tracking-[.18em] text-amber-800 dark:text-amber-200">Get ready for opportunities at companies like</p>
                <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">Build the skills and confidence to take your next step.</p>
            </div>
            <div className="mt-8 flex w-full flex-col gap-4 opacity-75 grayscale transition hover:grayscale-0">
                {renderRow(row1)}
                {renderRow(row2, true)}
            </div>
        </section>
    );
};
