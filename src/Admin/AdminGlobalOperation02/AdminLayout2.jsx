import React, { useState } from "react";
import AdminSidebar2 from "./AdminSidebar2";
import AdminHeader2 from "./AdminHeader2";
import AdminContent2 from "./AdminContent2";

const AdminLayout2 = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0B111D] text-slate-300 font-sans antialiased overflow-hidden">
      <AdminSidebar2 isOpen={isSidebarOpen} setIsOpen={setSidebarOpen} />

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <AdminHeader2 setSidebarOpen={setSidebarOpen} />

        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#0B111D]">
          <div className="p-4 md:p-8 lg:p-10 max-w-[1600px] mx-auto w-full">
            <AdminContent2 />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout2;
