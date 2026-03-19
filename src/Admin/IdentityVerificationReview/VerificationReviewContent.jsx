import React from "react";
import { useTranslation } from "react-i18next";
import {
  Scan,
  UserCheck,
  CheckCircle2,
  History,
  Plus,
  Minus,
  RotateCw,
  Moon,
} from "lucide-react";

const VerificationReviewContent = () => {
  const { t } = useTranslation();
  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1200px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-2">
          <h1 className="text-2xl lg:text-3xl font-bold text-white ">
            {t("admin.verification.review_queue")}{" "}
            <span className="text-white/90">#4029</span>
          </h1>

          <div className="flex flex-wrap items-center gap-3 md:gap-6 text-[10px] lg:text-[11px]  font-semibold">
            <div className="flex gap-2">
              <span className="text-slate-500 text-[13px]">
                {t("admin.verification.time_in_queue")}:
              </span>
              <span className="text-slate-300 mt-1">04:32</span>
            </div>
            <div className="hidden xs:block h-3 w-[1px] bg-white/10" />
            <div className="flex gap-2">
              <span className="text-slate-500 text-[13px]">
                {t("admin.verification.assigned_to")}:
              </span>
              <span className="text-blue-400 mt-1">
                {t("admin.verification.you")}
              </span>
            </div>
            <div className="bg-[#F59E0B]/10 border border-[#F59E0B]/20 text-[#F59E0B] px-3 py-0.5 rounded-lg text-[12px] lg:text-[13px] font-black font-semibold">
              {t("admin.verification.doc_status.pending")}
            </div>
          </div>
        </div>

        {/* Action Controls Group: Centered on mobile */}
        <div className="flex items-center justify-center self-start md:self-auto gap-1 lg:gap-2 bg-[#111820] p-1.5 rounded-2xl border border-white/5 shadow-inner">
          <ControlButton icon={<Plus size={18} />} />
          <ControlButton icon={<Minus size={18} />} />
          <ControlButton icon={<RotateCw size={18} />} />
          <div className="w-[1px] h-4 bg-white/10 mx-1" />
          <ControlButton icon={<Moon size={18} fill="currentColor" />} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <div className="space-y-4">
          <SectionHeader
            icon={<Scan size={18} className="text-blue-500" />}
            title={t("admin.verification.id_front_title")}
            badge={t("admin.verification.high_resolution")}
          />
          <ImageContainer />
        </div>

        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2">
            <div className="flex items-center gap-2 text-white">
              <UserCheck size={18} className="text-blue-500" />
              <h3 className="text-[14px] font-semibold ">
                {t("admin.verification.live_selfie")}
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-500 text-[12px] font-semibold font-black">
              <CheckCircle2 size={14} />{" "}
              {t("admin.verification.life_test_passed")}
            </div>
          </div>
          <div className="relative">
            <ImageContainer />

            <div className="absolute top-4 right-4 sm:top-8 sm:right-8 bg-[#0B1219]/90 backdrop-blur-xl border border-white/10 p-3 sm:p-4 rounded-2xl sm:rounded-3xl text-center shadow-2xl min-w-[80px] sm:min-w-[100px]">
              <p className="text-[8px] sm:text-[10px] font-bold text-slate-500 uppercase mb-0.5 sm:mb-1">
                {t("admin.verification.face_match")}
              </p>
              <h4 className="text-xl sm:text-2xl font-black text-white leading-none">
                98.5%
              </h4>
            </div>
          </div>
        </div>
      </div>

      {/* --- HISTORY SECTION --- */}
      <div className="pt-8 space-y-4">
        <div className="flex items-center gap-2 text-slate-500 px-2 font-bold  text-[14px] tracking-widest">
          <History size={16} /> {t("admin.verification.history_attempts")}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 lg:gap-4">
            <HistoryCircle />
            <HistoryCircle />
          </div>
          <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-[#111820] border-2 border-dashed border-white/10 flex flex-col items-center justify-center text-slate-500 shrink-0">
            <span className="text-xs lg:text-sm font-black">+2</span>
            <span className="text-[8px] lg:text-[9px] font-bold uppercase tracking-tighter">
              {t("admin.verification.previous")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Small Helper Components for Cleanliness ---
const ControlButton = ({ icon }) => (
  <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all">
    {icon}
  </button>
);

const SectionHeader = ({ icon, title, badge }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-2">
    <div className="flex items-center gap-2 text-white">
      {icon}
      <h3 className="text-[15px] font-semibold ">{title}</h3>
    </div>
    <span className="self-start sm:self-auto font-semibold text-[11px] lg:text-[12px] font-black text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-md border border-emerald-500/20">
      {badge}
    </span>
  </div>
);

const ImageContainer = () => (
  <div className="relative aspect-[4/3] sm:aspect-square md:aspect-auto md:h-[400px] lg:h-[480px] bg-[#111820] rounded-[32px] lg:rounded-[48px] border border-white/5 overflow-hidden flex items-center justify-center">
    <div className="w-[75%] h-[75%] rounded-full bg-slate-400/5 border border-white/5 flex items-center justify-center">
      <div className="w-full h-full bg-[#D1D5DB] rounded-full shadow-inner opacity-10" />
    </div>
  </div>
);

const HistoryCircle = () => (
  <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-slate-700 border-4 border-white/5 overflow-hidden shrink-0">
    <div className="w-full h-full bg-slate-500/50" />
  </div>
);

export default VerificationReviewContent;
