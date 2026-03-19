import React from "react";
import { CheckCircle2, Circle, Lock, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const SecureOtp1 = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="fixed inset-0 bg-gray-900/60 flex items-center justify-center p-4 z-[100] font-sans">
      <div className="bg-white w-full max-w-[500px] rounded-[24px] md:rounded-[32px] p-6 md:p-10 shadow-2xl flex flex-col items-center max-h-[95vh] overflow-y-auto scrollbar-hide">
        {/* 1. Icon Section */}
        <div className="relative mb-6 md:mb-8 flex items-center justify-center shrink-0">
          <div className="w-[80px] h-[80px] md:w-[104px] md:h-[104px] rounded-full border border-gray-100 flex items-center justify-center p-[4px] shrink-0">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center p-[6px] md:p-[7px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center p-[6px] md:p-[7px]">
                <div className="w-full h-full rounded-full bg-[#EFF6FF] flex items-center justify-center">
                  <Briefcase
                    size={24}
                    md:size={32}
                    className="text-[#1D61E7]"
                    strokeWidth={2.5}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Heading & Subtext */}
        <h2 className="text-[22px] md:text-[28px] font-[700] text-[#111827] mb-3 tracking-tight text-center">
          {t("otp.verifying_account")}
        </h2>
        <p className="text-gray-500 text-center text-[14px] md:text-[15px] leading-relaxed mb-8 md:mb-10 max-w-[320px]">
          {t("otp.validating_credentials")}
        </p>

        {/* 3. Status Steps */}
        <div className="w-full space-y-3 md:space-y-4 mb-8 md:mb-10">
          {/* Step 1: Success */}
          <div
            onClick={() => navigate("/login-step-2")}
            className="w-full p-3.5 md:p-4 bg-green-50/50 border border-green-100 rounded-full flex items-center justify-between cursor-pointer hover:bg-green-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2
                size={18}
                md:size={20}
                className="text-green-500 shrink-0"
              />
              <span className="text-[13px] md:text-[14px] font-[700] text-gray-700">
                {t("otp.auth_success")}
              </span>
            </div>
          </div>

          {/* Step 2: In Progress */}
          <div
            onClick={() => navigate("/dashboard-home")}
            className="w-full p-3.5 md:p-4 bg-blue-50/50 border border-blue-100 rounded-full flex items-center justify-between cursor-pointer hover:bg-blue-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="relative shrink-0">
                <Circle
                  size={18}
                  md:size={20}
                  className="text-blue-500 border-dashed animate-spin"
                />
              </div>
              <span className="text-[13px] md:text-[14px] font-[700] text-gray-700">
                {t("otp.consulting_profile")}
              </span>
            </div>
            <span className="text-[11px] md:text-[12px] font-[700] text-blue-600 whitespace-nowrap">
              {t("otp.in_progress")}
            </span>
          </div>

          {/* Step 3: Pending */}
          <div
            onClick={() => navigate("/client-dashboard")}
            className="w-full p-3.5 md:p-4 bg-gray-50/50 border border-gray-200 rounded-full flex items-center justify-between opacity-50 cursor-pointer hover:opacity-100 hover:bg-gray-100 transition-all"
          >
            <div className="flex items-center gap-3">
              <Circle
                size={18}
                md:size={20}
                className="text-gray-300 shrink-0"
              />
              <span className="text-[13px] md:text-[14px] font-[700] text-gray-400">
                {t("otp.redirecting")}
              </span>
            </div>
          </div>
        </div>

        {/* 4. Footer Security Text */}
        <div className="flex items-center gap-2 text-gray-400 shrink-0">
          <Lock size={13} md:size={14} />
          <span className="text-[11px] md:text-[12px] font-medium tracking-tight">
            {t("otp.secure_connection")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default SecureOtp1;
