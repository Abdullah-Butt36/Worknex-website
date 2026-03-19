import React, { useState } from "react";
import { Menu } from "lucide-react";
import StitchMobileSidebar from "./StitchMobileSidebar";
import StitchMobileContent from "./StitchMobileContent";
import AdminLanguageSelector from "../AdminLanguageSelector";

const StitchMobileLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0B1219] overflow-hidden font-sans">
      <StitchMobileSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex-1 flex flex-col min-w-0 relative h-screen">
        <header className="lg:hidden flex items-center justify-between px-4 py-4 bg-[#0B1219] border-b border-white/5 shrink-0 z-50">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-400 hover:text-white transition-colors bg-white/5 rounded-lg active:scale-95"
          >
            <Menu size={24} />
          </button>

          <AdminLanguageSelector />
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#0B1219]">
          <div className="max-w-[1600px] mx-auto p-5 md:p-8 lg:p-10">
            <StitchMobileContent />
          </div>
        </main>
      </div>

      {/* GLOBAL CSS for No Scrollbars */}
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          
          /* Smooth transition for sidebar and layout */
          .transition-all { transition-property: all; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 300ms; }
        `}
      </style>
    </div>
  );
};

export default StitchMobileLayout;
