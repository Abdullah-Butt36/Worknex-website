import React, { useState } from "react";
import ManagementSidebar from "./ManagementSidebar";
import ManagementHeader from "./ManagementHeader";
import ManagementContent from "./ManagementContent";

const ManagementLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full bg-[#0B1219] text-slate-300 overflow-hidden font-sans">
      <ManagementSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <div className="flex-1 flex flex-col min-w-0 relative">
        <ManagementHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <main
          className="flex-1 overflow-y-auto no-scrollbar"
          style={{ msOverflowStyle: "none", scrollbarWidth: "none" }}
        >
          <style
            dangerouslySetInnerHTML={{
              __html: `
            .no-scrollbar::-webkit-scrollbar { display: none; }
          `,
            }}
          />

          <div className="p-4 md:p-10 max-w-[1600px] mx-auto w-full">
            <ManagementContent />
          </div>
        </main>

        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[55] lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default ManagementLayout;
