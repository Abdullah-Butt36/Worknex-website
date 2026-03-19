import React from "react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";
import {
  Download,
  Zap,
  MoreHorizontal,
  Info,
  Filter,
  Sparkles,
} from "lucide-react";
import { BarChart, Bar, ResponsiveContainer } from "recharts";

// --- DATA CONFIGURATION ---
const barData = (t) => [
  {
    name: t("admin.metrics.ia_usage.week_label", { count: 1 }),
    generados: 40,
    editados: 20,
  },
  {
    name: t("admin.metrics.ia_usage.week_label", { count: 2 }),
    generados: 55,
    editados: 35,
  },
  {
    name: t("admin.metrics.ia_usage.week_label", { count: 3 }),
    generados: 70,
    editados: 40,
  },
  {
    name: t("admin.metrics.ia_usage.week_label", { count: 4 }),
    generados: 85,
    editados: 50,
  },
];

const tableData = [
  {
    id: "#REQ-8291",
    cat_key: "web_dev",
    propuestas: 5,
    tiempo: "0h 45m",
    usoIA: "no_changes",
    estado: "in_progress",
  },
  {
    id: "#REQ-8290",
    cat_key: "design",
    propuestas: 2,
    tiempo: "5h 12m",
    usoIA: "manual",
    estado: "closed",
  },
  {
    id: "#REQ-8289",
    cat_key: "marketing_digital",
    propuestas: 8,
    tiempo: "1h 20m",
    usoIA: "edited_40",
    estado: "completed",
  },
];

const StitchMobileContent = () => {
  const { t } = useTranslation();
  return (
    <div className="space-y-8">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[13.5px] text-slate-500 font-medium mb-1">
            <span>{t("admin.header.home")}</span>
            <span className="text-slate-700">/</span>
            <span className="text-blue-500">
              {t("admin.metrics.operational_health")}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            {t("admin.metrics.operational_health")}
          </h1>
          <p className="text-slate-500 text-sm mt-1 max-w-xl">
            {t("admin.metrics.operational_health_desc")}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block shrink-0">
            <AdminLanguageSelector />
          </div>

          <div className="flex flex-wrap lg:flex-nowrap bg-[#161D26] p-1 rounded-lg border border-white/5">
            {["24H", "7D", "30D"].map((ti) => (
              <button
                key={ti}
                className={`px-4 py-1.5 text-xs font-bold rounded-md transition-all ${ti === "24H" ? "bg-[#1E293B] text-white" : "text-slate-500 hover:text-slate-300"}`}
              >
                {ti}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 bg-[#2563EB] hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg shadow-blue-600/20 active:scale-95">
            <Download size={18} />
            {t("admin.metrics.export")}
          </button>
        </div>
      </div>

      {/* 2. METRICS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title={t("admin.metrics.avg_time_to_prop")}
          value="4h 12m"
          trend="-12%"
          trendUp={false}
          subValue={t("admin.metrics.vs_prev", { value: "4h 45m" })}
          color="#3B82F6"
        />
        <MetricCard
          title={t("admin.metrics.request_prop_ratio")}
          value="84%"
          trend="+5.2%"
          trendUp={true}
          subValue={t("admin.metrics.r_min_props")}
          color="#A855F7"
        />
        <MetricCard
          title={t("admin.metrics.selection_rate")}
          value="22.4%"
          trend={t("admin.metrics.stable")}
          trendUp={null}
          subValue={t("admin.metrics.of_proposals")}
          color="#F59E0B"
        />
        <MetricCard
          title={t("admin.metrics.ia_edition_ratio")}
          value="45%"
          trend={t("admin.metrics.high_edition")}
          trendUp={false}
          subValue={t("admin.metrics.content_edited")}
          color="#EC4899"
        />
      </div>

      {/* 3. GRAPHS SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Progress Funnel */}
        <div className="lg:col-span-2 bg-[#111820] border border-white/5 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-white font-bold">
                {t("admin.metrics.activation_funnel.title")}
              </h3>
              <p className="text-slate-500 text-xs">
                {t("admin.metrics.activation_funnel.desc")}
              </p>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <MoreHorizontal size={20} />
            </button>
          </div>
          <div className="flex items-end justify-between gap-2 h-64 px-4">
            <FunnelStep
              label={t("admin.metrics.activation_funnel.verified_otp")}
              percent="100%"
              height="h-full"
              color="bg-blue-600"
            />
            <FunnelStep
              label={t("admin.metrics.activation_funnel.role_selected")}
              percent="85%"
              height="h-[85%]"
              color="bg-blue-700/80"
            />
            <FunnelStep
              label={t("admin.metrics.activation_funnel.profile_complete")}
              percent="62%"
              height="h-[62%]"
              color="bg-blue-800/60"
            />
            <FunnelStep
              label={t("admin.metrics.activation_funnel.first_action")}
              percent="38%"
              height="h-[38%]"
              color="bg-emerald-500"
            />
          </div>
        </div>

        {/* Right: Bar Chart */}
        <div className="bg-[#111820] border border-white/5 rounded-3xl p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-white font-bold">
                {t("admin.metrics.ia_usage.title")}
              </h3>
              <p className="text-slate-500 text-xs">
                {t("admin.metrics.ia_usage.desc")}
              </p>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <Info size={18} />
            </button>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData(t)}>
                <Bar
                  dataKey="generados"
                  fill="#3B82F6"
                  radius={[4, 4, 0, 0]}
                  barSize={8}
                />
                <Bar
                  dataKey="editados"
                  fill="#EC4899"
                  radius={[4, 4, 0, 0]}
                  barSize={8}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]" />{" "}
              {t("admin.metrics.ia_usage.generated")}
            </div>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 uppercase font-bold tracking-widest">
              <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_8px_rgba(236,72,153,0.5)]" />{" "}
              {t("admin.metrics.ia_usage.edited")}
            </div>
          </div>
        </div>
      </div>

      {/* 4. RESPONSIVE TABLE SECTION */}
      <div className="bg-[#111820] border border-white/5 rounded-3xl overflow-hidden shadow-xl mb-6">
        <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5">
          <h3 className="text-white font-bold text-lg">
            {t("admin.metrics.recent_interaction.title")}
          </h3>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <input
              type="text"
              placeholder={t(
                "admin.metrics.recent_interaction.search_placeholder",
              )}
              className="bg-[#0B1219] border border-white/5 text-slate-400 text-xs rounded-lg py-2 pl-3 pr-8 w-full sm:w-40 focus:outline-none focus:border-blue-500/50 transition-all"
            />
            <button className="bg-[#0B1219] border border-white/5 p-2 rounded-lg text-slate-500 hover:text-white shrink-0 active:scale-95 transition-all">
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* --- DESKTOP TABLE VIEW --- */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#161D26]/50">
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  {t("admin.metrics.table.request_id")}
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  {t("admin.metrics.table.category")}
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest text-center">
                  {t("admin.metrics.table.proposals")}
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  {t("admin.metrics.table.time_1_resp")}
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                  {t("admin.metrics.table.ia_usage")}
                </th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-600 uppercase tracking-widest text-right">
                  {t("admin.metrics.table.status")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {tableData.map((row, i) => (
                <tr
                  key={i}
                  className="hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="px-6 py-4 text-[13px] font-bold text-[#3B82F6] cursor-pointer hover:underline">
                    {row.id}
                  </td>
                  <td className="px-6 py-4 text-[13px] font-medium text-slate-300">
                    {t(
                      `admin.moderation.table.service_categories.${row.cat_key}`,
                    ) ===
                    `admin.moderation.table.service_categories.${row.cat_key}`
                      ? row.cat_key === "marketing_digital"
                        ? "Marketing Digital"
                        : row.cat_key
                      : t(
                          `admin.moderation.table.service_categories.${row.cat_key}`,
                        )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="bg-slate-800 text-white text-[11px] font-bold px-2 py-1 rounded-md">
                      {row.propuestas}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-[13px] font-bold text-emerald-500">
                    {row.tiempo}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-[12px] text-slate-400">
                      <Sparkles
                        size={14}
                        className={
                          row.usoIA.includes("edited")
                            ? "text-pink-500"
                            : "text-slate-600"
                        }
                      />
                      {row.usoIA === "no_changes"
                        ? t("admin.metrics.ia_status.no_changes")
                        : row.usoIA === "manual"
                          ? t("admin.metrics.ia_status.manual")
                          : t("admin.metrics.ia_status.edited", {
                              percent: row.usoIA.split("_")[1],
                            })}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <StatusBadge estado={row.estado} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- MOBILE CARD VIEW --- */}
        <div className="md:hidden divide-y divide-white/5">
          {tableData.map((row, i) => (
            <div
              key={i}
              className="p-5 space-y-4 active:bg-white/[0.01] transition-all"
            >
              <div className="flex justify-between items-start">
                <span className="text-[14px] font-bold text-[#3B82F6]">
                  {row.id}
                </span>
                <StatusBadge estado={row.estado} />
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-2">
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">
                    {t("admin.metrics.table.category")}
                  </p>
                  <p className="text-[13px] font-medium text-slate-300 truncate">
                    {t(
                      `admin.moderation.table.service_categories.${row.cat_key}`,
                    ) ===
                    `admin.moderation.table.service_categories.${row.cat_key}`
                      ? row.cat_key === "marketing_digital"
                        ? "Marketing Digital"
                        : row.cat_key
                      : t(
                          `admin.moderation.table.service_categories.${row.cat_key}`,
                        )}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1 text-right">
                    {t("admin.metrics.table.time_1_resp")}
                  </p>
                  <p className="text-[13px] font-bold text-emerald-500 text-right">
                    {row.tiempo}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">
                    {t("admin.metrics.table.proposals")}
                  </p>
                  <span className="inline-block bg-slate-800 text-white text-[11px] font-bold px-2 py-1 rounded-md mt-1">
                    {row.propuestas}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">
                    {t("admin.metrics.table.ia_usage")}
                  </p>
                  <div className="flex items-center justify-end gap-2 text-[12px] text-slate-400 mt-1">
                    <Sparkles
                      size={14}
                      className={
                        row.usoIA.includes("edited")
                          ? "text-pink-500"
                          : "text-slate-600"
                      }
                    />
                    {row.usoIA === "no_changes"
                      ? t("admin.metrics.ia_status.no_changes")
                      : row.usoIA === "manual"
                        ? t("admin.metrics.ia_status.manual")
                        : t("admin.metrics.ia_status.edited", {
                            percent: row.usoIA.split("_")[1],
                          })}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- HELPER SUB-COMPONENTS ---

const MetricCard = ({ title, value, trend, trendUp, subValue, color }) => (
  <div className="bg-[#111820] border border-white/5 p-5 rounded-3xl hover:border-white/10 transition-all group cursor-default">
    <div className="flex items-start justify-between mb-4">
      <div
        className="p-2 rounded-xl bg-opacity-10"
        style={{ backgroundColor: `${color}20`, color: color }}
      >
        <Zap size={20} className="group-hover:scale-110 transition-transform" />
      </div>
      <div
        className={`px-2 py-1 rounded-lg text-[10px] font-bold ${trendUp === true ? "bg-emerald-500/10 text-emerald-500" : trendUp === false ? "bg-rose-500/10 text-rose-500" : "bg-slate-500/10 text-slate-500"}`}
      >
        {trend}
      </div>
    </div>
    <p className="text-slate-500 text-xs font-medium mb-1">{title}</p>
    <div className="flex items-baseline gap-2">
      <h4 className="text-2xl font-bold text-white">{value}</h4>
      <span className="text-[10px] text-slate-600 font-medium">{subValue}</span>
    </div>
    <div className="mt-4 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: "45%", backgroundColor: color }}
      />
    </div>
  </div>
);

const FunnelStep = ({ label, percent, height, color }) => (
  <div className="flex flex-col items-center gap-3 w-full h-full justify-end group">
    <span className="text-[11px] font-bold text-slate-500 group-hover:text-white transition-colors">
      {percent}
    </span>
    <div
      className={`${color} ${height} w-full rounded-xl transition-all duration-500 hover:brightness-125 shadow-lg group-hover:shadow-white/5`}
    />
    <span className="text-[10px] font-medium text-slate-500 text-center leading-tight min-h-[30px]">
      {label}
    </span>
  </div>
);

const StatusBadge = ({ estado }) => {
  const { t } = useTranslation();
  return (
    <span
      className={`inline-block px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight whitespace-nowrap
      ${
        estado === "in_progress"
          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
          : estado === "closed"
            ? "bg-slate-500/10 text-slate-400 border border-white/5"
            : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
      }
    `}
    >
      {t(`admin.metrics.statuses.${estado}`)}
    </span>
  );
};

export default StitchMobileContent;
