import React, { useState } from "react";
import VerificationReviewSidebar from "./VerificationReviewSidebar";
import VerificationReviewHeader from "./VerificationReviewHeader";
import VerificationReviewContent from "./VerificationReviewContent";
import VerificationReviewRightPanel from "./VerificationReviewRightPanel";

const VerificationReviewLayout = () => {
  // Sidebar open/close state for mobile
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="flex h-screen bg-[#060B10] text-slate-300 overflow-hidden font-sans">
      <div className="hidden lg:block shrink-0">
        <VerificationReviewSidebar />
      </div>

      <div
        className={`fixed inset-0 z-[150] lg:hidden transition-all duration-300 ${
          isSidebarOpen ? "visible" : "invisible"
        }`}
      >
        <div
          className={`fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity duration-300 ${
            isSidebarOpen ? "opacity-100" : "opacity-0"
          }`}
          onClick={closeSidebar}
        />

        <div
          className={`fixed inset-y-0 left-0 w-72 transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <VerificationReviewSidebar onClose={closeSidebar} />
        </div>
      </div>

      {/* --- 3. MAIN VIEWPORT --- */}
      <div className="flex-1 flex flex-col min-w-0">
        <VerificationReviewHeader onMenuClick={toggleSidebar} />

        <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden no-scrollbar">
          <main className="flex-1 min-w-0 bg-[#060B10] xl:overflow-y-auto no-scrollbar">
            <VerificationReviewContent />
          </main>

          <aside className="w-full xl:w-[400px] shrink-0 border-t xl:border-t-0 xl:border-l border-white/5 bg-[#0B1219]">
            <VerificationReviewRightPanel />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default VerificationReviewLayout;
