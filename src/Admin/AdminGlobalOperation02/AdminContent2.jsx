import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Filter,
  Download,
  Calendar,
  Pause,
  RotateCw,
  Trash2,
  Edit2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
} from "lucide-react";

const noScrollStyle = {
  msOverflowStyle: "none",
  scrollbarWidth: "none",
};

const subscriptionData = [
  {
    id: 1,
    user: "Juan Daniel Perez",
    email: "juan.d.p@empresa.com",
    plan_key: "enterprise",
    price: "$299/mes",
    status_key: "active",
    statusColor: "text-[#4ade80]",
    statusBg: "bg-[#4ade80]/10",
    renewal: new Date(2023, 10, 15),
    method: "Visa •••• 4242",
    history_key: "upgrade_enterprise",
    history_time: "2m",
    initials: "JD",
    avatarBg: "bg-slate-800",
  },
  {
    id: 2,
    user: "Maria Lopez",
    email: "m.lopez@startup.io",
    plan_key: "pro_trial",
    price_key: "expires_in_3_days",
    status_key: "trial",
    statusColor: "text-[#fbbf24]",
    statusBg: "bg-[#fbbf24]/10",
    renewal: new Date(2023, 9, 27),
    method_key: "no_registered",
    history_key: "initial_registration",
    history_time: "11d",
    initials: "ML",
    avatarBg: "bg-slate-700",
  },
  {
    id: 3,
    user: "Carlos Ruiz",
    email: "carlos.r@freelance.net",
    plan_key: "basic",
    price: "-",
    status_key: "cancelled",
    statusColor: "text-[#f87171]",
    statusBg: "bg-[#f87171]/10",
    renewal_key: "ended_on",
    renewal_date: "10 Oct",
    renewalColor: "text-slate-500",
    method: "Mastercard •••• 8812",
    history_key: "voluntary_cancellation",
    initials: "CR",
    avatarBg: "bg-slate-600",
  },
  {
    id: 4,
    user: "Tech Corp Inc.",
    email: "billing@techcorp.com",
    plan_key: "pro",
    price: "$99/mes",
    status_key: "pending_payment",
    statusColor: "text-[#fb923c]",
    statusBg: "bg-[#fb923c]/20",
    renewal_key: "expired_yesterday",
    renewalColor: "text-[#f87171]",
    method: "Visa •••• 1102",
    history_key: "collection_failure",
    history_count: 2,
    initials: "TC",
    avatarBg: "bg-[#ea580c]",
  },
  {
    id: 5,
    user: "Ana Garcia",
    email: "ana.garcia@design.co",
    plan_key: "basic",
    price: "$29/mes",
    status_key: "active",
    statusColor: "text-[#4ade80]",
    statusBg: "bg-[#4ade80]/10",
    renewal: new Date(2023, 10, 2),
    method: "Pay Pal",
    history_key: "downgrade_pro",
    initials: "AG",
    avatarBg: "bg-[#0891b2]",
  },
  {
    id: 6,
    user: "Luis Martinez",
    email: "lmartinez@dev.io",
    plan_key: "pro",
    price: "$99/mes",
    status_key: "active",
    statusColor: "text-[#4ade80]",
    statusBg: "bg-[#4ade80]/10",
    renewal: new Date(2023, 10, 22),
    method: "Amex •••• 9001",
    history_key: "no_recent_changes",
    initials: "LM",
    avatarBg: "bg-[#059669]",
  },
];

const AdminContent2 = () => {
  const { t } = useTranslation();
  const daysShort = t("common.days_short", { returnObjects: true }) || [
    "D",
    "L",
    "M",
    "M",
    "J",
    "V",
    "S",
  ];
  // --- CALENDAR LOGIC START ---
  const [selectedDate, setSelectedDate] = useState(null);
  const [viewDate, setViewDate] = useState(new Date());
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handleDateClick = (day) => {
    setSelectedDate(new Date(viewDate.getFullYear(), viewDate.getMonth(), day));
    setIsCalendarOpen(false);
  };

  const renderDays = () => {
    const totalDays = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const firstDay = firstDayOfMonth(
      viewDate.getFullYear(),
      viewDate.getMonth(),
    );
    const days = [];
    for (let i = 0; i < firstDay; i++)
      days.push(<div key={`empty-${i}`} className="h-7 w-7" />);
    for (let d = 1; d <= totalDays; d++) {
      const isSelected =
        selectedDate?.getDate() === d &&
        selectedDate?.getMonth() === viewDate.getMonth();
      days.push(
        <button
          key={d}
          onClick={() => handleDateClick(d)}
          className={`h-7 w-7 text-[10px] font-bold rounded-lg transition-all ${isSelected ? "bg-[#1D61E7] text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
        >
          {d}
        </button>,
      );
    }
    return days;
  };
  // --- CALENDAR LOGIC END ---

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10 px-4 md:px-0">
      {/* 1. HEADER & TOP STATS */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            {t("admin.content.subscription_management")}
          </h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">
            {t("admin.content.subscription_management_desc")}
          </p>
        </div>

        <div className="flex flex-wrap  items-center gap-4 bg-[#111827]/80 border border-slate-800/40 p-2.5 rounded-2xl backdrop-blur-md">
          <StatChip
            label={t("admin.content.active")}
            count="12,405"
            color="bg-[#4ade80]"
          />
          <StatChip
            label={t("admin.content.trial")}
            count="850"
            color="bg-[#fbbf24]"
          />
          <StatChip
            label={t("admin.content.cancelled")}
            count="320"
            color="bg-[#f87171]"
          />
          <button className="flex items-center gap-2 bg-[#1f2937] hover:bg-slate-700 font-semibold text-white text-[14px] font-black px-4 py-2.5 rounded-xl transition-all ml-2  shadow-lg">
            <Download size={14} /> {t("admin.content.export_csv")}
          </button>
        </div>
      </div>

      {/* 2. PIXEL-PERFECT FILTERS */}
      <div className="bg-[#111827] border border-slate-800/50 rounded-[32px] p-8 shadow-2xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-10 items-end">
          <FilterPill
            label={t("admin.content.plan_type")}
            options={[
              t("admin.content.enterprise"),
              t("admin.content.pro_trial"),
              t("admin.content.basic"),
              t("admin.content.pro"),
            ]}
            placeholder={t("admin.content.select_plan")}
          />
          <FilterPill
            label={t("admin.content.status")}
            options={[
              t("admin.content.active"),
              t("admin.content.trial"),
              t("admin.content.cancelled"),
              t("admin.content.pending_payment"),
            ]}
            placeholder={t("admin.content.select_status")}
          />

          {/* INTERACTIVE CALENDAR FILTER */}
          <div className="flex flex-col relative" ref={calendarRef}>
            <label className="text-[15px] font-semibold font-black text-slate-500 ml-1 ">
              {t("admin.content.next_renewal")}
            </label>
            <div
              onClick={() => setIsCalendarOpen(!isCalendarOpen)}
              className="relative group mt-3 bg-[#0b111d] border border-slate-800/80 rounded-[20px] px-6 py-2.5 text-sm text-slate-400 font-semibold outline-none transition-all cursor-pointer flex justify-between items-center"
            >
              <span className={selectedDate ? "text-white" : "text-slate-500"}>
                {selectedDate
                  ? selectedDate.toLocaleDateString(
                      t("common.language") === "English" ? "en-US" : "es-ES",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )
                  : t("admin.content.select_date")}
              </span>
              <Calendar size={16} className="text-slate-600" />
            </div>

            {isCalendarOpen && (
              <div className="absolute top-[100%] mt-2 left-0 w-full bg-[#0b111d] border border-slate-800 rounded-2xl p-4 z-50 shadow-3xl animate-in fade-in zoom-in-95">
                <div className="flex justify-between items-center mb-4 px-1">
                  <button
                    onClick={() =>
                      setViewDate(
                        new Date(
                          viewDate.getFullYear(),
                          viewDate.getMonth() - 1,
                          1,
                        ),
                      )
                    }
                    className="text-slate-500"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <span className="text-[10px] font-black text-white uppercase italic tracking-widest">
                    {viewDate.toLocaleDateString(
                      t("common.language") === "English" ? "en-US" : "es-ES",
                      {
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </span>
                  <button
                    onClick={() =>
                      setViewDate(
                        new Date(
                          viewDate.getFullYear(),
                          viewDate.getMonth() + 1,
                          1,
                        ),
                      )
                    }
                    className="text-slate-500"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-1 text-center mb-2">
                  {daysShort.map((d) => (
                    <div
                      key={d}
                      className="text-[9px] font-black text-slate-600"
                    >
                      {d}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
              </div>
            )}
          </div>

          <button className="bg-[#1d61e7] hover:bg-[#256cf5] text-white flex items-center justify-center gap-3 h-[48px] rounded-full shadow-lg shadow-blue-900/40 transition-all active:scale-95 font-black  text-[15px] font-semibold">
            <Filter size={18} /> {t("admin.content.apply_filters")}
          </button>
        </div>
      </div>

      {/* 3. TABLE SECTION */}
      <div className="bg-[#111827] border border-slate-800/50 rounded-[32px] overflow-hidden shadow-2xl">
        <div className="hidden lg:block overflow-x-auto" style={noScrollStyle}>
          <table className="w-full text-left border-collapse table-auto">
            <thead className="bg-[#0b111d]/50 border-b border-slate-800/50 text-[14px] text-slate-500 font-black ">
              <tr>
                <th className="px-6 py-6 min-w-[200px]">
                  {t("admin.content.user")}
                </th>
                <th className="px-6 py-6">{t("admin.content.plan_type")}</th>
                <th className="px-6 py-6">{t("admin.content.status")}</th>
                <th className="px-6 py-6">{t("admin.content.next_renewal")}</th>
                <th className="px-6 py-6">
                  {t("admin.content.payment_method")}
                </th>
                <th className="px-6 py-6">
                  {t("admin.content.change_history")}
                </th>
                <th className="px-6 py-6 text-right">
                  {t("admin.content.actions")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {subscriptionData.map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-white/[0.02] transition-colors group"
                >
                  <td className="px-6 py-6 flex items-center gap-3">
                    <div
                      className={`w-9 h-9 rounded-full ${row.avatarBg} flex-shrink-0 flex items-center justify-center text-[10px] font-black text-white`}
                    >
                      {row.initials}
                    </div>
                    <div className="truncate">
                      <p className="text-[13px] font-bold text-white truncate">
                        {row.user}
                      </p>
                      <p className="text-[11px] text-slate-500 italic truncate">
                        {row.email}
                      </p>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <p className="text-[13px] font-bold text-slate-200">
                      {t(`admin.content.${row.plan_key}`)}
                    </p>
                    <p className="text-[11px] text-slate-600 font-bold">
                      {row.price_key
                        ? t(`${row.price_key}`)
                        : row.price
                          ? t("admin.content.price_monthly", {
                              amount: row.price.replace(/[^0-9]/g, ""),
                            })
                          : "-"}
                    </p>
                  </td>
                  <td className="px-6 py-6">
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${row.statusBg} text-[11px] font-black font-semibold ${row.statusColor}`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${row.statusColor.replace("text-", "bg-")} shadow-[0_0_8px_currentColor]`}
                      ></span>
                      {t(`admin.content.${row.status_key}`)}
                    </span>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 text-[12px] font-bold">
                      {!row.renewal_key && (
                        <Calendar size={13} className="text-slate-600" />
                      )}
                      <span className={row.renewalColor || "text-slate-400"}>
                        {row.renewal_key
                          ? t(`admin.content.${row.renewal_key}`, {
                              date: row.renewal_date,
                            })
                          : row.renewal?.toLocaleDateString(
                              t("common.language") === "English"
                                ? "en-US"
                                : "es-ES",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                              },
                            )}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex items-center gap-2 text-[11px] text-slate-500 font-bold uppercase whitespace-nowrap">
                      {row.method !== "no_registered" && (
                        <CreditCard size={13} />
                      )}
                      {row.method === "no_registered"
                        ? t("no_registered")
                        : row.method}
                    </div>
                  </td>
                  <td className="px-6 py-6 text-[11px] text-slate-500 leading-snug italic max-w-[180px]">
                    {t(`history_logs.${row.history_key}`, {
                      plan: t(`admin.content.${row.plan_key}`),
                      time: row.history_time,
                      count: row.history_count,
                    })}
                  </td>
                  <td className="px-6 py-6 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <ActionIcon icon={<Pause size={13} />} />
                      <ActionIcon icon={<RotateCw size={13} />} />
                      <ActionIcon icon={<Edit2 size={13} />} />
                      <ActionIcon
                        icon={<Trash2 size={13} />}
                        variant="danger"
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE CARDS (ENHANCED WITH GAPS AND SEPARATORS) */}
        <div className="lg:hidden p-4 space-y-4 bg-[#0b111d]/40">
          {subscriptionData.map((row) => (
            <div
              key={row.id}
              className="bg-[#111827] border border-slate-800/60 rounded-2xl overflow-hidden shadow-lg"
            >
              {/* Card Header: User Info */}
              <div className="p-5 flex justify-between items-start border-b border-slate-800/40 bg-[#1a2333]/20">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-11 h-11 rounded-full ${row.avatarBg} flex items-center justify-center text-xs font-black text-white`}
                  >
                    {row.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">
                      {row.user}
                    </h4>
                    <p className="text-xs text-slate-500 italic truncate max-w-[140px]">
                      {row.email}
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full ${row.statusBg} ${row.statusColor} text-[9px] font-black uppercase tracking-tighter`}
                >
                  {t(`admin.content.${row.status_key}`)}
                </span>
              </div>

              {/* Card Body: Plan & Renewal Info with Separator */}
              <div className="p-5 grid grid-cols-2 gap-4 border-b border-slate-800/20">
                <div className="border-r border-slate-800/30 pr-2">
                  <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest">
                    {t("admin.content.plan")}
                  </p>
                  <p className="text-sm font-bold text-slate-200 mt-1">
                    {t(`admin.content.${row.plan_key}`)}
                  </p>
                  <p className="text-[11px] text-slate-500 font-bold italic">
                    {row.price_key
                      ? t(`${row.price_key}`)
                      : row.price
                        ? t("admin.content.price_monthly", {
                            amount: row.price.replace(/[^0-9]/g, ""),
                          })
                        : "-"}
                  </p>
                </div>
                <div className="pl-2">
                  <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest">
                    {t("admin.content.renewal")}
                  </p>
                  <p
                    className={`text-sm font-bold mt-1 italic ${row.renewalColor || "text-slate-400"}`}
                  >
                    {row.renewal_key
                      ? t(`admin.content.${row.renewal_key}`, {
                          date: row.renewal_date,
                        })
                      : row.renewal?.toLocaleDateString(
                          t("common.language") === "English"
                            ? "en-US"
                            : "es-ES",
                          { day: "2-digit", month: "short", year: "numeric" },
                        )}
                  </p>
                </div>
              </div>

              {/* Card Footer: Method & History */}
              <div className="p-5 bg-slate-900/10 border-b border-slate-800/20">
                <p className="text-[10px] text-slate-600 uppercase font-black tracking-widest mb-1">
                  {t("admin.content.method_history")}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-slate-400 font-bold mb-2">
                  {row.method !== "no_registered" && (
                    <CreditCard size={12} className="text-blue-500" />
                  )}
                  {row.method === "no_registered"
                    ? t("admin.content.no_registered")
                    : row.method}
                </div>
                <p className="text-[11px] text-slate-500 italic leading-relaxed">
                  {t(`history_logs.${row.history_key}`, {
                    plan: t(`admin.content.${row.plan_key}`),
                    time: row.history_time,
                    count: row.history_count,
                  })}
                </p>
              </div>

              {/* Actions Row */}
              <div className="p-4 flex items-center justify-between bg-[#1a2333]/10">
                <div className="flex gap-1.5">
                  <ActionIcon icon={<Pause size={15} />} />
                  <ActionIcon icon={<Edit2 size={15} />} />
                  <ActionIcon icon={<Trash2 size={15} />} variant="danger" />
                </div>
                <ActionIcon icon={<RotateCw size={15} />} />
              </div>
            </div>
          ))}
        </div>

        {/* 4. PAGINATION */}
        <div className="p-8 border-t border-slate-800/30 flex flex-col md:flex-row justify-between items-center bg-[#0b111d]/20 gap-6">
          <p className="text-[12px] text-slate-500 font-bold">
            {t("admin.content.showing")} <span className="text-white">1-6</span>{" "}
            {t("admin.content.of")} <span className="text-white">12,405</span>{" "}
            {t("admin.content.results")}
          </p>
          <div className="flex items-center gap-2">
            <button className="p-2 text-slate-600 hover:text-white transition-colors">
              <ChevronLeft size={18} />
            </button>
            <PageBtn label="1" active />
            <PageBtn label="2" />
            <PageBtn label="3" />
            <span className="text-slate-700 px-1 font-black">..</span>
            <PageBtn label="24" />
            <button className="p-2 text-slate-600 hover:text-white transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `,
        }}
      />
    </div>
  );
};

// --- MINI HELPERS ---
const StatChip = ({ label, count, color }) => (
  <div className="flex items-center gap-2 px-2">
    <div
      className={`w-1.5 h-1.5 rounded-full ${color} shadow-[0_0_6px_currentColor]`}
    ></div>
    <span className="text-[15px] font-semibold text-slate-500 ">{label}:</span>
    <span className="text-[13px] font-black text-white ">{count}</span>
  </div>
);

const FilterPill = ({ label, options, placeholder }) => (
  <div className="flex flex-col">
    <label className="text-[15px] font-semibold font-black text-slate-500 ml-1 ">
      {label}
    </label>
    <div className="relative group mt-3">
      <select className="w-full bg-[#d1d5db] border-none rounded-full px-6 py-2.5 text-[13px] font-bold text-[#1f2937] font-black appearance-none cursor-pointer outline-none transition-all">
        <option value="">{placeholder}</option>
        {options.map((opt, i) => (
          <option key={i} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-600 pointer-events-none"
      />
    </div>
  </div>
);

const ActionIcon = ({ icon, variant }) => (
  <button
    className={`p-2 rounded-xl transition-all border border-transparent ${variant === "danger" ? "text-red-500 hover:bg-red-500/15" : "text-slate-500 hover:bg-slate-800 hover:text-[#1d61e7]"}`}
  >
    {icon}
  </button>
);

const PageBtn = ({ label, active }) => (
  <button
    className={`w-10 h-10 rounded-full text-[12px] font-black transition-all ${active ? "bg-[#1d61e7] text-white shadow-lg shadow-blue-900/40" : "text-slate-500 hover:bg-slate-800 hover:text-white"}`}
  >
    {label}
  </button>
);

export default AdminContent2;
