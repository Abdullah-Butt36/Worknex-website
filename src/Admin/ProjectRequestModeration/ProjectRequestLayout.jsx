import React, { useState } from "react";
import ProjectRequestSidebar from "./ProjectRequestSidebar";
import ProjectRequestHeader from "./ProjectRequestHeader";
import ProjectRequestContent from "./ProjectRequestContent";

const ProjectRequestLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#0B1219] overflow-hidden font-sans">
      <ProjectRequestSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* 2. MAIN VIEWPORT AREA */}
      <div className="flex-1 flex flex-col min-w-0 relative h-screen overflow-hidden">
        <ProjectRequestHeader setSidebarOpen={setIsSidebarOpen} />

        {/* 3. SCROLLABLE CONTENT AREA */}
        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#0B1219]">
          <div className="max-w-[1700px] mx-auto p-4 md:p-6 lg:p-8">
            <ProjectRequestContent />
          </div>
        </main>
      </div>

      {/* GLOBAL UTILITY STYLES */}
      <style>{`
        /* Hide scrollbars for clean look */
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        /* Custom scrollbar for desktop if needed */
        .custom-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default ProjectRequestLayout;
