import React, { useState } from "react";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import AdminContent from "./AdminContent";
import { Menu, X } from "lucide-react";

const AdminLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0b111e] text-white font-sans overflow-hidden select-none relative">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[40] lg:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`
        fixed inset-y-0 left-0 z-[50] w-[280px] bg-[#0b111e] border-r border-slate-800/40 
        transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        <div className="lg:hidden absolute top-5 right-5">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="text-slate-400 mt-1.5"
          >
            <X size={23} />
          </button>
        </div>
        <AdminSidebar />
      </aside>

      <div className="flex flex-col flex-1 min-w-0 overflow-hidden relative">
        {/* HEADER AREA */}
        <header className="h-[72px] border-b border-slate-800/40 flex-none bg-[#0b111e]/80 backdrop-blur-md z-20 flex items-center px-4 lg:px-0">
          <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden p-2 mr-2 text-slate-400 hover:bg-slate-800/50 rounded-lg"
          >
            <Menu size={24} />
          </button>

          <div className="flex-1">
            <AdminHeader />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#0b111e]">
          <div className="p-4 md:p-6 lg:p-10 w-full max-w-[1600px] mx-auto">
            <AdminContent />
          </div>
        </main>
      </div>

      {/* Global Scrollbar Hide */}
      <style jsx="true" global="true">{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default AdminLayout;
