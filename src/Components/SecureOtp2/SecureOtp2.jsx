import React from "react";
import {
  ShieldCheck,
  CreditCard,
  Camera,
  FileText,
  ArrowRight,
  Lock,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SecureOtp2 = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 bg-gray-900/60 flex items-center justify-center p-4 z-[100] font-sans">
      <div className="bg-white w-full md:max-w-[540px] rounded-[24px] md:rounded-[28px] shadow-2xl relative overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-7 md:px-10 pt-6 pb-8 overflow-y-auto scrollbar-hide">
          {" "}
          <div className="flex justify-end  mb-2">
            <button
              onClick={() => navigate("/login-step-1")}
              className="text-gray-400  hover:text-black p-1 transition-colors"
            >
              <X size={22} />
            </button>
          </div>
          {/* Header Section */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#1D61E7] shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-[10px] md:text-[11px] font-[800] text-[#1D61E7] uppercase tracking-wider">
                {t("identity.step_x_of_y", { current: 1, total: 3 })}
              </span>
              <h3 className="text-[14px] md:text-[17px] font-[700] text-[#111827]">
                {t("identity.verification_title")}
              </h3>
            </div>
          </div>
          <h2 className="text-[22px] md:text-[28px] font-[700] text-[#111827] leading-[1.2] mb-4 tracking-tight text-center md:text-left">
            {t("identity.need_to_verify")}
          </h2>
          <p className="text-gray-500 text-[14px] md:text-[15px] leading-relaxed mb-8 font-medium text-center md:text-left">
            {t("identity.commitment_desc")}{" "}
            <span className="text-[#111827] font-bold">KYC</span>.
          </p>
          <h4 className="text-[15px] md:text-[16px] font-[700] text-black mb-4 text-center md:text-left">
            {t("identity.need_to_have_hand")}
          </h4>
          {/* List of Requirements */}
          <div className="grid grid-cols-1 gap-3 mb-8">
            <VerificationItem
              icon={<CreditCard size={19} className="text-[#1D61E7]" />}
              title={
                <span className="font-[700] md:text-[18px] font-bold">
                  {t("identity.id_card")}
                </span>
              }
              desc={t("identity.id_card_desc")}
            />
            <VerificationItem
              icon={<Camera size={19} className="text-[#1D61E7]" />}
              title={
                <span className="font-[700] md:text-[18px] font-bold">
                  {t("identity.security_selfie")}
                </span>
              }
              desc={t("identity.security_selfie_desc")}
            />
            <VerificationItem
              icon={<FileText size={19} className="text-[#1D61E7]" />}
              title={
                <span className="font-[700] md:text-[18px] font-bold">
                  {t("identity.tax_doc")}{" "}
                </span>
              }
              desc={t("identity.tax_doc_desc")}
            />
          </div>
          {/* Action Button */}
          <button
            onClick={() => navigate("/identity-verification")}
            className="w-full py-3.5 md:py-4 bg-[#1D61E7] text-white rounded-full font-[700] text-[15px] md:text-[16px] flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-md active:scale-[0.98]"
          >
            {t("identity.start_verification")} <ArrowRight size={19} />
          </button>
          {/* Bottom Security Note */}
          <div className="flex items-center justify-center gap-2 text-gray-500 pt-6 border-t border-gray-50 mt-2">
            <Lock size={12} className="shrink-0" />
            <span className="text-[11px] md:text-[12px] font-semibold text-center">
              {t("identity.data_encrypted")}
            </span>
          </div>
        </div>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `,
        }}
      />
    </div>
  );
};

const VerificationItem = ({ icon, title, desc }) => (
  <div className="flex items-start md:items-center gap-4 p-3.5 md:p-4 bg-[#F9FAFB] rounded-[20px] border border-gray-100 hover:bg-white hover:shadow-md transition-all duration-300">
    <div className="w-9 h-9 md:w-10 md:h-10 bg-white rounded-xl shadow-sm flex items-center justify-center shrink-0 border border-gray-50">
      {icon}
    </div>
    <div className="flex flex-col">
      <div className="text-[14px] md:text-[15px] font-[800] text-[#111827] leading-tight mb-0.5">
        {title}
      </div>
      <span className="text-[11px] md:text-[12px] text-gray-500 font-medium leading-tight">
        {desc}
      </span>
    </div>
  </div>
);

export default SecureOtp2;
