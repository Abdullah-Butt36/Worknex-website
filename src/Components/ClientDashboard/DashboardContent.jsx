import React from "react";
import {
  Plus,
  MoreHorizontal,
  FileText,
  LayoutGrid,
  Folder,
  ChevronRight,
  Handshake,
  Languages,
  Target,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const DashboardContent = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="flex-1 bg-[#F8FAFC] min-h-screen p-6 md:p-10 lg:ml-[260px]">
      {/* --- HEADER SECTION --- */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-[#111827]">
            {t("dashboard.hello")}, Carlos
          </h2>
          <p className="text-[#64748B] text-[15px] mt-1">
            {t("dashboard.client_ops_desc")}
          </p>
        </div>
        <button
          onClick={() => navigate("/wizard-1")}
          className="bg-[#1D61E7] hover:bg-[#1a56cc] text-white px-7 py-3.5 rounded-full font-bold flex items-center justify-center gap-2 transition-all  active:scale-95"
        >
          <Plus size={20} strokeWidth={3} />
          <span>{t("dashboard.new_service_btn")}</span>
        </button>
      </div>

      {/* --- STATS CARDS GRID --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {[
          {
            title: t("dashboard.stats_active_reqs"),
            count: "04",
            label: t("dashboard.stats_in_review"),
            color: "text-blue-600",
            icon: FileText,
            tagColor: "bg-[#ECFDF5] text-[#10B981]",
          },
          {
            title: t("dashboard.stats_received_props"),
            count: "12",
            label: `3 ${t("dashboard.stats_new")}`,
            color: "text-indigo-500",
            icon: LayoutGrid,
            tagColor: "bg-[#EEF2FF] text-[#6366F1]",
          },
          {
            title: t("dashboard.stats_active_services"),
            count: "02",
            label: t("dashboard.stats_in_progress"),
            color: "text-orange-500",
            icon: Handshake,
            tagColor: "bg-gray-100 text-gray-500",
          },
          {
            title: t("dashboard.stats_documents"),
            count: "05",
            label: `1 ${t("dashboard.stats_pending")}`,
            color: "text-purple-500",
            icon: Folder,
            tagColor: "bg-[#FDF2F9] text-[#D946EF]",
          },
        ].map((card, idx) => (
          <div
            key={idx}
            onClick={() =>
              card.title === t("dashboard.stats_documents") &&
              navigate("/personal-socument")
            }
            className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 ${card.title === t("dashboard.stats_documents") ? "cursor-pointer" : ""}`}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`${card.color} p-0.5`}>
                <card.icon size={22} />
              </div>
              <MoreHorizontal className="text-slate-300 cursor-pointer hover:text-slate-500" />
            </div>
            <p className="text-slate-500 text-[14px] font-bold mb-1">
              {card.title}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-black text-[#111827]">
                {card.count}
              </span>
              <span
                className={`text-[10px] font-extrabold px-2.5 py-1 rounded-md uppercase tracking-wider ${card.tagColor}`}
              >
                {card.label}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* --- TWO COLUMNS SECTION --- */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Left Column: Tus Solicitudes Recientes */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xl font-bold text-[#111827]">
              {t("dashboard.recent_requests")}
            </h3>
            <button className="text-[#1D61E7] font-bold text-sm hover:underline">
              {t("dashboard.view_all")}
            </button>
          </div>

          <div className="space-y-4">
            {/* Card 1 */}
            <div className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-sm group hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-blue-50 text-blue-600 text-[11px] font-bold px-3 py-1 rounded-full uppercase">
                  {t("dashboard.category_web")}
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full"></div>
                  <span className="text-[#10B981] text-[12px] font-bold">
                    {t("dashboard.status_receiving_props")}
                  </span>
                </div>
              </div>
              <h4 className="text-[18px] font-bold text-[#111827] mb-1">
                {t("dashboard.sample_req_title_1")}
              </h4>
              <p className="text-slate-500 text-[14px] mb-6">
                {t("dashboard.sample_req_desc_1")}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-slate-50">
                <span className="text-slate-400 text-[13px] font-medium">
                  {t("dashboard.props_received_count", { count: 8 })}
                </span>
                <button className="flex items-center gap-1 text-[#1D61E7] font-bold text-[14px] group-hover:gap-2 transition-all">
                  {t("dashboard.view_details")} <ArrowRight size={16} />
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-sm group hover:shadow-md transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="bg-purple-50 text-purple-600 text-[11px] font-bold px-3 py-1 rounded-full uppercase">
                  {t("dashboard.category_legal")}
                </span>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  <span className="text-amber-600 text-[12px] font-bold">
                    {t("dashboard.status_open")}
                  </span>
                </div>
              </div>
              <h4 className="text-[18px] font-bold text-[#111827] mb-1">
                {t("dashboard.sample_req_title_2")}
              </h4>
              <p className="text-slate-500 text-[14px] mb-6">
                {t("dashboard.sample_req_desc_2")}
              </p>
              <div className="flex items-center justify-between pt-5 border-t border-slate-50">
                <span className="text-slate-400 text-[13px] font-medium">
                  {t("dashboard.props_received_count", { count: 2 })}
                </span>
                <button className="flex items-center gap-1 text-[#1D61E7] font-bold text-[14px] group-hover:gap-2 transition-all">
                  {t("dashboard.view_details")} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Servicios en Progreso */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xl font-bold text-[#111827]">
              {t("dashboard.services_in_progress")}
            </h3>
            <button className="text-[#1D61E7] font-bold text-sm hover:underline">
              {t("dashboard.view_all")}
            </button>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-10">
            {/* Service 1 */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <Target size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111827] text-[15px]">
                      {t("dashboard.marketing_campaign")} Q4
                    </h4>
                    <p className="text-[13px] text-slate-400 font-medium">
                      {t("dashboard.vendor")}:{" "}
                      <span className="text-slate-700">
                        Agencia Digital 360
                      </span>
                    </p>
                  </div>
                </div>
                <span className="bg-emerald-50 text-emerald-600 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {t("dashboard.status_active")}
                </span>
              </div>

              <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100/50">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight">
                    {t("dashboard.next_milestone")}
                  </p>
                  <span className="text-[12px] text-blue-600 font-bold">
                    12 Oct
                  </span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[14px] font-bold text-slate-700">
                    {t("dashboard.next_milestone_desc_1")}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-600 h-full w-[65%] rounded-full transition-all duration-500"></div>
                </div>
              </div>
            </div>

            {/* Service 2 */}
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
                    <Languages size={22} />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#111827] text-[15px]">
                      {t("dashboard.technical_translation")}
                    </h4>
                    <p className="text-[13px] text-slate-400 font-medium">
                      {t("dashboard.vendor")}:{" "}
                      <span className="text-slate-700">
                        Laura M. Translations
                      </span>
                    </p>
                  </div>
                </div>
                <span className="bg-orange-50 text-orange-600 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider">
                  {t("dashboard.status_review")}
                </span>
              </div>

              <div className="bg-slate-50/70 p-4 rounded-2xl border border-slate-100/50">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight">
                    {t("dashboard.next_milestone")}
                  </p>
                  <span className="text-[12px] text-orange-500 font-bold">
                    {t("dashboard.status_pending")}
                  </span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[14px] font-bold text-slate-700">
                    {t("dashboard.next_milestone_desc_2")}
                  </span>
                </div>
                <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[90%] rounded-full transition-all duration-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardContent;
