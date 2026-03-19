import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import DocumentLibrary from "./DocumentLibrary";

const PersonalSocumentLayout = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-[#0b111e] text-white flex flex-col font-sans overflow-hidden">
      <div className="z-50 flex-none">
        <Navbar />
      </div>

      <div className="flex flex-1 overflow-hidden">
        <aside className="hidden md:block w-72 border-r border-slate-800/50 bg-[#0b111e] flex-none overflow-y-auto custom-scrollbar transition-all duration-300">
          <Sidebar />
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#0b111e] custom-scrollbar">
          <div className="max-w-[1400px] mx-auto p-6 md:p-12">
            <nav className="flex items-center gap-2 text-[14px] text-slate-500 mb-10 font-medium">
              <span
                onClick={() => navigate("/dashboard-home")}
                className="hover:text-blue-400 cursor-pointer transition-colors"
              >
                {t("personal_doc.breadcrumb.home")}
              </span>
              <span className="text-slate-700">/</span>
              <span
                onClick={() => navigate("/identity-verification")}
                className="hover:text-blue-400 cursor-pointer transition-colors"
              >
                {t("personal_doc.breadcrumb.tools")}
              </span>
              <span className="text-slate-700">/</span>
              <span className="text-slate-300 font-semibold tracking-wide">
                {t("personal_doc.breadcrumb.documents")}
              </span>
            </nav>

            <DocumentLibrary />
          </div>
        </main>
      </div>

      <style jsx="true" global="true">{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 0px;
          display: none;
        }
        .custom-scrollbar {
          -ms-overflow-style: none; /* IE and Edge */
          scrollbar-width: none; /* Firefox */
        }
      `}</style>
    </div>
  );
};

export default PersonalSocumentLayout;
