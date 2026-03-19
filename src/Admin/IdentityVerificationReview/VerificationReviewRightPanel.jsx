import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Info,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  X,
  Check,
  ChevronDown,
} from "lucide-react";

const VerificationReviewRightPanel = () => {
  const { t } = useTranslation();
  const [assignedAdmin, setAssignedAdmin] = useState("");
  const [rejectionReason, setRejectionReason] = useState("");

  const admins = [
    { id: "admin_op", name: `Admin Op. (${t("admin.verification.you")})` },
    { id: "carlos", name: "Carlos Rodriguez" },
    { id: "ana", name: "Ana Martinez" },
    { id: "support_l2", name: t("admin.verification.supported_lv2") },
  ];
  const reasons = [
    {
      id: "illegible_doc",
      name: t("admin.verification.reasons.illegible_doc"),
    },
    {
      id: "selfie_mismatch",
      name: t("admin.verification.reasons.selfie_mismatch"),
    },
    { id: "expired_doc", name: t("admin.verification.reasons.expired_doc") },
    {
      id: "fraud_attempt",
      name: t("admin.verification.reasons.fraud_attempt"),
    },
    { id: "missing_back", name: t("admin.verification.reasons.missing_back") },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0B1219] text-slate-300 overflow-y-auto no-scrollbar">
      <div className="p-5 sm:p-6 space-y-6 sm:space-y-7">
        {/* --- Header: User Profile --- */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center font-semibold text-white text-base sm:text-lg shrink-0">
              JP
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-semibold text-white ">
                  Juan Pérez
                </h2>
                <ExternalLink
                  size={14}
                  className="text-slate-600 hover:text-blue-500 cursor-pointer shrink-0"
                />
              </div>
              <p className="text-[12px] sm:text-[12px] font-semibold text-slate-500   mt-1.5 flex items-center gap-2">
                <span className="w-3.5 h-2.5 bg-blue-600 rounded-sm" />{" "}
                {t("admin.verification.countries.argentina") || "Argentina"}
              </p>
            </div>
          </div>
        </div>

        {/* --- Section: Información Administrativa --- */}
        <section className="bg-[#111820] border border-white/5 rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 space-y-5">
          <div className="flex items-center gap-2.5 text-blue-500">
            <Info size={16} />
            <h3 className="text-[12px] font-bold sm:text-[14px] font-black ">
              {t("admin.verification.admin_info")}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-y-5">
            <InfoField
              label={t("admin.verification.user_id")}
              value="#USR-9872"
            />
            <InfoField
              label={t("admin.verification.kyc_date")}
              value={new Date(2023, 9, 10).toLocaleDateString(
                t("common.language") === "English" ? "en-US" : "es-ES",
                { day: "2-digit", month: "2-digit", year: "numeric" },
              )}
            />
            <InfoField
              label={t("admin.verification.sla")}
              value="04:32:15"
              valueColor="text-[#F59E0B]"
            />
            <InfoField label={t("admin.verification.attempts")} value="3" />
            <InfoField
              label={t("admin.verification.origin")}
              value={t("admin.verification.app_mobile") || "App Mobile"}
            />
            <InfoField
              label={t("admin.verification.type")}
              value={t("admin.verification.individual")}
              isBadge
            />
          </div>

          <div className="pt-1">
            <p className="text-[9px] sm:text-[10px] font-bold text-slate-600 uppercase mb-2">
              {t("admin.verification.assigned_admin")}
            </p>
            <div className="relative">
              <select
                value={assignedAdmin}
                onChange={(e) => setAssignedAdmin(e.target.value)}
                className="w-full h-10 bg-[#0B1219] border border-white/5 rounded-full px-4 text-xs text-slate-300 appearance-none outline-none focus:border-blue-500/50 cursor-pointer"
              >
                <option value="" disabled>
                  {t("admin.verification.select_dot")}
                </option>
                {admins.map((admin) => (
                  <option key={admin.id} value={admin.id}>
                    {admin.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* --- Section: Datos OCR --- */}
        <section className="space-y-4 px-1">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h3 className="text-[13px] sm:text-[16px] lowercase font-semibold font-black  text-white">
              {t("admin.verification.ocr_data")}
            </h3>
            <span className="w-fit text-[9px] font-bold bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase">
              {t("admin.verification.match_100")}
            </span>
          </div>

          <div className="space-y-4">
            <OCRField
              label={t("admin.verification.full_name")}
              value="Juan Carlos Pérez"
              verified
            />
            <OCRField
              label={t("admin.verification.id_number")}
              value="12.345.678-9"
              verified
            />
            <div className="grid grid-cols-2 gap-4">
              <OCRField
                label={t("admin.verification.birth_date")}
                value={new Date(1990, 4, 12).toLocaleDateString(
                  t("common.language") === "English" ? "en-US" : "es-ES",
                  { day: "2-digit", month: "2-digit", year: "numeric" },
                )}
                verified
              />
              <OCRField
                label={t("admin.verification.age")}
                value="33"
                verified
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] sm:text-[10px] font-semibold text-slate-600 ">
                  {t("admin.verification.expiry")}
                </p>
                <p className="text-xs sm:text-sm font-bold text-white">
                  {new Date(2028, 7, 15).toLocaleDateString(
                    t("common.language") === "English" ? "en-US" : "es-ES",
                    { day: "2-digit", month: "2-digit", year: "numeric" },
                  )}
                </p>
              </div>
              <span className="text-[9px] sm:text-[10px] font-bold text-emerald-500 flex items-center gap-1.5">
                {t("admin.verification.current_valid")}{" "}
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </span>
            </div>
          </div>
        </section>

        {/* --- Section: Riesgo --- */}
        <section className="bg-[#111820] border border-white/5 rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 space-y-3.5">
          <div className="flex items-center gap-2 text-[#F59E0B]">
            <AlertTriangle size={16} />
            <h3 className="text-[11px] sm:text-[12px] font-black uppercase tracking-wider">
              {t("admin.verification.risk_analysis")}
            </h3>
          </div>
          <div className="space-y-2.5">
            <RiskRow
              label={t("admin.verification.id_verify")}
              status={t("admin.verification.doc_status.verified")}
            />
            <RiskRow
              label={t("admin.verification.geolocation") || "Geolocation"}
              status={t("admin.verification.doc_status.verified")}
            />
          </div>
        </section>

        {/* --- Actions --- */}
        <div className="pt-2 space-y-4 pb-4">
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-600 uppercase ml-1">
              {t("admin.verification.rejection_reason")}
            </p>
            <div className="relative">
              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full h-11 bg-[#111820] border border-white/5 rounded-full px-5 text-xs text-slate-300 appearance-none outline-none focus:border-blue-500/50 cursor-pointer"
              >
                <option value="">
                  {t("admin.verification.select_reason")}
                </option>
                {reasons.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-700 pointer-events-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <button className="flex items-center justify-center gap-2 bg-[#1C1617] text-[#EF4444] py-3.5 sm:py-4 rounded-xl sm:rounded-2xl border border-rose-500/10 active:scale-95 transition-all font-semibold text-xs sm:text-sm">
              <X size={18} /> <span>{t("admin.verification.reject")}</span>
            </button>
            <button className="flex items-center justify-center gap-2 bg-[#10B981] text-[#060B10] py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-black shadow-lg shadow-emerald-500/20 active:scale-95 transition-all text-xs sm:text-sm ">
              <Check size={18} strokeWidth={3} />{" "}
              <span>{t("admin.verification.approve")}</span>
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-600 font-bold tracking-tight">
            {t("admin.verification.shortcuts")}:
            <span className="text-slate-400">
              "R" {t("admin.verification.reject")} / "A"{" "}
              {t("admin.verification.approve")}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Responsive Sub-Components ---
const InfoField = ({ label, value, valueColor = "text-white", isBadge }) => (
  <div className="space-y-1">
    <p className="text-[9px] sm:text-[10px] font-bold text-slate-600 uppercase tracking-tighter truncate">
      {label}
    </p>
    {isBadge ? (
      <span className="bg-blue-500/10 text-blue-500 text-[12px] font-semibold font-black px-1.5 py-0.5 rounded ">
        {value}
      </span>
    ) : (
      <p className={`text-xs sm:text-sm font-bold  ${valueColor} truncate`}>
        {value}
      </p>
    )}
  </div>
);

const OCRField = ({ label, value, verified }) => (
  <div className="flex items-center justify-between border-b border-white/5 pb-2 gap-2">
    <div className="space-y-0.5 min-w-0">
      <p className="text-[12px] sm:text-[13px] font-semibold text-slate-600 ">
        {label}
      </p>
      <p className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
        {value}
      </p>
    </div>
    {verified && (
      <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
    )}
  </div>
);

const RiskRow = ({ label, status, statusColor = "text-white" }) => (
  <div className="flex items-center justify-between gap-2">
    <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate">
      {label}
    </span>
    <span
      className={`text-[10px] sm:text-[11px] font-black uppercase tracking-tighter shrink-0 ${statusColor}`}
    >
      {status}
    </span>
  </div>
);

export default VerificationReviewRightPanel;
