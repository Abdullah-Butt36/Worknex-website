import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { 
  TrendingUp, Users, UserPlus, Zap, MoreVertical, Calendar, 
  Bell, ChevronLeft, ChevronRight 
} from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip } from "recharts";

// --- MOCK DATA ---
const mrrData = [
  { name: "jan", val: 320 }, { name: "feb", val: 380 }, { name: "mar", val: 420 },
  { name: "apr", val: 450 }, { name: "may", val: 510 }, { name: "jun", val: 580 },
  { name: "jul", val: 620 }, { name: "aug", val: 610 }, { name: "sep", val: 680 },
  { name: "oct", val: 750 }
];

const ingresosData = [{ val: 10 }, { val: 25 }, { val: 20 }, { val: 45 }, { val: 60 }, { val: 75 }];

const alertsData = [
  { id: "failed_payment", time: "12m", titleColor: "text-[#FF5C5C]", hasButton: true },
  { id: "rejected_renewal", time: "45m", titleColor: "text-[#FF9F58]", hasButton: false },
  { id: "blocked_verification", time: "2h", titleColor: "text-[#FFD658]", hasButton: false },
  { id: "churn_anomaly", time: "4h", titleColor: "text-[#5CB1FF]", hasButton: false },
];

const tableData = [
  { id: "#INV-2023-001", name: "Empresa Global S.A.", plan_key: "enterprise_annual", date: new Date(2023, 9, 24), amount: "$4,500.00", status_key: "paid", dotColor: "bg-green-500" },
  { id: "#INV-2023-002", name: "Tech Solutions Ltd", plan_key: "business_monthly", date: new Date(2023, 9, 24), amount: "$250.00", status_key: "processing", dotColor: "bg-yellow-500" },
  { id: "#INV-2023-003", name: "Studio Creativo", plan_key: "pro_monthly", date: new Date(2023, 9, 23), amount: "$85.00", status_key: "paid", dotColor: "bg-green-500" },
  { id: "#INV-2023-004", name: "Consultores X", plan_key: "business_annual", date: new Date(2023, 9, 23), amount: "$2,400.00", status_key: "rejected", dotColor: "bg-red-500" },
];

const AdminContent = () => {
  const { t } = useTranslation();
  // --- CALENDAR LOGIC START ---
  const [selectedDate, setSelectedDate] = useState(new Date());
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
    const firstDay = firstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
    const days = [];
    for (let i = 0; i < firstDay; i++) days.push(<div key={`empty-${i}`} className="h-7 w-7" />);
    for (let d = 1; d <= totalDays; d++) {
      const isSelected = selectedDate.getDate() === d && selectedDate.getMonth() === viewDate.getMonth();
      days.push(
        <button key={d} onClick={() => handleDateClick(d)}
          className={`h-7 w-7 text-[10px] font-bold rounded-lg transition-all ${isSelected ? "bg-[#1D61E7] text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
          {d}
        </button>
      );
    }
    return days;
  };
  // --- CALENDAR LOGIC END ---

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pb-10">
      
      {/* 1. HEADER WITH INTERACTIVE CALENDAR */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 px-2 md:px-0">
        <div>
          <h1 className="text-[28px] md:text-[30px] font-bold text-white tracking-tight">{t("admin.content.business_panel")}</h1>
          <p className="text-slate-500 text-sm mt-1 font-medium">{t("admin.content.business_panel_desc")}</p>
        </div>
        
        <div className="relative w-full lg:w-auto" ref={calendarRef}>
          <button 
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            className="flex items-center justify-center gap-2 bg-[#1a2333] border border-slate-800/60 px-4 py-2.5 rounded-xl text-sm font-medium text-slate-300 w-full lg:w-auto transition-all active:scale-95"
          >
            <Calendar size={16} className="text-[#1D61E7]" /> 
            {selectedDate.toLocaleDateString(t("common.language") === "English" ? 'en-US' : 'es-ES', { day: '2-digit', month: 'short', year: 'numeric' })} - {t("admin.content.today")}
          </button>

          {isCalendarOpen && (
            <div className="absolute top-full mt-2 right-0 w-full sm:w-[260px] bg-[#0b111d] border border-slate-800 rounded-2xl p-4 z-50 shadow-3xl animate-in fade-in zoom-in-95">
              <div className="flex justify-between items-center mb-4 px-1">
                <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))} className="text-slate-500"><ChevronLeft size={16}/></button>
                <span className="text-[10px] font-black text-white uppercase italic tracking-widest">{viewDate.toLocaleDateString(t("common.language") === "English" ? 'en-US' : 'es-ES', { month: 'short', year: 'numeric' })}</span>
                <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))} className="text-slate-500"><ChevronRight size={16}/></button>
              </div>
              <div className="grid grid-cols-7 gap-1 text-center mb-2">{['D','L','M','M','J','V','S'].map(d=><div key={d} className="text-[9px] font-black text-slate-600">{d}</div>)}</div>
              <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
            </div>
          )}
        </div>
      </div>

      {/* 2. STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard title={t("admin.content.mrr_actual")} value="$845,200" trend="+6.5%" sub={t("admin.content.vs_prev_month")} icon={<TrendingUp size={18}/>} color="text-green-400" />
        <StatCard title={t("admin.content.active_subs")} value="32,150" trend="+4.2%" sub={t("admin.content.growth")} icon={<Users size={18}/>} color="text-blue-400"  /> 
        <StatCard title={t("admin.content.new_registers")} value="892" trend="+12%" sub={t("admin.content.this_week")} icon={<UserPlus size={18}/>} color="text-purple-400" />
        <StatCard title={t("admin.content.monthly_churn")} value="1.8%" trend="-0.2%" sub={t("admin.content.improvement")} icon={<Zap size={18}/>} color="text-orange-400" />
      </div>

      {/* 3. MAIN SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#111827] border border-slate-800/50 rounded-[28px] p-6 md:p-8">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-slate-400 text-sm font-medium">{t("admin.content.mrr_growth")}</p>
                <div className="flex items-center gap-3 mt-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">$845,200</h3>
                  <span className="text-green-500 text-sm font-bold bg-green-500/10 px-2 py-0.5 rounded">+6.5%</span>
                </div>
              </div>
              <button className="text-[#1D61E7] text-[13px] font-semibold hover:underline">{t("admin.content.view_report")}</button>
            </div>
            <div className="h-[280px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mrrData}>
                  <defs>
                    <linearGradient id="colorMrr" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1D61E7" stopOpacity={0.25}/><stop offset="95%" stopColor="#1D61E7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 11}} dy={15} tickFormatter={(val) => t(`admin.content.months.${val}`)} />
                  <Tooltip contentStyle={{ backgroundColor: '#111827', borderColor: '#1e293b', color: '#fff' }} labelFormatter={(val) => t(`admin.content.months.${val}`)} />
                  <Area type="monotone" dataKey="val" stroke="#1D61E7" strokeWidth={3} fill="url(#colorMrr)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#111827] border border-slate-800/50 rounded-[28px] p-6">
              <p className="text-slate-400 text-[13px] font-medium tracking-tight">{t("admin.content.net_income")}</p>
              <h3 className="text-[28px] font-bold text-white mt-1">$1,150,420</h3>
              <div className="h-[80px] w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={ingresosData}><Area type="monotone" dataKey="val" stroke="#22c55e" strokeWidth={2.5} fill="transparent" /></AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div className="bg-[#111827] border border-slate-800/50 rounded-[28px] p-6">
              <p className="text-slate-400 text-[13px] font-medium mb-6">{t("admin.content.system_status")}</p>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_#22c55e]"></div>
                <span className="text-lg font-bold text-white">{t("admin.content.operational")}</span>
              </div>
              <div className="space-y-4">
                <SystemBar label={t("admin.content.api_latency")} value="24ms" progress="30%" color="bg-green-500" />
                <SystemBar label={t("admin.content.db_usage")} value="42%" progress="42%" color="bg-blue-500" />
              </div>
            </div>
          </div>
        </div>

        {/* ALERTS SECTION */}
        <div className="lg:col-span-4">
          <div className="bg-[#111827] border border-slate-800/50 rounded-[28px] p-6 flex flex-col h-full shadow-2xl">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-red-500/10 rounded-xl"><Bell size={22} className="text-[#E65C5C] fill-[#E65C5C]/20" /></div>
                <h3 className="text-xl font-bold text-white leading-tight" dangerouslySetInnerHTML={{__html: t("admin.content.operational_alerts")}}></h3>
              </div>
              <span className="bg-[#E65C5C] text-white text-[12px] font-semibold font-black px-3 py-1 rounded-full  shadow-lg shadow-red-900/20">{t("admin.content.new_alerts")}</span>
            </div>
            <div className="space-y-4 flex-1">
              {alertsData.map((alert, idx) => (
                <div key={idx} className="p-5 rounded-[24px] bg-[#1a2333]/40 border border-slate-800/40 hover:border-slate-700 transition-all cursor-pointer">
                  <div className="flex justify-between items-center mb-1.5">
                    <h4 className={`text-[15px] font-bold ${alert.titleColor}`}>{t(`admin.content.alerts.${alert.id}.title`)}</h4>
                    <span className="text-[11px] text-slate-600 font-semibold">
                      {alert.time.includes("h") 
                        ? t("admin.content.time_labels.h_ago", { count: alert.time.replace("h", "") }) 
                        : t("admin.content.time_labels.min_ago", { count: alert.time.replace("m", "") })}
                    </span>
                  </div>
                  <p className="text-[12px] text-slate-400 leading-relaxed font-medium mb-1">{t(`admin.content.alerts.${alert.id}.desc`)}</p>
                  {alert.hasButton && (
                    <button className="mt-4 w-full md:w-auto px-5 py-2.5 bg-[#E65C5C] hover:bg-red-600 text-white text-[13px] font-semibold font-black rounded-xl transition-all shadow-lg shadow-red-900/30 ">
                      {t("admin.content.retry_batch")}
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button className="mt-8 text-slate-500 text-[15px] font-semibold   hover:text-white transition-colors text-center">
              {t("admin.content.view_alert_history")}
            </button>
          </div>
        </div>
      </div>

      {/* 4. TRANSACTIONS SECTION */}
      <div className="bg-[#111827] border border-slate-800/50 rounded-[32px] overflow-hidden shadow-2xl mt-8 flex flex-col">
        <div className="p-8 flex justify-between items-center border-b border-slate-800/30">
          <h3 className="text-xl font-bold text-white tracking-tight">{t("admin.content.recent_subs")}</h3>
          <div className="hidden md:flex gap-6 text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <button className="hover:text-white transition-colors">{t("admin.content.filter")}</button>
            <button className="hover:text-white transition-colors">{t("admin.content.export_csv")}</button>
          </div>
        </div>

        {/* DESKTOP VIEW */}
        <div className="hidden md:block">
          <table className="w-full text-left">
            <thead className="bg-[#0f172a] text-[14px] text-slate-500 font-black ">
              <tr>
                <th className="px-8 py-5">{t("admin.content.invoice_id")}</th>
                <th className="px-8 py-5">{t("admin.content.client")}</th>
                <th className="px-8 py-5">{t("admin.content.plan")}</th>
                <th className="px-8 py-5">{t("admin.content.charge_date")}</th>
                <th className="px-8 py-5">{t("admin.content.amount")}</th>
                <th className="px-8 py-5">{t("admin.content.status")}</th>
                <th className="px-8 py-5 text-right">{t("admin.content.action")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {tableData.map((row, i) => <TableRow key={i} {...row} t={t} />)}
            </tbody>
          </table>
        </div>

        {/* MOBILE VIEW (UPDATED WITH GAPS AND SEPARATORS) */}
        <div className="md:hidden p-4 space-y-4 bg-[#0b111d]/40">
          {tableData.map((row, i) => <MobileRow key={i} {...row} />)}
        </div>

        {/* FOOTER BUTTON */}
        <div className="p-6 md:p-8 border-t border-slate-800/30 bg-[#0f172a]/30 flex justify-center">
          <button className="text-slate-500 text-[16px] font-black font-semibold  hover:text-[#1D61E7] transition-all flex items-center gap-2 group">
            {t("admin.content.view_txn_history")}
            <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-[#1D61E7]"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- COMPONENTS ---
const StatCard = ({ title, value, trend, sub, icon, color }) => (
  <div className="bg-[#111827] border border-slate-800/50 p-6 rounded-[28px] hover:border-slate-700 transition-all">
    <div className="w-10 h-10 bg-[#1a2333] rounded-xl flex items-center justify-center text-slate-400 mb-4">{icon}</div>
    <p className="text-slate-400 text-[11px] font-bold uppercase tracking-widest">{title}</p>
    <div className="flex items-baseline gap-2 mt-1"><h2 className="text-[28px] font-bold text-white tracking-tight">{value}</h2><span className={`text-[12px] font-bold ${color}`}>{trend}</span></div>
    <p className="text-[10px] text-slate-600 font-medium mt-1">{sub}</p>
  </div>
);

const SystemBar = ({ label, value, progress, color }) => (
  <div>
    <div className="flex justify-between text-[11px] font-bold mb-1.5 text-slate-500 uppercase tracking-widest"><span>{label}</span><span className="text-slate-200">{value}</span></div>
    <div className="h-1.5 w-full bg-slate-800/50 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full transition-all duration-1000`} style={{ width: progress }}></div>
    </div>
  </div>
);

const TableRow = ({ id, name, plan_key, date, amount, status_key, dotColor, t }) => (
  <tr className="hover:bg-slate-800/10 transition-colors group">
    <td className="px-8 py-6 text-sm font-bold text-slate-500">{id}</td>
    <td className="px-8 py-6">
      <div className="flex items-center gap-3"><div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 group-hover:border-slate-500 transition-colors"></div><span className="text-sm font-bold text-slate-100">{name}</span></div>
    </td>
    <td className="px-8 py-6 text-sm text-slate-400">{t(`admin.content.plans.${plan_key}`)}</td>
    <td className="px-8 py-6 text-sm text-slate-400">
      {date.toLocaleDateString(t("common.language") === "English" ? 'en-US' : 'es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
    </td>
    <td className="px-8 py-6 text-sm font-bold text-slate-100">{amount}</td>
    <td className="px-8 py-6">
      <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/40 w-fit text-[10px] font-black uppercase text-slate-300 border border-slate-700/30">
        <div className={`w-1.5 h-1.5 rounded-full ${dotColor} shadow-[0_0_5px_currentColor]`}></div>{t(`admin.content.row_statuses.${status_key}`)}
      </div>
    </td>
    <td className="px-8 py-6 text-right"><MoreVertical size={18} className="ml-auto text-slate-600 group-hover:text-white cursor-pointer" /></td>
  </tr>
);

const MobileRow = ({ id, name, plan_key, date, amount, status_key, dotColor }) => {
  const { t } = useTranslation();
  return (
  <div className="bg-[#111827] border border-slate-800/60 rounded-2xl overflow-hidden shadow-lg">
    {/* Header Section */}
    <div className="p-4 flex justify-between items-center bg-[#1a2333]/20 border-b border-slate-800/30">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-slate-800 border border-slate-700 flex-shrink-0"></div>
        <div>
           <p className="text-[13px] font-bold text-slate-100 tracking-tight">{name}</p>
           <p className="text-[10px] font-bold text-slate-500">{id}</p>
        </div>
      </div>
      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800/40 text-[9px] font-black uppercase text-slate-300 border border-slate-700/30">
        <div className={`w-1.5 h-1.5 rounded-full ${dotColor}`}></div>{t(`admin.content.row_statuses.${status_key}`)}
      </div>
    </div>

    {/* Info Section with Separator */}
    <div className="p-4 grid grid-cols-2 gap-4 border-b border-slate-800/20">
      <div className="border-r border-slate-800/30 pr-2">
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">{t("admin.content.plan")}</p>
        <p className="text-[12px] text-slate-300 font-bold italic">{t(`admin.content.plans.${plan_key}`)}</p>
      </div>
      <div className="pl-2">
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">{t("admin.content.total_amount")}</p>
        <p className="text-[14px] text-white font-black">{amount}</p>
      </div>
    </div>

    {/* Footer Section */}
    <div className="p-4 flex justify-between items-center bg-[#1a2333]/10">
      <div className="flex flex-col">
         <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{t("admin.content.charge_date")}</p>
         <p className="text-[11px] text-slate-400 font-bold">
           {date.toLocaleDateString(t("common.language") === "English" ? 'en-US' : 'es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}
         </p>
      </div>
      <button className="p-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-slate-400 active:text-white transition-all">
        <MoreVertical size={16} />
      </button>
    </div>
  </div>
);
}
export default AdminContent