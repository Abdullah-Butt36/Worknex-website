import React from "react";
import { useTranslation } from "react-i18next";
import {
  Search,
  Calendar,
  ChevronDown,
  CheckCircle2,
  Clock,
  Download,
  ChevronLeft,
  ChevronRight,
  Filter,
  ListFilter,
} from "lucide-react";

const ManagementContent = () => {
  const { t } = useTranslation();
  const users = [
    {
      id: "#839201",
      name: "Alejandro Gómez",
      email: "alejandro.g@example.com",
      type_key: "individual",
      date: new Date(2023, 9, 24),
      time: "14:30 PM",
      kyc_level: 2,
      kyc_type: "full",
      impact_key: "normal",
      status_key: "verified",
      statusColor: "#00E676",
      action_btn_key: "view_docs",
      btnType: "primary",
    },
    {
      id: "#839205",
      name: "Maria Torres",
      email: "m.torres@empresa.com",
      type_key: "company",
      date: new Date(2023, 9, 23),
      time: "09:15 AM",
      kyc_level: 1,
      kyc_type: "basic",
      impact_key: "limited",
      status_key: "pending",
      statusColor: "#EAB308",
      action_btn_key: "review",
      btnType: "secondary",
    },
    {
      id: "#839210",
      name: "Ricardo Vega",
      email: "ricardo.dev@tech.io",
      type_key: "individual",
      date: new Date(2023, 9, 22),
      time: "11:45 AM",
      kyc_level: 0,
      kyc_type: "no_started",
      impact_key: "blocked",
      status_key: "rejected",
      statusColor: "#EF4444",
      action_btn_key: "view_reason",
      btnType: "secondary",
    },
    {
      id: "#839218",
      name: "Lucia Campos",
      email: "l.campos@design.co",
      type_key: "individual",
      date: new Date(2023, 9, 21),
      time: "16:20 PM",
      kyc_level: 2,
      kyc_type: "full",
      impact_key: "normal",
      status_key: "verified",
      statusColor: "#00E676",
      action_btn_key: "view_docs",
      btnType: "primary",
    },
    {
      id: "#839222",
      name: "Roberto Díaz",
      email: "r.diaz@mail.com",
      type_key: "company",
      date: new Date(2023, 9, 20),
      time: "10:00 AM",
      kyc_level: 0,
      kyc_type: "no_started",
      impact_key: "blocked",
      status_key: "incomplete",
      statusColor: "#64748B",
      action_btn_key: "request_docs",
      btnType: "secondary",
    },
  ];

  return (
    <div className="space-y-8 max-w-full overflow-hidden">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
        <div className="space-y-2">
          <h1 className="text-white text-3xl md:text-[34px] font-bold tracking-tight">
            {t("admin.kyc.users_kyc_management")}
          </h1>
          <p className="text-slate-500 text-sm md:text-[15px] max-w-2xl leading-relaxed">
            {t("admin.kyc.management_desc")}
          </p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-[#15202B] hover:bg-[#1E2A37] text-white px-5 py-2.5 rounded-xl border border-white/5 transition-all group shrink-0 shadow-lg active:scale-95">
          <Download
            size={18}
            className="text-slate-400 group-hover:text-white"
          />
          <span className="text-[12px] font-bold tracking-widest uppercase">
            {t("admin.content.export_csv")}
          </span>
        </button>
      </div>

      {/* --- FILTERS BAR (Filtro & Todo Added) --- */}
      <div className="bg-[#111C26]/50 backdrop-blur-sm p-4 rounded-[24px] border border-white/5 flex flex-wrap items-center gap-4 mt-4 overflow-hidden">
        <div className="relative flex-1 min-w-[250px]">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />
          <input
            type="text"
            placeholder={t("admin.kyc.search_placeholder")}
            className="w-full bg-[#0B1219] border border-white/5 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="bg-[#0B1219] border border-white/5 rounded-xl px-4 py-3 flex items-center gap-3 cursor-pointer">
            <Calendar size={16} className="text-slate-500" />
            <span className="text-sm text-slate-300">
              01/10/2023 - 31/10/2023
            </span>
          </div>

          <div className="bg-[#0B1219] border border-white/5 rounded-xl px-4 py-3 flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-all group">
            <Filter
              size={16}
              className="text-slate-500 group-hover:text-blue-500"
            />
            <span className="text-sm text-slate-300 font-bold text-[12px]">
              {t("admin.kyc.filter")}
            </span>
            <ChevronDown size={14} className="text-slate-600" />
          </div>

          <div className="bg-[#0B1219] border border-white/5 rounded-xl px-4 py-3 flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-all group">
            <ListFilter
              size={16}
              className="text-slate-500 group-hover:text-blue-500"
            />
            <span className="text-sm text-slate-300 font-bold  text-[12px]">
              {t("admin.kyc.all")}
            </span>
            <ChevronDown size={14} className="text-slate-600" />
          </div>
        </div>

        <button className="text-blue-500 text-[16px] font-black font-semibold  px-4 hover:text-blue-400 whitespace-nowrap">
          {t("admin.kyc.clear_filters")}
        </button>
      </div>

      {/* --- DATA AREA --- */}
      <div className="bg-[#111C26]/30 border border-white/5 rounded-[28px] shadow-2xl overflow-hidden">
        <div className="hidden lg:block w-full no-scrollbar overflow-x-auto">
          <table className="w-full text-left border-collapse table-auto">
            <thead>
              <tr className="border-b border-white/5 text-[14px] font-black  text-slate-500 bg-white/[0.01]">
                <th className="px-6 py-6 w-[22%]">
                  {t("admin.kyc.users_table.user")}
                </th>
                <th className="px-4 py-6 w-[10%]">
                  {t("admin.kyc.users_table.type")}
                </th>
                <th className="px-4 py-6 w-[12%]">
                  {t("admin.kyc.users_table.registration")}
                </th>
                <th className="px-4 py-6 w-[15%]">
                  {t("admin.kyc.users_table.kyc_level")}
                </th>
                <th className="px-4 py-6 w-[15%]">
                  {t("admin.kyc.users_table.operational_impact")}
                </th>
                <th className="px-4 py-6 w-[12%]">
                  {t("admin.kyc.users_table.status")}
                </th>
                <th className="px-6 py-6 text-center w-[14%]">
                  {t("admin.kyc.users_table.actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((user, idx) => (
                <tr
                  key={idx}
                  className="hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 shrink-0 flex items-center justify-center font-bold text-slate-500 text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-white font-bold text-[13px] truncate">
                          {user.name}
                        </span>
                        <span className="text-slate-500 text-[11px] truncate">
                          {user.id} • {user.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-5 font-bold text-[9px] uppercase tracking-wider text-slate-400">
                    {t(`admin.kyc.user_types.${user.type_key}`)}
                  </td>
                  <td className="px-4 py-5 text-slate-400 text-[11px] leading-tight">
                    {user.date.toLocaleDateString(
                      t("common.language") === "English" ? "en-US" : "es-ES",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                    <br />
                    <span className="text-slate-600 font-medium text-[9px]">
                      {user.time}
                    </span>
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-2 leading-tight">
                      {user.kyc_level === 0 ? (
                        <Clock size={16} className="text-yellow-500" />
                      ) : (
                        <CheckCircle2 size={16} className="text-blue-500" />
                      )}
                      <div className="flex flex-col">
                        <span className="text-white font-bold text-[12px]">
                          {t(`admin.kyc.kyc_levels.level_${user.kyc_level}`)}
                        </span>
                        <span className="text-slate-500 text-[9px]">
                          {t(`admin.kyc.kyc_levels.${user.kyc_type}`)}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-5">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-1.5 h-3 rounded-full shrink-0"
                        style={{ backgroundColor: user.statusColor }}
                      />
                      <span
                        className="text-[12px] font-medium leading-[1.1]"
                        style={{ color: user.statusColor }}
                      >
                        {t(`admin.kyc.impacts.${user.impact_key}`)}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-5">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/30 border border-white/5 shrink-0">
                      <div
                        className="w-1 h-1 rounded-full"
                        style={{ backgroundColor: user.statusColor }}
                      />
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: user.statusColor }}
                      >
                        {t(`admin.kyc.statuses.${user.status_key}`)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <button
                      className={`w-full py-2 rounded-full text-[10px] font-bold transition-all truncate px-2 ${user.btnType === "primary" ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg" : "bg-[#15202B] hover:bg-[#1E2A37] text-slate-400 border border-white/5"}`}
                    >
                      {t(`admin.kyc.action_btns.${user.action_btn_key}`)}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARD VIEW (Custom Responsive Style) */}
        <div className="lg:hidden divide-y divide-white/5">
          {users.map((user, idx) => (
            <div key={idx} className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/5 flex items-center justify-center font-bold text-slate-400">
                    {user.name.charAt(0)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-white font-bold text-sm">
                      {user.name}
                    </span>
                    <span className="text-slate-500 text-[11px]">
                      {user.id}
                    </span>
                  </div>
                </div>
                <div
                  className="px-2.5 py-1 rounded-full bg-black/40 text-[9px] font-bold uppercase"
                  style={{ color: user.statusColor }}
                >
                  {t(`admin.kyc.statuses.${user.status_key}`)}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-[11px] bg-black/20 p-3 rounded-xl">
                <div className="flex flex-col">
                  <span className="text-slate-600 font-bold uppercase text-[9px]">
                    {t("admin.kyc.users_table.registration")}
                  </span>
                  <span className="text-slate-300">
                    {user.date.toLocaleDateString(
                      t("common.language") === "English" ? "en-US" : "es-ES",
                      { day: "numeric", month: "short", year: "numeric" },
                    )}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-slate-600 font-bold uppercase text-[9px]">
                    {t("admin.kyc.users_table.kyc_level")}
                  </span>
                  <span className="text-white font-bold">
                    {t(`admin.kyc.kyc_levels.level_${user.kyc_level}`)}
                  </span>
                </div>
              </div>
              <button
                className={`w-full py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest ${user.btnType === "primary" ? "bg-blue-600 text-white" : "bg-[#15202B] text-slate-400 border border-white/5"}`}
              >
                {t(`admin.kyc.action_btns.${user.action_btn_key}`)}
              </button>
            </div>
          ))}
        </div>

        {/* --- FOOTER --- */}
        <div className="px-8 py-6 border-t border-white/5 flex items-center justify-between bg-black/20">
          <p className="text-slate-500 text-[12px] font-medium hidden sm:block">
            {t("admin.finance.showing")}{" "}
            <span className="text-white font-bold">1-5</span>{" "}
            {t("admin.finance.of")} 1,240 {t("admin.finance.results")}
          </p>
          <div className="flex items-center gap-2 w-full sm:w-auto justify-center sm:justify-end">
            <button className="p-1.5 text-slate-700 hover:text-white">
              <ChevronLeft size={18} />
            </button>
            {[1, 2, 3].map((p) => (
              <button
                key={p}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-[12px] font-black ${p === 1 ? "bg-blue-600 text-white shadow-md" : "text-slate-500 hover:bg-white/5"}`}
              >
                {p}
              </button>
            ))}
            <button className="p-1.5 text-slate-500 hover:text-white">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagementContent;
