import React from "react";
import { useTranslation } from "react-i18next";
import {
  Calendar,
  ChevronDown,
  Filter,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  X,
} from "lucide-react";

const ProjectRequestContent = () => {
  const { t } = useTranslation();
  const tableData = [
    {
      id: "REQ-8492",
      titulo: "Desarrollo E-commerce React",
      user: "Ana Gomez",
      fecha: new Date(2023, 10, 24, 10, 30),
      cat_key: "web_dev",
      riesgo: "high",
      estado: "reported",
    },
    {
      id: "REQ-8493",
      titulo: "Rediseño Landing Page",
      user: "Carlos Ruiz",
      fecha: new Date(2023, 10, 23, 16, 15),
      cat_key: "design",
      riesgo: "low",
      estado: "pending",
    },
    {
      id: "REQ-8494",
      titulo: "App Móvil iOS Finanzas",
      user: "Lucia Mendez",
      fecha: new Date(2023, 9, 12, 9, 0),
      cat_key: "mobile",
      riesgo: "medium",
      estado: "revision",
    },
    {
      id: "REQ-8495",
      titulo: "API Integración Pagos",
      user: "Juan Perez",
      fecha: new Date(2023, 9, 10, 11, 20),
      cat_key: "backend",
      riesgo: "low",
      estado: "approved",
    },
    {
      id: "REQ-8496",
      titulo: "Dashboard Analíticas",
      user: "Sofia Lopez",
      fecha: new Date(2023, 9, 9, 15, 45),
      cat_key: "frontend",
      riesgo: "high",
      estado: "rejected",
    },
  ];

  return (
    <div className="flex flex-col xl:flex-row gap-6">
      <div className="flex-1 min-w-0 space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              {t("admin.moderation.request_moderation")}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {t("admin.moderation.moderation_desc")}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <StatCard
              label={t("admin.moderation.stats.pending")}
              value="24"
              color="text-blue-400"
            />
            <StatCard
              label={t("admin.moderation.stats.reported")}
              value="8"
              color="text-rose-500"
            />
          </div>
        </div>

        {/* Filters Bar  */}
        <div className="flex flex-wrap items-center gap-3 bg-[#111820]/50 p-2.5 rounded-2xl border border-white/5">
          <button className="flex items-center gap-10 bg-[#161D26] border border-white/5 px-4 py-2 rounded-xl text-slate-400 text-[12px] font-bold">
            <span className="flex items-center gap-2">
              {t("admin.moderation.filters.date_range")}
            </span>
            <Calendar size={16} />
          </button>
          <FilterDropdown
            label={t("admin.moderation.filters.category")}
            options={Object.keys(
              t("admin.moderation.table.service_categories", {
                returnObjects: true,
              }),
            ).map((key) =>
              t(`admin.moderation.table.service_categories.${key}`),
            )}
          />
          <FilterDropdown
            label={t("admin.moderation.filters.status")}
            options={[
              t("admin.moderation.statuses.reported"),
              t("admin.moderation.statuses.pending"),
              t("admin.moderation.statuses.approved"),
              t("admin.moderation.statuses.rejected"),
            ]}
          />
          <button className="flex items-center gap-2 text-blue-500 text-[12px] font-bold px-2">
            <Filter size={14} /> {t("admin.moderation.filters.more_filters")}
          </button>
          <button className="ml-auto bg-[#2563EB] hover:bg-blue-700 text-white text-[12px] font-bold px-6 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20">
            <CheckCircle2 size={16} />{" "}
            {t("admin.moderation.filters.batch_actions")}
          </button>
        </div>

        {/* Moderation Table */}
        <div className="bg-[#111820] border border-white/5 rounded-[32px] overflow-hidden">
          {/* DESKTOP TABLE  */}
          <div className="hidden md:block overflow-x-auto no-scrollbar">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#161D26]/40 text-slate-500 border-b border-white/5">
                  <th className="px-6 py-4 text-[12px] font-black font-semibold ">
                    {t("admin.moderation.table.request_id")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold ">
                    {t("admin.moderation.table.service_title")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold ">
                    {t("admin.moderation.table.user_client")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold  text-center">
                    {t("admin.moderation.table.creation_date")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold  ">
                    {t("admin.moderation.table.category")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold  text-center">
                    {t("admin.moderation.table.risk_level")}
                  </th>
                  <th className="px-6 py-4 text-[12px] font-black font-semibold text-right">
                    {t("admin.moderation.table.status")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {tableData.map((row, i) => (
                  <tr
                    key={i}
                    className={`group hover:bg-white/[0.02] transition-colors ${i === 0 ? "bg-blue-500/[0.04]" : ""}`}
                  >
                    <td className="px-6 py-6 text-[13px] font-bold text-slate-400">
                      {row.id}
                    </td>
                    <td className="px-6 py-6">
                      <p className="text-[13px] font-bold text-blue-500 hover:underline max-w-[160px] cursor-pointer leading-tight">
                        {row.titulo}
                      </p>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col items-center gap-1.5">
                        <div className="w-8 h-8 rounded-full bg-slate-200 border border-white/10" />
                        <span className="text-[11px] pl-3 font-medium text-slate-400">
                          {row.user}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6 text-[12px] text-slate-500 text-center font-medium">
                      {row.fecha.toLocaleDateString(
                        t("common.language") === "English" ? "en-US" : "es-ES",
                        {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </td>
                    <td className="px-6 py-6 text-[12px] text-slate-400 font-medium">
                      {t(
                        `admin.moderation.table.service_categories.${row.cat_key}`,
                      )}
                    </td>
                    <td className="px-6 py-6  text-center">
                      <RiesgoBadge nivel={row.riesgo} />
                    </td>
                    <td className="px-6 py-6 text-right">
                      <StatusBadge status={row.estado} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* MOBILE CARDS */}
          <div className="md:hidden divide-y divide-white/5">
            {tableData.map((row, i) => (
              <div
                key={i}
                className={`p-6 space-y-4 ${i === 0 ? "bg-blue-500/[0.04]" : ""}`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[12px] font-bold text-slate-400">
                    {row.id}
                  </span>
                  <StatusBadge status={row.estado} />
                </div>
                <div>
                  <h3 className="text-[14px] font-bold text-blue-500 leading-tight">
                    {row.titulo}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1">
                    {t(
                      `admin.moderation.table.service_categories.${row.cat_key}`,
                    )}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200" />
                    <span className="text-[12px] font-medium text-slate-400">
                      {row.user}
                    </span>
                  </div>
                  <RiesgoBadge nivel={row.riesgo} />
                </div>
                <p className="text-[11px] text-slate-500 text-right">
                  {row.fecha.toLocaleDateString(
                    t("common.language") === "English" ? "en-US" : "es-ES",
                    {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    },
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- RIGHT SIDE: AUDIT SIDEBAR (Stay exactly the same) --- */}
      <aside className="w-full xl:w-[380px] shrink-0">
        <div className="bg-[#111820] border border-white/5 rounded-[32px] p-6 sticky top-6">
          <div className="flex justify-between items-center mb-1">
            <h2 className="text-white font-bold text-lg">
              {t("admin.moderation.audit.title")}
            </h2>
            <X size={20} className="text-slate-500 cursor-pointer" />
          </div>
          <p className="text-slate-600 text-[11px] italic mb-8">
            Ref: REQ-8492
          </p>

          {/* Action Buttons Group */}
          <div className="bg-[#161D26] p-4 rounded-3xl border border-white/5 space-y-4 mb-8">
            <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">
              {t("admin.moderation.audit.moderation_actions")}
            </p>
            <button className="w-full bg-[#10B981] hover:bg-emerald-600 text-white py-3.5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/10">
              <CheckCircle2 size={18} />{" "}
              {t("admin.moderation.audit.approve_request")}
            </button>

            <div className="px-1">
              <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2 ml-1">
                {t("admin.moderation.audit.reject_reason")}
              </p>
              <div className="relative group">
                <textarea
                  placeholder={t("admin.moderation.audit.reject_placeholder")}
                  className="w-full bg-[#0B1219] border border-white/10 rounded-2xl p-4 text-[12px] text-slate-300 min-h-[110px] resize-none focus:outline-none focus:border-rose-500/50 transition-all placeholder:text-slate-700"
                />
                <div className="absolute bottom-3 right-3 opacity-20">
                  <AlertTriangle size={14} className="text-rose-500" />
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {["spam", "fraud", "inappropriate"].map((tagKey) => (
                  <button
                    key={tagKey}
                    className="text-[9px] font-bold text-slate-500 bg-white/5 px-2 py-1 rounded-md hover:bg-rose-500/10 hover:text-rose-500 transition-colors border border-transparent hover:border-rose-500/20"
                  >
                    + {t(`admin.moderation.audit.reason_tags.${tagKey}`)}
                  </button>
                ))}
              </div>
            </div>
            <button className="w-full bg-white/[0.03] hover:bg-white/[0.06] text-rose-500 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 border border-rose-500/20">
              <XCircle size={18} /> {t("admin.moderation.audit.reject_request")}
            </button>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-[7px] before:w-[1.5px] before:bg-white/5 pb-4">
            <TimelinePoint
              title={t("admin.moderation.timeline.status_changed_reported")}
              user="Admin Maria"
              time="10:42 AM"
              subText={t("admin.moderation.timeline.changed_manually_by")}
              desc="El proyecto contiene enlaces sospechosos en la descripción que requieren revisión manual."
              active
            />
            <TimelinePoint
              title={t("admin.moderation.timeline.auto_risk_alert")}
              user="Sistema"
              time="10:30 AM"
              subText={t("admin.moderation.timeline.system_alert_desc")}
              tags={["Spam", "External Links"]}
            />
            <TimelinePoint
              title={t("admin.moderation.timeline.request_created")}
              user="Ana Gomez"
              time="10:30 AM"
              subText={t("admin.moderation.timeline.user_sent_project")}
            />
          </div>

          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-[13px] font-semibold font-black text-slate-500  mb-3">
              {t("admin.moderation.audit.internal_note")}
            </p>
            <textarea
              placeholder={t("admin.moderation.audit.note_placeholder")}
              className="w-full bg-[#0B1219] border border-white/5 rounded-2xl p-4 text-sm text-slate-300 min-h-[100px] focus:outline-none"
            />
            <button className="w-full mt-3 bg-white text-black py-2.5 rounded-xl font-bold text-sm shadow-xl hover:bg-slate-200 transition-colors">
              {t("admin.moderation.audit.save_note")}
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};

// --- SMALL HELPER COMPONENTS (Unchanged) ---
const StatCard = ({ label, value, color }) => (
  <div className="bg-[#111820] border border-white/5 px-6 py-2.5 rounded-2xl flex flex-col items-center min-w-[120px]">
    <span className="text-[13px] font-black text-slate-500 font-semibold">
      {label}
    </span>
    <span className={`text-2xl font-bold ${color}`}>{value}</span>
  </div>
);

const FilterDropdown = ({ label, options }) => (
  <div className="relative group">
    <button className="flex items-center gap-6 bg-[#161D26] border border-white/5 px-4 py-2 rounded-xl text-slate-400 text-[12px] font-bold">
      {label} <ChevronDown size={14} />
    </button>
    <div className="absolute top-full left-0 mt-2 w-44 bg-[#161D26] border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 overflow-hidden">
      {options?.map((opt) => (
        <div
          key={opt}
          className="px-4 py-2.5 text-[11px] text-slate-400 hover:bg-white/5 hover:text-white cursor-pointer border-b border-white/5 last:border-0"
        >
          {opt}
        </div>
      ))}
    </div>
  </div>
);

const RiesgoBadge = ({ nivel }) => {
  const { t } = useTranslation();
  const colors =
    nivel === "high"
      ? "text-rose-500 bg-rose-500/10 border-rose-500/20"
      : nivel === "medium"
        ? "text-amber-500 bg-amber-500/10 border-amber-500/20"
        : "text-emerald-500 bg-emerald-500/10 border-emerald-500/20";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[11px] font-black
        font-semibold border ${colors}`}
    >
      <AlertTriangle size={12} /> {t(`admin.moderation.risks.${nivel}`)}
    </span>
  );
};

const StatusBadge = ({ status }) => {
  const { t } = useTranslation();
  const colors =
    status === "reported"
      ? "bg-rose-500 text-white"
      : status === "pending"
        ? "bg-[#F59E0B] text-white"
        : status === "revision"
          ? "bg-blue-600 text-white"
          : status === "approved"
            ? "bg-emerald-500 text-white"
            : "bg-slate-700 text-slate-400";
  return (
    <span
      className={`px-4 py-1.5 rounded-full text-[11px] font-semibold shadow-sm whitespace-nowrap ${colors}`}
    >
      {t(`admin.moderation.statuses.${status}`)}
    </span>
  );
};

const TimelinePoint = ({ title, user, time, desc, tags, active, subText }) => (
  <div className="relative pl-7">
    <div
      className={`absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-4 border-[#111820] z-10 ${active ? "bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" : "bg-slate-700"}`}
    />
    <div className="flex justify-between items-start mb-0.5">
      <h4 className="text-[13px] font-bold text-white leading-tight">
        {title}
      </h4>
      <span className="text-[10px] text-slate-600 font-medium whitespace-nowrap ml-2">
        {time}
      </span>
    </div>
    <div className="text-[11px] text-slate-500 font-medium leading-tight">
      {subText} <span className="text-blue-400">{user}</span>
    </div>
    {desc && (
      <div className="mt-2.5 p-3.5 bg-[#0B1219] border border-white/5 rounded-xl text-[11px] text-slate-300 leading-relaxed">
        "{desc}"
      </div>
    )}
    {tags && (
      <div className="flex gap-2 mt-2">
        {tags.map((t) => (
          <span
            key={t}
            className="px-2 py-1 rounded-md bg-rose-500/10 text-rose-500 text-[9px] font-black uppercase tracking-wider border border-rose-500/10"
          >
            {t}
          </span>
        ))}
      </div>
    )}
  </div>
);

export default ProjectRequestContent;
