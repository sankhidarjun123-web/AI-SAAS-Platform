import { useState, useLayoutEffect, useRef, type ReactNode, useEffect } from "react"
import { type LucideIcon } from "lucide-react";
import { createPortal } from "react-dom";
export type Options = {
    optionName: string,
    optionIcon?: LucideIcon | null,
    onClick: () => void,
    disabled: boolean,
    danger: boolean
};

interface DropDownProps {

    children: ReactNode,
    options: Options[],
    grandParentRef: React.RefObject<HTMLDivElement | null>
}

const DropDown = ({ children, options, grandParentRef }: DropDownProps) => {

    const [childHeight, setChildHeight] = useState<number>(0);
    const [childWidth, setChildWidth] = useState<number>(0);
    const [opened, setOpened] = useState<boolean>(false);

    const childRef = useRef<HTMLDivElement>(null);
    const parentRef = useRef<HTMLDivElement>(null);

    useLayoutEffect(() => {
        if (childRef.current) {
            setChildHeight(childRef.current.offsetHeight);
            setChildWidth(childRef.current.offsetWidth);
        }
    }, []);

    const dropdownRef = useRef<HTMLUListElement>(null);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            const target = e.target as Node;

            if (
                parentRef.current?.contains(target) ||
                dropdownRef.current?.contains(target)
            ) {
                return;
            }

            setOpened(false);
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return <div ref={parentRef} className="relative">
        <div ref={childRef} onClick={() => setOpened(!opened)}>
            {children}
        </div>
        {opened &&
            createPortal(
                <ul
                    ref={dropdownRef}
                    className="absolute z-50 flex min-h-10 flex-col gap-2 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
                    style={{
                        top: childHeight + 8,
                        right: 2,
                        minWidth: `${childWidth + 5}px`
                    }}
                >
                    {options.map((option, i) => {
                        const Icon = option.optionIcon;

                        return (
                            <li
                                key={i}
                                onClick={() => {
                                    if (option.disabled) return;

                                    option.onClick();
                                    setOpened(false);
                                }}
                                className={`
                            flex items-center gap-2
                            px-2 py-2 rounded
                            ${option.disabled
                                        ? "opacity-50 cursor-not-allowed"
                                        : "cursor-pointer hover:bg-gray-200 dark:hover:bg-slate-800"
                                    }
                            ${option.danger ? "text-red-500" : ""}
                        `}
                            >
                                {Icon && <Icon size={16} />}
                                <span>{option.optionName}</span>
                            </li>
                        );
                    })}
                </ul>,
                grandParentRef.current ??
                parentRef.current ??
                document.body
            )}
    </div>
}


export default DropDown;
