import { useRef } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import type { RootState } from "../../store/store";
import { AppIcon, AppIconDark, AppIconBig, AppIconBigDark } from "../../assets/images";
import LoginBtn from "../commons/LoginBtn";
import SubscribeBtn from "../commons/SubscribeBtn";
import { UserButton } from "@clerk/clerk-react";
import { useAccount } from "../../context/AuthContext";
import { LayoutDashboard, SunMoon, Menu, Settings } from "lucide-react";
import { useDispatch } from "react-redux";
import { toggleTheme } from "../../store/themeSlice";
import { getUserButtonAppearance } from "../../data/styles";




const NavBar = ({ isMobile, setMobileMenuOpen, setOpenHistory }: { isMobile: boolean; setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>, setOpenHistory: React.Dispatch<React.SetStateAction<boolean>> }) => {

    const { isAuthenticated, accountData } = useAccount();
    const grandParentRef = useRef<HTMLDivElement>(null);
    const mode = useSelector((state: RootState) => state.theme.mode);
    const navigate = useNavigate();
    const location = useLocation();

    const dipatch = useDispatch();

    return (
        <nav ref={grandParentRef} className="fixed z-50 top-0 left-0 flex h-[72px] w-full items-center border-b border-amber-100/80 bg-[#fffdf5]/90 px-4 shadow-[0_8px_30px_rgba(90,65,10,.05)] backdrop-blur-xl transition-colors dark:border-white/10 dark:bg-[#11120f]/90 sm:px-7 lg:px-10">

            <Link
                to="/"
                className="flex items-center gap-2 group"
            >
                <div className="flex items-center">
                    {/* Mobile */}
                    <img
                        src={mode !== "dark" ? AppIcon : AppIconDark}
                        className="block md:hidden h-10 w-10 transition-transform duration-200 group-hover:scale-105"
                        alt="app-icon"
                    />

                    {/* Desktop */}
                    <img
                        src={mode !== "dark" ? AppIconBig : AppIconBigDark}
                        className="hidden md:block h-12 w-auto transition-transform duration-200 group-hover:scale-[1.02]"
                        alt="Real Mentor AI"
                    />
                </div>

                {accountData.plan === "committed" && (
                    <span
                        className="
                inline-flex items-center gap-1.5
                rounded-full
                border border-amber-300/50
                bg-gradient-to-r from-amber-400/15 to-orange-400/15
                px-2.5 py-1
                text-xs font-semibold
                text-amber-600
                dark:border-amber-400/30
                dark:from-amber-400/10
                dark:to-orange-400/10
                dark:text-amber-300
                shadow-sm
                backdrop-blur-sm
                transition-all duration-200
                group-hover:shadow-md
            "
                    >
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shadow-[0_0_6px_rgba(245,158,11,0.7)]" />
                        Committed
                    </span>
                )}
            </Link>


            {location.pathname === "/" && <div className="ml-10 hidden items-center gap-7 text-sm font-semibold text-stone-600 md:flex dark:text-stone-300">
                <a className="transition hover:text-amber-700 dark:hover:text-amber-300" href="#features">Career tools</a>
                <a className="transition hover:text-amber-700 dark:hover:text-amber-300" href="#companies">Companies</a>
                <a className="transition hover:text-amber-700 dark:hover:text-amber-300" href="#reviews">Reviews</a>
            </div>}

            <div className="ml-auto flex items-center gap-2 sm:gap-4">
                <SubscribeBtn />
                {!isAuthenticated && <div onClick={() => navigate("/login", {
                    state: { backgroundLocation: location }
                })}><LoginBtn /></div>}

                <UserButton appearance={getUserButtonAppearance(mode)}>
                    <UserButton.MenuItems>
                        <UserButton.Action
                            label="Go to dashboard"
                            labelIcon={<LayoutDashboard size={16} />}
                            onClick={() => navigate("/dashboard")}
                        />

                        <UserButton.Action
                            label="Toggle theme"
                            labelIcon={<SunMoon size={16} />}
                            onClick={() => dipatch(toggleTheme())}
                        />

                        <UserButton.Action
                            label="Settings"
                            labelIcon={<Settings size={16} />}
                            onClick={() => navigate("/settings")}
                        />

                        <UserButton.Action label="signOut" />
                    </UserButton.MenuItems>
                </UserButton>

                {(isMobile && location.pathname.includes("dashboard")) && <button onClick={() => setMobileMenuOpen((prev) => !prev)} className="md:hidden">
                    <Menu size={20} />
                </button>}

                {(isMobile && location.pathname.includes("career-mentor")) && <button onClick={() => setOpenHistory((prev) => !prev)} className="md:hidden">
                    <Menu size={20} />
                </button>}
            </div>
        </nav>
    )
}

export default NavBar;
