import { useState } from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import { motion } from "framer-motion";
import AsideDashboard from "../components/Dashboard/AsideDashboard";
import Footer from "../components/LandingPage/Footer";
import MobileNav from "../components/Dashboard/MobileNav";
import { navOptions } from "../components/Dashboard/AsideDashboard";
const Dashboard = () => {
  const [expanded, setExpanded] = useState(false);
  const { mobileMenuOpen, setMobileMenuOpen } = useOutletContext<{
    mobileMenuOpen: boolean;
    setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  }>();
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#f6f7fb] dark:bg-[#0b1020]">
      <div className="sm:block hidden">
        <AsideDashboard
          expanded={expanded}
          setExpanded={setExpanded}
        />
      </div>

      <motion.main
        animate={{
          left: expanded ? 260 : 72,
          width: expanded ? "calc(100% - 260px)" : "calc(100% - 72px)",
        }}
        transition={{
          duration: 0.3,
          ease: "easeInOut",
        }}
        className="dashboard-main absolute top-0 min-h-full bg-[#f6f7fb] dark:bg-[#0b1020]"
        style={{ width: expanded ? "calc(100% - 260px)" : "calc(100% - 72px)" }}
      >
        <div className="min-h-screen w-full bg-[#f6f7fb] dark:bg-[#0b1020]" style={{ scrollbarWidth: "-moz-initial" }}>
          {mobileMenuOpen ? (
            <MobileNav navItems={navOptions} setMobileMenuOpen={setMobileMenuOpen} />
          ) : <>
          <Outlet />
          <Footer />
          </>}
        </div>
      </motion.main>
    </div>
  );
};

export default Dashboard;
