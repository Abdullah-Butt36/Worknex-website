import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  Search,
  FileText,
  Server,
  Monitor,
  Calendar,
  CreditCard,
  BarChart3,
  DollarSign,
  Plus,
  X,
} from "lucide-react";
import Logo from "../../Logo";
const DynamicFormSidebar = ({ isOpen, setIsOpen }) => {
  const { t } = useTranslation();
  const [activeItem, setActiveItem] = useState("incident_report");
  const navigate = useNavigate();

  const handleNavigation = (key) => {
    setActiveItem(key);
    const routeMap = {
      incident_report: "/dynamic-form",
      server_access: "/dynamic-form",
      hardware_request: "/dynamic-form",
      vacation_request: "/dynamic-form",
      expense_reimbursement: "/dynamic-form",
      lead_registration: "/dynamic-form",
      budget_approval: "/dynamic-form",
    };
    if (routeMap[key]) navigate(routeMap[key]);
    if (window.innerWidth < 1024 && setIsOpen) setIsOpen(false);
  };

  const sections = [
    {
      id: "it_support",
      title: t("admin.dynamic_form.it_support"),
      items: [
        {
          id: "incident_report",
          name: t("admin.dynamic_form.incident_report"),
          icon: <FileText size={17} />,
        },
        {
          id: "server_access",
          name: t("admin.dynamic_form.server_access"),
          icon: <Server size={17} />,
        },
        {
          id: "hardware_request",
          name: t("admin.dynamic_form.hardware_request"),
          icon: <Monitor size={17} />,
        },
      ],
    },
    {
      id: "hr",
      title: t("admin.dynamic_form.hr"),
      items: [
        {
          id: "vacation_request",
          name: t("admin.dynamic_form.vacation_request"),
          icon: <Calendar size={17} />,
        },
        {
          id: "expense_reimbursement",
          name: t("admin.dynamic_form.expense_reimbursement"),
          icon: <CreditCard size={17} />,
        },
      ],
    },
    {
      id: "sales",
      title: t("admin.dynamic_form.sales"),
      items: [
        {
          id: "lead_registration",
          name: t("admin.dynamic_form.lead_registration"),
          icon: <BarChart3 size={17} />,
        },
      ],
    },
    {
      id: "finance",
      title: t("admin.dynamic_form.finance"),
      items: [
        {
          id: "budget_approval",
          name: t("admin.dynamic_form.budget_approval"),
          icon: <DollarSign size={17} />,
        },
      ],
    },
  ];

  return (
    <>
      <aside
        className={`
        /* Base Styles */
        bg-[#0B1219] border-r border-white/5 w-[280px] flex flex-col shrink-0 h-full 
        transition-transform duration-300 ease-in-out overflow-hidden
        
        /* Mobile Styles: Fixed and Slide-in */
        fixed inset-y-0 left-0 z-[60] lg:static lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
      >
        {/* --- MOBILE LOGO & CLOSE SECTION --- */}
        <div className="lg:hidden p-5 mt-2 flex items-center justify-between border-b border-white/5 bg-black/10">
          <div className="flex items-center  gap-3">
            <Logo className="h-10 md:h-13 w-auto -ml-2 mt-1 " variant="white" />

            <span className="text-slate-400 font-medium">Admin</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-slate-500 hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* 1. SEARCH SECTION */}
        <div className="p-5 shrink-0">
          <div className="relative group">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors"
              size={16}
            />
            <input
              type="text"
              placeholder={t("admin.dynamic_form.search_category")}
              className="w-full bg-[#080E14] border border-white/5 rounded-xl py-3 pl-11 pr-4 text-[12px] text-white focus:outline-none focus:border-blue-500/30 transition-all"
            />
          </div>
        </div>

        {/* 2. NAVIGATION AREA */}
        <nav className="flex-1 px-4 space-y-5 overflow-y-auto no-scrollbar">
          <style
            dangerouslySetInnerHTML={{
              __html: `.no-scrollbar::-webkit-scrollbar { display: none; }`,
            }}
          />
          {sections.map((section) => (
            <div key={section.id} className="space-y-1">
              <p className="text-[14px] font-black  text-slate-400 font-semibold  mb-2 ml-3">
                {section.title}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const isActive = activeItem === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavigation(item.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all group
                      ${
                        isActive
                          ? "bg-[#1E293B] text-white border border-white/5 shadow-md shadow-black/20"
                          : "text-slate-500 hover:text-slate-200 hover:bg-white/5 border border-transparent"
                      }`}
                    >
                      <span
                        className={`${isActive ? "text-blue-500" : "text-slate-600 group-hover:text-slate-400"}`}
                      >
                        {item.icon}
                      </span>
                      <span className="truncate">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* 3. BOTTOM BUTTON */}
        <div className="p-5 shrink-0 mt-auto">
          <button className="w-full py-3 bg-[#15202B] hover:bg-[#1E2A37] text-white rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 border border-white/5 transition-all shadow-lg active:scale-95">
            <Plus size={16} /> {t("admin.dynamic_form.new_category")}
          </button>
        </div>
      </aside>
    </>
  );
};

export default DynamicFormSidebar;
