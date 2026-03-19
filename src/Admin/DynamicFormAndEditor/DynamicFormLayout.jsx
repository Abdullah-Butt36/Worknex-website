import React, { useState } from "react";
import DynamicFormSidebar from "./DynamicFormSidebar";
import DynamicFormHeader from "./DynamicFormHeader";
import DynamicFormContent from "./DynamicFormContent";

const DynamicFormLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex flex-col h-screen w-full bg-[#0B1219] text-slate-300 overflow-hidden font-sans relative">
      <DynamicFormHeader onMenuClick={() => setIsSidebarOpen(true)} />

      <div className="flex flex-1 overflow-hidden relative">
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden transition-opacity"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        <DynamicFormSidebar
          isOpen={isSidebarOpen}
          setIsOpen={setIsSidebarOpen}
        />

        <main className="flex-1 overflow-y-auto no-scrollbar bg-[#080E14]">
          <style
            dangerouslySetInnerHTML={{
              __html: `.no-scrollbar::-webkit-scrollbar { display: none; }`,
            }}
          />

          <div className="p-4 sm:p-6 md:p-10 lg:p-12 max-w-[1200px] mx-auto w-full min-h-full">
            <DynamicFormContent />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DynamicFormLayout;
