import React from "react";
import { ChevronRight, Menu, UserCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";

const VerificationReviewHeader = ({ onMenuClick, onRightPanelClick }) => {
  const { t } = useTranslation();
  return (
    <header className="h-[90px] lg:h-[120px] shrink-0 border-b border-white/5 bg-[#060B10] px-4 lg:px-8 flex flex-col justify-center">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 -ml-2 text-slate-400 hover:text-white transition-colors"
          >
            <Menu size={22} />
          </button>

          <div className="hidden sm:flex items-center gap-2 text-[12px] lg:text-[16px] font-semibold  text-slate-500">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">
              {t("admin.header.home") || "Backoffice"}
            </span>
            <ChevronRight size={14} className="text-slate-700" />
            <span className="text-blue-500 whitespace-nowrap">
              {t("admin.verification.review_queue")}
            </span>
          </div>

          <div className="sm:hidden flex flex-col">
            <span className="text-[12px] font-black font-semibold text-blue-500 ">
              {t("admin.verification.review_queue")}
            </span>
            <span className="text-[10px] text-slate-500 font-semibold uppercase">
              #4029
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3 lg:gap-6">
          <AdminLanguageSelector />

          {/* Live Status Badge */}
          <div className="flex items-center gap-2 lg:gap-2.5 bg-[#111820] border border-white/5 px-3 lg:px-4 py-1.5 rounded-full shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[10px] lg:text-[13px] font-semibold font-black text-emerald-500 ">
              {t("admin.verification.live")}
            </span>
          </div>

          {/* Pending Count  */}
          <div className="hidden md:block text-right">
            <p className="text-[13px] font-semibold text-slate-500 ">
              {t("admin.verification.queue_pending", { count: 15 })}
            </p>
          </div>

          {/* Mobile Profile Trigger  */}
          <button
            onClick={onRightPanelClick}
            className="xl:hidden p-2 bg-blue-600/10 text-blue-500 rounded-xl border border-blue-500/20 hover:bg-blue-600/20 transition-all"
            title={t("admin.verification.user_details_title")}
          >
            <UserCircle2 size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default VerificationReviewHeader;
