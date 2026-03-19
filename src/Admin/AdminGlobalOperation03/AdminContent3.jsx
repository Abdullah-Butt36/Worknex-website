import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  Search,
  Filter,
  Calendar,
  FileText,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  DollarSign,
  Landmark,
  Receipt,
  AlertCircle,
  Printer,
} from "lucide-react";

const invoiceData = [
  {
    id: "#FEC-10293",
    type_key: "invoice",
    client: "Inversiones Los Andes SpA",
    rut: "76.123.456-8",
    amount: "$450,000",
    tax: "$85,500",
    gateway: "MercadoPago",
    status_key: "status_accepted_sii",
    statusColor: "text-green-500",
    dotColor: "bg-green-500",
  },
  {
    id: "#FEC-10292",
    type_key: "invoice",
    client: "Tech Solutions Ltd",
    rut_key: "foreign",
    amount: "$1,200 USD",
    tax_key: "exempt",
    gateway: "Webpay",
    status_key: "status_accepted_sii",
    statusColor: "text-green-500",
    dotColor: "bg-green-500",
  },
  {
    id: "#NCE-0045",
    type_key: "credit_note",
    client: "Consultora Ramírez EIRL",
    rut: "76.999.888-K",
    amount: "-$150,000",
    tax: "-$28,500",
    gateway: "-",
    status_key: "status_cancellation_ok",
    statusColor: "text-green-500",
    dotColor: "bg-green-500",
    isNegative: true,
  },
  {
    id: "#FEC-10291",
    type_key: "invoice",
    client: "Global Trading Corp",
    rut: "99.555.444-2",
    amount: "$2,100,000",
    tax: "$399,000",
    gateway: "Khipu",
    status_key: "status_pending_acknowledgement",
    statusColor: "text-yellow-500",
    dotColor: "bg-yellow-500",
  },
  {
    id: "#FEC-10290",
    type_key: "invoice",
    client: "Agencia Creativa Zero",
    rut: "77.100.200-5",
    amount: "$890,000",
    tax: "$169,100",
    gateway: "MercadoPago",
    status_key: "status_accepted_sii",
    statusColor: "text-green-500",
    dotColor: "bg-green-500",
  },
];

const AdminContent3 = () => {
  const { t, i18n } = useTranslation();
  const [selectedDate, setSelectedDate] = useState(new Date(2023, 9, 24));
  const [viewDate, setViewDate] = useState(new Date(2023, 9, 1));
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef(null);

  // Calendar Click Outside
  useEffect(() => {
    const handleClick = (e) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target))
        setIsCalendarOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const daysInMonth = (y, m) => new Date(y, m + 1, 0).getDate();
  const firstDay = (y, m) => new Date(y, m, 1).getDay();

  const handleDateClick = (d) => {
    setSelectedDate(new Date(viewDate.getFullYear(), viewDate.getMonth(), d));
    setIsCalendarOpen(false);
  };

  const renderDays = () => {
    const total = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const start = firstDay(viewDate.getFullYear(), viewDate.getMonth());
    const days = [];
    for (let i = 0; i < start; i++)
      days.push(<div key={`e-${i}`} className="h-7 w-7" />);
    for (let d = 1; d <= total; d++) {
      const isSel =
        selectedDate.getDate() === d &&
        selectedDate.getMonth() === viewDate.getMonth();
      days.push(
        <button
          key={d}
          onClick={() => handleDateClick(d)}
          className={`h-7 w-7 text-[10px] font-bold rounded-lg transition-all ${isSel ? "bg-[#1D61E7] text-white" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
        >
          {d}
        </button>,
      );
    }
    return days;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pb-10">
      {/* 1. HEADER */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 px-2 md:px-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white ">
            {t("admin.content.billing_payments_book")}
          </h1>
          <p className="text-slate-500 text-[15px] mt-1 font-medium ">
            {t("admin.content.billing_desc")}
          </p>
        </div>

        <div className="relative w-full lg:w-auto" ref={calendarRef}>
          <button
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            className="flex items-center justify-center gap-3 bg-[#1a2333]/60 backdrop-blur-md border border-slate-800/60 px-5 py-2.5 rounded-xl text-[13px] font-semibold lowercase font-black text-slate-300 w-full lg:w-auto transition-all active:scale-95"
          >
            <Calendar size={16} className="text-[#1D61E7]" />
            {selectedDate
              .toLocaleDateString(
                i18n.language.startsWith("en") ? "en-US" : "es-ES",
                { month: "long", year: "numeric" },
              )
              .toUpperCase()}
          </button>
          {isCalendarOpen && (
            <div className="absolute top-full mt-2 right-0 w-full sm:w-[260px] bg-[#0b111d] border border-slate-800 rounded-2xl p-4 z-50 shadow-3xl">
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
                <span className="text-[10px] font-black text-white uppercase italic">
                  {viewDate.toLocaleDateString(
                    i18n.language.startsWith("en") ? "en-US" : "es-ES",
                    { month: "short", year: "numeric" },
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
                {t("common.days_short", { returnObjects: true }).map((d) => (
                  <div key={d} className="text-[9px] font-black text-slate-600">
                    {d}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">{renderDays()}</div>
            </div>
          )}
        </div>
      </div>

      {/* 2. SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-2 md:px-0">
        <SummaryCard
          title={t("admin.content.net_billed")}
          value="$45,240,500"
          trend={t("admin.content.vs_prev_month_trend")}
          icon={<DollarSign className="text-blue-500" size={18} />}
          trendColor="text-green-500"
        />
        <SummaryCard
          title={t("admin.content.iva_tax_debit")}
          value="$8,595,695"
          trend={t("admin.content.current_period")}
          icon={<Landmark className="text-blue-400" size={18} />}
          trendColor="text-slate-500"
        />
        <SummaryCard
          title={t("admin.content.payments_received")}
          value="$42,100,200"
          trend={t("admin.content.collection_rate")}
          icon={<Receipt className="text-green-500" size={18} />}
          trendColor="text-slate-500"
        />
        <SummaryCard
          title={t("admin.content.credit_notes")}
          value="$350,000"
          trend={t("admin.content.documents_count")}
          icon={<AlertCircle className="text-orange-500" size={18} />}
          trendColor="text-orange-500"
        />
      </div>

      {/* 3. TABLE SECTION */}
      <div className="bg-[#111827] border border-slate-800/50 rounded-[28px] overflow-hidden shadow-2xl mt-4 mx-2 md:mx-0">
        <div className="p-6 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800/30">
          <div className="flex gap-28 overflow-x-auto w-full md:w-auto no-scrollbar pb-1">
            {[
              t("admin.content.all_transactions"),
              t("admin.content.invoices"),
              t("admin.content.notes"),
              t("admin.content.payments"),
            ].map((tab, i) => (
              <button
                key={i}
                className={`text-[15px] font-black font-semibold  whitespace-nowrap pb-2 border-b-2 transition-all ${i === 0 ? "text-[#1D61E7] border-[#1D61E7]" : "text-slate-500 border-transparent"}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                size={14}
              />
              <input
                type="text"
                placeholder={t("admin.content.search_placeholder")}
                className="bg-[#0b111d] border border-slate-800 rounded-xl py-2 pl-10 pr-4 text-[12px] text-white w-full outline-none"
              />
            </div>
            <button className="bg-[#1a2333] px-3 py-2 rounded-xl border border-slate-800 text-slate-400">
              <Filter size={14} />
            </button>
          </div>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden lg:block overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#0f172a]/50 text-[14px] font-semibold text-slate-500 font-black ">
              <tr>
                <th className="px-6 py-5">{t("admin.content.invoice_no")}</th>
                <th className="px-6 py-5">{t("admin.content.type")}</th>
                <th className="px-6 py-5">{t("admin.content.client_business_name")}</th>
                <th className="px-6 py-5 text-right">
                  {t("admin.content.net_amount")}
                </th>
                <th className="px-6 py-5 text-right">{t("admin.content.taxes_iva")}</th>
                <th className="px-6 py-5">{t("admin.content.gateway")}</th>
                <th className="px-6 py-5 text-center">
                  {t("admin.content.tax_status")}
                </th>
                <th className="px-6 py-5 text-right">
                  {t("admin.content.action")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/30">
              {invoiceData.map((row, i) => (
                <DesktopRow key={i} row={row} />
              ))}
            </tbody>
          </table>
        </div>

        {/* MOBILE TABLE (BETTER SPACING & SEPARATORS) */}
        <div className="lg:hidden p-4 space-y-4 bg-[#0b111d]/50">
          {invoiceData.map((row, i) => (
            <MobileRow key={i} row={row} />
          ))}
        </div>

        {/* BOTTOM PAGINATION */}
        <div className="p-6 border-t border-slate-800/30 flex flex-col sm:flex-row justify-between items-center gap-4 bg-[#0f172a]/20">
          <div className="text-[13px] text-slate-500 font-semibold ">
            {t("admin.content.showing")} 1-5 {t("admin.content.of")} 248{" "}
            {t("admin.content.records")}
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[12px] font-semibold font-black  text-slate-600">
              {t("admin.content.previous")}
            </button>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  className={`w-8 h-8 rounded-lg font-semibold font-black text-[12px] ${n === 1 ? "bg-[#1D61E7] text-white shadow-lg shadow-blue-900/40" : "text-slate-500"}`}
                >
                  {n}
                </button>
              ))}
            </div>
            <button className="text-[12px] font-semibold font-black text-slate-300">
              {t("admin.content.next_pagination")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const SummaryCard = ({ title, value, trend, icon, trendColor }) => (
  <div className="bg-[#111827] border border-slate-800/50 p-5 rounded-[24px] hover:border-slate-700 transition-all">
    <div className="flex justify-between items-start mb-4">
      <p className="text-slate-400 text-[14px] font-black font-semibold">
        {title}
      </p>
      <div className="bg-slate-800/50 p-2 rounded-lg">{icon}</div>
    </div>
    <h2 className="text-xl font-black text-white">{value}</h2>
    <p className={`text-[13px] font-semibold mt-1 ${trendColor}`}>{trend}</p>
  </div>
);

const DesktopRow = ({ row }) => {
  const { t } = useTranslation();
  return (
    <tr className="hover:bg-white/[0.02] transition-colors group">
      <td className="px-6 py-6 text-[13.5px] font-semibold font-black text-white">
        {row.id}
      </td>
      <td className="px-6 py-6">
        <span
          className={`text-[12px] font-semibold font-black px-2 py-1 rounded-md  ${row.type_key === "invoice" ? "bg-blue-500/10 text-blue-400 border border-blue-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}
        >
          {t(`admin.content.${row.type_key}`)}
        </span>
      </td>
      <td className="px-6 py-6 font-semibold">
        <p className="text-[13.5px] text-slate-200">{row.client}</p>
        <p className="text-[11.5px] text-slate-500 font-medium ">
          {row.rut_key ? t(`admin.content.${row.rut_key}`) : row.rut}
        </p>
      </td>
      <td
        className={`px-6 py-6 text-[14px] font-semibold font-black text-right ${row.isNegative ? "text-red-400" : "text-white"}`}
      >
        {row.amount}
      </td>
      <td className="px-6 py-6 text-[12px] text-slate-400 font-semibold text-right">
        {row.tax_key ? t(`admin.content.${row.tax_key}`) : row.tax}
      </td>
      <td className="px-6 py-6 ">
        <div className="flex items-center gap-2 bg-slate-900/50 px-2 py-1 rounded-lg border border-slate-800/50 w-fit text-[12px] font-semibold text-slate-300">
          <CreditCard size={12} className="text-blue-500" /> {row.gateway}
        </div>
      </td>
      <td className="px-6 py-6">
        <div className="flex items-center justify-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${row.dotColor}`}></div>
          <span
            className={`text-[11px] font-semibold font-black ${row.statusColor}`}
          >
            {t(`admin.content.${row.status_key}`)}
          </span>
        </div>
      </td>
      <td className="px-6 py-6 text-right">
        <button className="text-slate-500 hover:text-white">
          <Printer size={16} />
        </button>
      </td>
    </tr>
  );
};

const MobileRow = ({ row }) => {
  const { t } = useTranslation();
  return (
    <div className="bg-[#111827] border border-slate-800/60 rounded-2xl overflow-hidden shadow-lg animate-in slide-in-from-bottom-2 duration-300">
      {/* Row 1: Header */}
      <div className="p-4 flex justify-between items-center bg-[#1a2333]/30 border-b border-slate-800/40">
        <p className="text-[13px] font-black text-white tracking-tight">
          {row.id}
        </p>
        <span
          className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase ${row.type_key === "invoice" ? "bg-blue-500/10 text-blue-400" : "bg-red-500/10 text-red-400"}`}
        >
          {t(`admin.content.${row.type_key}`)}
        </span>
      </div>

      {/* Row 2: Client */}
      <div className="p-4 border-b border-slate-800/20">
        <p className="text-[9px] font-black text-slate-600 uppercase mb-1">
          {t("admin.content.client_rut")}
        </p>
        <p className="text-[13px] font-bold text-slate-200">{row.client}</p>
        <p className="text-[11px] text-slate-500 mt-0.5 italic">
          {row.rut_key ? t(`admin.content.${row.rut_key}`) : row.rut}
        </p>
      </div>

      {/* Row 3: Money & Gateway */}
      <div className="p-4 grid grid-cols-2 gap-4 border-b border-slate-800/20 bg-slate-900/10">
        <div>
          <p className="text-[9px] font-black text-slate-600 uppercase mb-1">
            {t("admin.content.net_amount")}
          </p>
          <p
            className={`text-[15px] font-black ${row.isNegative ? "text-red-400" : "text-white"}`}
          >
            {row.amount}
          </p>
        </div>
        <div>
          <p className="text-[9px] font-black text-slate-600 uppercase mb-1">
            {t("admin.content.taxes_iva")}
          </p>
          <p className="text-[14px] font-bold text-slate-400">
            {row.tax_key ? t(`admin.content.${row.tax_key}`) : row.tax}
          </p>
        </div>
      </div>

      {/* Row 4: Status & Action */}
      <div className="p-4 flex justify-between items-center">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <div className={`w-1.5 h-1.5 rounded-full ${row.dotColor}`}></div>
            <span
              className={`text-[11px] font-black uppercase ${row.statusColor}`}
            >
              {t(`admin.content.${row.status_key}`)}
            </span>
          </div>
          <p className="text-[10px] text-slate-500 font-bold flex items-center gap-1">
            <CreditCard size={10} className="text-blue-500" /> {row.gateway}
          </p>
        </div>
        <button className="p-3 bg-[#1a2333] border border-slate-800 rounded-xl text-slate-400 active:bg-blue-600 active:text-white transition-all">
          <Printer size={16} />
        </button>
      </div>
    </div>
  );
};

export default AdminContent3;
