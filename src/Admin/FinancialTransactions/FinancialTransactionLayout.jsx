import React, { useState } from "react";
import { Menu } from "lucide-react";
import FinancialTransactionSidebar from "./FinancialTransactionSidebar";
import FinancialTransactionContent from "./FinancialTransactionContent";
import AdminLanguageSelector from "../AdminLanguageSelector";

const FinancialTransactionLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-[#F1F5F9] overflow-hidden">
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] lg:hidden transition-opacity duration-300 ${
          isSidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setIsSidebarOpen(false)}
      />

      <FinancialTransactionSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
        <header className="lg:hidden h-[60px] flex items-center justify-between px-4 shrink-0 z-[70] bg-white shadow-sm border-b border-slate-200">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <Menu size={24} />
          </button>

          <AdminLanguageSelector />
        </header>

        <main className="flex-1 overflow-y-auto overflow-x-hidden relative no-scrollbar">
          <div className="p-4 sm:p-6 lg:p-10 max-w-[1600px] mx-auto w-full">
            <FinancialTransactionContent />
          </div>

          <div className="h-10" />
        </main>
      </div>
    </div>
  );
};

export default FinancialTransactionLayout;
