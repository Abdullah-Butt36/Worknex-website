import React, { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import AdminLanguageSelector from "../AdminLanguageSelector";
import {
  Download,
  Plus,
  Search,
  ChevronDown,
  Calendar as CalendarIcon,
  MoreHorizontal,
  History,
  CheckCircle2,
  Clock,
  AlertCircle,
  MinusCircle,
} from "lucide-react";

const FinancialTransactionContent = () => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all_types");
  const [filterStatus, setFilterStatus] = useState("all_statuses");
  const [date, setDate] = useState("");

  const dateInputRef = useRef(null);

  const transactions = [
    {
      id: "#TRX-9942",
      date: new Date(2023, 9, 24),
      time: "10:42 AM",
      user: "Empresa A SpA",
      type_key: "subscription",
      amount: "$45.000",
      gateway: "Webpay Plus",
      status_key: "paid",
      dte_key: "issued",
      reconciled: true,
      resp: "C. Ruiz",
    },
    {
      id: "#TRX-9941",
      date: new Date(2023, 9, 24),
      time: "10:30 AM",
      user: "Consultora B",
      type_key: "doc_purchase",
      amount: "$12.000",
      gateway: "Khipu",
      status_key: "pending",
      dte_key: "pending",
      reconciled: false,
      resp_key: "pending",
    },
    {
      id: "#ADJ-0023",
      date: new Date(2023, 9, 23),
      time: "16:45 PM",
      user: "Tech Sol.",
      type_key: "adjustment",
      amount: "-$45.000",
      gateway: "Interno",
      status_key: "reversed",
      dte_key: "na",
      reconciled: true,
      resp: "C. Ruiz",
    },
    {
      id: "#TRX-9937",
      date: new Date(2023, 9, 23),
      time: "14:10 PM",
      user: "Usuario F",
      type_key: "subscription",
      amount: "$45.000",
      gateway: "Webpay Plus",
      status_key: "declined",
      dte_key: "na",
      reconciled: "disabled",
      resp: "-",
    },
    {
      id: "#TRX-9930",
      date: new Date(2023, 9, 22),
      time: "09:15 AM",
      user: "Servicios C",
      type_key: "doc_purchase",
      amount: "$15.500",
      gateway: "Webpay Plus",
      status_key: "paid",
      dte_key: "rejected",
      reconciled: "alert",
      resp_key: "in_review",
    },
  ];

  const filteredData = transactions.filter((item) => {
    const matchesSearch =
      item.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType =
      filterType === "all_types" || item.type_key === filterType;
    const matchesStatus =
      filterStatus === "all_statuses" || item.status_key === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      {/* 1. BREADCRUMBS & TOP BAR */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div>
          <nav className="hidden sm:flex items-center gap-2 text-[14px] font-medium text-slate-400 mb-2">
            <span>{t("admin.header.home")}</span>
            <span className="text-slate-300">/</span>
            <span>{t("admin.header.finance")}</span>
            <span className="text-slate-300">/</span>
            <span className="text-blue-600 font-bold">{t("admin.finance.master_book")}</span>
          </nav>
          <h1 className="text-2xl md:text-3xl  font-black text-slate-900 tracking-tight">
            {t("admin.finance.financial_master_book")}
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            {t("admin.finance.consolidated_management")}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <div className="hidden lg:block bg-slate-800 rounded-xl shrink-0">
            <AdminLanguageSelector />
          </div>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-[14px] hover:bg-slate-50 transition-all rounded-xl shadow-sm">
            <Download size={18} /> {t("admin.finance.export_report")}
          </button>
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-[#2563EB] text-white px-5 py-2.5 rounded-xl text-[14px] font-bold hover:bg-blue-700 transition-all ">
            <Plus size={18} /> {t("admin.finance.new_transaction")}
          </button>
        </div>
      </div>

      {/* 2. INFO ALERT */}
      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex items-start sm:items-center gap-3">
        <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0">
          i
        </div>
        <p className="text-blue-700 text-[13px] font-medium leading-relaxed">
          {t("admin.finance.ops_limited_note")}
        </p>
      </div>

      {/* 3. FILTERS CARD */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex-1 relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("admin.finance.search_placeholder")}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            <div className="relative">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-100 px-4 py-2.5 pr-10 rounded-xl text-[13px] font-bold text-slate-600 outline-none cursor-pointer"
              >
                <option value="all_types">{t("admin.finance.transaction_type")}</option>
                <option value="subscription">{t("admin.finance.subscription")}</option>
                <option value="doc_purchase">{t("admin.finance.doc_purchase")}</option>
                <option value="adjustment">{t("admin.finance.adjustment")}</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>

            <div className="relative">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full appearance-none bg-slate-50 border border-slate-100 px-4 py-2.5 pr-10 rounded-xl text-[13px] font-bold text-slate-600 outline-none cursor-pointer"
              >
                <option value="all_statuses">{t("admin.finance.payment_status")}</option>
                <option value="paid">{t("admin.finance.paid")}</option>
                <option value="pending">{t("admin.finance.pending")}</option>
                <option value="declined">{t("admin.finance.declined")}</option>
                <option value="reversed">{t("admin.finance.reversed")}</option>
              </select>
              <ChevronDown
                size={16}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
            </div>

            <div
              onClick={() => dateInputRef.current.showPicker()}
              className="relative bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-xl flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-all"
            >
              <input
                ref={dateInputRef}
                type="date"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => setDate(e.target.value)}
              />
              <span className="text-[13px] font-bold text-slate-600 uppercase">
                {date || t("admin.finance.period")}
              </span>
              <CalendarIcon size={16} className="text-slate-400" />
            </div>
          </div>
          <button
            onClick={() => {
              setSearchTerm("");
              setFilterType("all_types");
              setFilterStatus("all_statuses");
              setDate("");
            }}
            className="text-blue-600 text-[13px] font-bold px-2 hover:underline"
          >
            {t("admin.finance.clear")}
          </button>
        </div>
      </div>

      {/* 4. FINAL RESPONSIVE TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse lg:table">
          <thead className="hidden lg:table-header-group border-b border-slate-100  bg-slate-50/50">
            <tr >
              {[
                t("admin.finance.date"),
                t("admin.finance.id_origin"),
                t("admin.finance.user"),
                t("admin.finance.type_col"),
                t("admin.finance.amount"),
                t("admin.finance.gateway"),
                t("admin.finance.status"),
                t("admin.finance.dte"),
                t("admin.finance.conc"),
                t("admin.finance.resp"),
                t("admin.finance.acc"),
              ].map((head) => (
                <th
                  key={head}
                  className="px-6 py-4 text-[13px] font-semibold font-black text-slate-400 "
                >
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="block lg:table-row-group divide-y divide-slate-50">
            {filteredData.map((row, idx) => (
              <tr
                key={idx}
                className="block lg:table-row hover:bg-slate-50 transition-colors group"
              >
                {/* Mobile Sticky Card Header */}
                <td className="lg:hidden flex justify-between items-center px-4 py-3 bg-slate-50/50 border-b border-slate-100">
                  <span className="text-[12px] font-black text-blue-600">
                    {row.id}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[9px] font-black uppercase 
                    ${
                      row.status_key === "paid"
                        ? "bg-green-100 text-green-600"
                        : row.status_key === "pending"
                          ? "bg-orange-100 text-orange-600"
                          : row.status_key === "declined"
                            ? "bg-red-100 text-red-600"
                            : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {t(`admin.finance.${row.status_key}`)}
                  </span>
                </td>

                <td className="block  lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[12px] font-black text-slate-400">
                      {t("admin.finance.date")}
                    </span>
                    <div className="text-right  px-1  lg:text-left pt-2.5">
                      <p className="text-[12px] font-bold text-slate-700 whitespace-nowrap">
                        {row.date.toLocaleDateString(
                          t("common.language") === "English" ? "en-US" : "es-ES",
                          { day: "numeric", month: "short", year: "numeric" }
                        )}
                      </p>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {row.time}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap">
                  <p className="text-[12px] font-bold text-blue-600">
                    {row.id}
                  </p>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4 border-t lg:border-none border-slate-50">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.user")}
                    </span>
                    <span className="text-[12px] font-bold text-slate-700 truncate max-w-[150px]">
                      {row.user}
                    </span>
                  </div>
                </td>

                {/* Tipo Column - Fixed Width & Aligned Badge */}
                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4 lg:w-[130px]">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.type_col")}
                    </span>
                    <div className="lg:flex lg:justify-start">
                      <span className="inline-flex items-center justify-center px-2 py-0.5 bg-blue-50 text-blue-600 rounded-md text-[10px] font-semibold  border border-blue-100/50">
                        {t(`admin.finance.${row.type_key}`)}
                      </span>
                    </div>
                  </div>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.amount")}
                    </span>
                    <span className="text-[12px] font-black text-slate-900">
                      {row.amount}
                    </span>
                  </div>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.gateway")}
                    </span>
                    <span className="text-[12px] font-bold text-slate-700">
                      {row.gateway}
                    </span>
                  </div>
                </td>

                <td className="hidden lg:table-cell px-6 py-4">
                  <span
                    className={`px-2 py-0.5 rounded text-[10.5px] font-black font-semibold
                    ${
                      row.status_key === "paid"
                        ? "bg-green-100 text-green-600"
                        : row.status_key === "pending"
                          ? "bg-orange-100 text-orange-600"
                          : row.status_key === "declined"
                            ? "bg-red-100 text-red-600"
                            : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {t(`admin.finance.${row.status_key}`)}
                  </span>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.dte")}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400">
                      {row.dte_key === "na" ? "N/A" : t(`admin.finance.${row.dte_key}`)}
                    </span>
                  </div>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.conc")}
                    </span>
                    <div className="flex justify-end lg:justify-start">
                      {row.reconciled === true && (
                        <CheckCircle2 size={16} className="text-green-500" />
                      )}
                      {row.reconciled === false && (
                        <Clock size={16} className="text-slate-300" />
                      )}
                      {row.reconciled === "disabled" && (
                        <MinusCircle size={16} className="text-slate-300" />
                      )}
                      {row.reconciled === "alert" && (
                        <AlertCircle size={16} className="text-orange-500" />
                      )}
                    </div>
                  </div>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-2 lg:py-4">
                  <div className="flex lg:block justify-between items-center">
                    <span className="lg:hidden text-[10px] font-black text-slate-400 uppercase">
                      {t("admin.finance.resp")}
                    </span>
                    <span className="text-[12px] font-bold text-slate-700">
                      {row.resp_key ? t(`admin.finance.${row.resp_key}`) : row.resp}
                    </span>
                  </div>
                </td>

                <td className="block lg:table-cell px-4 lg:px-6 py-3 lg:py-4 bg-slate-50/30 lg:bg-transparent">
                  <div className="flex justify-end lg:justify-start items-center gap-4 text-slate-400">
                    <History
                      size={16}
                      className="hover:text-blue-600 cursor-pointer transition-colors"
                    />
                    <MoreHorizontal
                      size={16}
                      className="hover:text-slate-900 cursor-pointer transition-colors"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 font-medium">
            {t("admin.finance.showing")}{" "}
            <span className="font-bold text-slate-900">
              1 a {filteredData.length}
            </span>{" "}
            {t("admin.finance.of")} 142 {t("admin.finance.results")}
          </p>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 text-[12px] font-bold text-slate-400 hover:text-slate-600 transition-colors">
              {t("admin.finance.previous")}
            </button>
            <button className="w-8 h-8 rounded-lg bg-blue-600 text-white text-[12px] font-bold ">
              1
            </button>
            <button className="w-8 h-8 rounded-lg text-slate-600 text-[12px] font-bold hover:bg-slate-200 transition-colors">
              2
            </button>
            <button className="w-8 h-8 rounded-lg text-slate-600 text-[12px] font-bold hover:bg-slate-200 transition-colors">
              3
            </button>
            <button className="w-8 h-8 rounded-lg text-slate-600 text-[12px] font-bold hover:bg-slate-200 transition-colors">
              ...
            </button>
            <button className="px-3 py-2 text-[12px] font-bold text-slate-600 hover:text-slate-900 transition-colors">
              {t("admin.finance.next")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialTransactionContent;
