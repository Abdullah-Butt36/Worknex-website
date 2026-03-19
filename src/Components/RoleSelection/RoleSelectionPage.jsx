import React, { useState } from "react";
import { Store, Handshake, ArrowRight, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Logo from "../../Logo"; // <--- Naya Logo Component

const RoleSelectionPage = () => {
  const [selectedRole, setSelectedRole] = useState(null);
  const navigate = useNavigate();
  const { t } = useTranslation();

  const requestFeatures = t("onboarding.request_features", {
    returnObjects: true,
  });
  const offerFeatures = t("onboarding.offer_features", { returnObjects: true });

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans flex flex-col">
      {/* --- Simple Navbar --- */}
      <nav className="w-full sticky  top-0 z-50 bg-white px-6 md:px-16 h-[100px] flex items-center justify-between">
        <div
          onClick={() => navigate("/")}
          className="flex items-center cursor-pointer"
        >
          <Logo className="h-10 mt-1 md:h-14 mt-3 w-auto" />
        </div>
        <button
          onClick={() => navigate("/login-step-1")}
          className="flex items-center gap-2 text-gray-600 font-bold text-sm hover:text-black cursor-pointer"
        >
          {t("onboarding.login")} <ArrowRight size={18} />
        </button>
      </nav>

      {/* --- Main Content --- */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 mt-8 pb-20">
        {/* Header Text */}
        <div className="text-center max-w-2xl mb-12">
          <h1 className="text-[46px] md:text-[56px] font-[700] text-[#111827] leading-[1.1] tracking-tight mb-6">
            {t("onboarding.how_use_worknex")}
          </h1>
          <p className="text-gray-500 text-[18px] leading-relaxed">
            {t("onboarding.select_how_participate")}
          </p>
        </div>

        {/* Selection Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl mb-12">
          {/* Card 1: Quiero solicitar servicios */}
          <SelectionCard
            id="solicitar"
            icon={<Store size={24} className="text-[#1D61E7]" />}
            title={
              <span className="font-[700] text-[20px] md:text-[22px] font-bold">
                {t("onboarding.want_request_services")}
              </span>
            }
            description={
              <span className="mb-4 md:mb-8  text-[14px] leading-relaxed">
                {t("onboarding.request_desc")}
              </span>
            }
            features={Array.isArray(requestFeatures) ? requestFeatures : []}
            selected={selectedRole === "solicitar"}
            onSelect={() => setSelectedRole("solicitar")}
          />

          {/* Card 2: Quiero ofrecer servicios */}
          <SelectionCard
            id="ofrecer"
            icon={<Handshake size={24} className="text-[#1D61E7]" />}
            title={
              <span className="font-[700] text-[20px] md:text-[22px] font-bold">
                {t("onboarding.want_offer_services")}{" "}
              </span>
            }
            description={t("onboarding.offer_desc")}
            features={Array.isArray(offerFeatures) ? offerFeatures : []}
            selected={selectedRole === "ofrecer"}
            onSelect={() => setSelectedRole("ofrecer")}
          />
        </div>

        {/* Action Button */}
        <div className="w-full max-w-md flex flex-col items-center gap-6">
          <button
            disabled={!selectedRole}
            onClick={() => navigate("/identify-role")}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg
              ${
                selectedRole
                  ? "bg-[#1D61E7] text-white hover:bg-blue-700 "
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
          >
            {t("onboarding.continue")}
          </button>

          <p className="text-gray-500 text-[15px]">
            {t("onboarding.already_have_account")}{" "}
            <span
              onClick={() => navigate("/login-step-1")}
              className="text-[#1D61E7] font-bold cursor-pointer hover:underline"
            >
              {t("onboarding.login")}
            </span>
          </p>
        </div>
      </main>
    </div>
  );
};

// --- Sub-component for Cards (Same as before) ---
const SelectionCard = ({
  icon,
  title,
  description,
  features,
  selected,
  onSelect,
}) => (
  <div
    onClick={onSelect}
    className={`relative p-10 bg-white rounded-[32px] cursor-pointer transition-all border-2 flex flex-col
      ${
        selected
          ? "border-[#1D61E7] shadow-xl ring-4 ring-blue-500/5"
          : "border-transparent shadow-sm hover:border-gray-200"
      }`}
  >
    {/* Custom Radio Button */}
    <div
      className={`absolute top-8 right-8 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
      ${selected ? "bg-[#1D61E7] border-[#1D61E7]" : "border-gray-300"}`}
    >
      {selected && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
    </div>

    {/* Icon Container */}
    <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-10">
      {icon}
    </div>

    {/* Text Content */}
    <h3 className="text-[24px] font-[800] text-[#111827] mb-4 tracking-tight leading-tight">
      {title}
    </h3>
    <p className="text-gray-500 text-[15px] leading-relaxed mb-8 h-[60px]">
      {description}
    </p>

    {/* Features List */}
    <div className="space-y-4">
      {features.map((feature, index) => (
        <div key={index} className="flex items-start gap-3">
          <CheckCircle2 size={18} className="text-[#1D61E7] shrink-0 mt-0.5" />
          <span className="text-gray-600 text-[14px] leading-tight font-medium">
            {feature}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default RoleSelectionPage;
