import React, { useState } from "react";
import AdminSidebar3 from "./AdminSidebar3";
import AdminHeader3 from "./AdminHeader3";
import AdminContent3 from "./AdminContent3";

const AdminLayout3 = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#060B13] font-sans antialiased text-slate-300 overflow-hidden">
      <AdminSidebar3 isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader3 setIsOpen={setIsSidebarOpen} />

        <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#060B13] no-scrollbar">
          <div className="max-w-[1600px] mx-auto">
            <AdminContent3 />
          </div>
        </main>
      </div>

      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
      `,
        }}
      />
    </div>
  );
};

export default AdminLayout3;
