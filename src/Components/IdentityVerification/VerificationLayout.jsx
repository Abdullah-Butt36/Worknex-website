import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import TrustCenter from "./TrustCenter";
import Aside from "./Aside";

const VerificationLayout = () => {
  return (
    <div className="min-h-screen bg-[#020617] font-inter relative flex flex-col overflow-x-hidden">
      {/* 1. Fixed Navbar */}
      <Navbar />

      <div className="flex flex-1 pt-[72px] w-full max-w-[1600px] mx-auto relative">
        <div className="hidden md:block w-[260px] lg:w-[280px] shrink-0 border-r border-slate-800/10">
          <Sidebar />
        </div>

        <div className="flex flex-1 min-w-0 flex-col lg:flex-row">
          <main className="flex-1 min-w-0 border-r border-slate-800/10">
            <div className="p-4 md:p-6 lg:p-8">
              <TrustCenter />
            </div>
          </main>

          <Aside />
        </div>
      </div>
    </div>
  );
};

export default VerificationLayout;
