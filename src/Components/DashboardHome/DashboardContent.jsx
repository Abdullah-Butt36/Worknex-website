import React from "react";
import {
  Bell,
  ArrowRight,
  CheckCircle2,
  Lock,
  Clock,
  DollarSign,
  MessageSquare,
  Filter,
  MoreHorizontal,
  Diamond,
  Code2,
  BrainCircuit,
  Palette,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const DashboardContent = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <div className="w-full bg-[#F8FAFC]">
      <div className="max-w-[1300px] mx-auto py-8 pt-24 lg:pt-10 px-6 md:px-10">
        {/* 1. Header Section - Fixed alignment for Desktop & Mobile */}
        <div className="flex flex-row items-center justify-between mb-10 w-full gap-4">
          <div className="flex-1 min-w-0">
            <h1 className="text-[26px] md:text-[32px] font-[700] text-[#1A202C] leading-tight tracking-tight truncate">
              {t("dashboard.hello")}, {t("dashboard.user_name")}
            </h1>
            <p className="text-[#718096] text-[17px] md:text-[15px] mt-1 font-medium truncate">
              {t("dashboard.manage_ops")}
            </p>
          </div>

          <div className="flex-shrink-0">
            <button className="p-2.5 bg-white rounded-full border border-gray-100 shadow-sm text-gray-400 relative hover:text-[#1D61E7] transition-all">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>

        {/* 2. Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          <StatCard
            title={t("dashboard.stats_available_opps")}
            value="24"
            tag={t("dashboard.stats_specialty")}
            tagColor="bg-[#DCFCE7] text-[#166534]"
            tagIcon={<Filter size={12} fill="currentColor" />}
            bgText="travel_"
          />
          <StatCard
            title={t("dashboard.stats_prop_used")}
            value="8"
            subValue={`/ 15 ${t("dashboard.stats_available")}`}
            progress={55}
            bgText="send"
          />
          <StatCard
            title={t("dashboard.stats_active_services")}
            value="3"
            tag={t("dashboard.stats_in_progress")}
            tagColor="bg-[#EBF2FF] text-[#1D61E7]"
            tagIcon={
              <div className="bg-[#1D61E7] rounded-full p-0.5">
                <MoreHorizontal
                  size={10}
                  className="text-white"
                  strokeWidth={3}
                />
              </div>
            }
            bgText="engine"
          />
          <StatCard
            title={t("dashboard.stats_active_plan")}
            value={t("dashboard.stats_pro_plan")}
            subValue={t("dashboard.stats_renew_in", { days: 18 })}
            link={t("dashboard.stats_view_plan")}
            route="/subscription"
            bgText="verified"
          />
        </div>

        {/* 3. Main Columns Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="xl:col-span-8 space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-[21px] font-[700] text-[#1A202C]">
                {t("dashboard.opps_for_you")}
              </h2>
              <button
                onClick={() => navigate("/opportunities-feed")}
                className="text-[#1D61E7] font-bold text-[14px] hover:underline"
              >
                {t("dashboard.view_all")}
              </button>
            </div>

            <JobCard
              title={t("dashboard.job_1_title")}
              company="TechCorp Solutions"
              location={t("dashboard.remote")}
              desc={t("dashboard.job_1_desc")}
              tag={t("dashboard.included_plan")}
              price={`${t("dashboard.budget")} $3k - $5k`}
              time={`${t("dashboard.published")} ${t("common.time_ago_2h")}`}
              icon={<Code2 size={22} />}
              iconColor="bg-[#EBF2FF] text-[#1D61E7]"
              t={t}
            />

            <JobCard
              title={t("dashboard.job_2_title")}
              company="InnovateX"
              location={t("dashboard.hybrid")}
              desc={t("dashboard.job_2_desc")}
              tag={t("dashboard.requires_premium")}
              tagStyle="bg-[#FEF3C7] text-[#92400E]"
              price={`${t("dashboard.budget")} $5k+`}
              time={`${t("dashboard.published")} ${t("common.time_ago_5h")}`}
              icon={<BrainCircuit size={22} />}
              iconColor="bg-[#F3E8FF] text-[#7E22CE]"
              t={t}
            />

            <JobCard
              title={t("dashboard.job_3_title")}
              company="Grupo Financiero A."
              location={t("dashboard.remote")}
              desc={t("dashboard.job_3_desc")}
              tag={t("dashboard.included_plan")}
              price={`${t("dashboard.budget")} $2.5k - $4k`}
              time={`${t("dashboard.published")} ${t("common.time_ago_1d")}`}
              icon={<Palette size={22} />}
              iconColor="bg-[#E0F2FE] text-[#0EA5E9]"
              t={t}
            />
          </div>

          {/* Right Column */}
          <div className="xl:col-span-4 space-y-6">
            <div className="bg-[#1E293B] rounded-[24px] p-9 m-7 text-white relative overflow-visible shadow-xl shadow-slate-200">
              <h3 className="font-semibold text-[22px] mb-4 flex items-center gap-2 relative z-10">
                <Diamond
                  size={20}
                  className="text-[#3B82F6]"
                  fill="#3B82F6"
                  strokeWidth={2.5}
                />
                {t("dashboard.pro_plan_title")}
              </h3>

              <p className="text-slate-400 text-[14px] mb-6 leading-relaxed relative z-10 font-medium">
                {t("dashboard.pro_plan_desc")}
              </p>

              <ul className="space-y-4 mb-8 text-[13px] text-slate-300 relative z-10 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-green-400" /> 15{" "}
                  {t("dashboard.pro_plan_item_1")}
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-green-400" />{" "}
                  {t("dashboard.pro_plan_item_2")}
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="text-green-400" />{" "}
                  {t("dashboard.pro_plan_item_3")}
                </li>
                <li className="flex items-center gap-2.5 text-slate-500 font-semibold opacity-60">
                  <Lock size={18} /> {t("dashboard.pro_plan_item_4")}
                </li>
              </ul>

              <button
                onClick={() => navigate("/subscription")}
                className="w-full bg-[#1D61E7] py-3.5 rounded-full font-[700] text-[14px] hover:bg-blue-600 active:scale-95 transition-all relative z-10"
              >
                {t("dashboard.update_to_premium")}
              </button>

              <div className="absolute -top-14 -right-14 w-35 h-35 bg-[#3B82F6] opacity-10 rounded-full z-0"></div>
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-[#3B82F6] opacity-20 rounded-full blur-2xl z-0"></div>
            </div>

            <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm">
              <h3 className="font-bold text-[#1A202C] mb-4 text-[16px]">
                {t("dashboard.recent_activity")}
              </h3>
              <ActivityItem
                title={t("dashboard.activity_1_title")}
                sub={t("dashboard.activity_1_sub")}
                time={t("common.time_ago_2h")}
                icon={<Clock size={16} />}
              />
              <ActivityItem
                title={t("dashboard.activity_2_title")}
                sub={t("dashboard.activity_2_sub")}
                time={t("common.yesterday")}
                icon={<MessageSquare size={16} />}
                isNew
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- StatCard Component ---
const StatCard = ({
  title,
  value,
  subValue,
  tag,
  tagColor,
  tagIcon,
  progress,
  link,
  route,
  bgText,
}) => {
  const navigate = useNavigate();
  const isPlan = title === "Plan Activo" || title === "Active Plan";
  return (
    <div className="bg-white p-5 rounded-[24px] border border-gray-100 shadow-sm relative overflow-hidden h-[155px] flex flex-col justify-between group">
      <div className="absolute top-[-15px] right-[-15px] pointer-events-none select-none z-0">
        <div className="w-[105px] h-[105px] bg-[#EBF2FF] rounded-full flex items-center justify-center pt-4 pr-4">
          <span className="text-[18px] font-[700] text-[#1D61E7] ">
            {bgText}
          </span>
        </div>
      </div>
      <div className="relative z-10">
        <p className="text-[#718096] text-[13px] font-[700] mb-2">{title}</p>
        <div className="flex flex-col">
          <span
            className={`font-[900] text-[#1A202C] tracking-tight leading-[1.1] ${isPlan ? "text-[20px]" : "text-[30px]"}`}
          >
            {value}
          </span>
          {subValue && (
            <span
              className={`text-[#94A3B8] font-[700] ${isPlan ? "text-[12px] mt-1" : "text-[12px] ml-1"}`}
            >
              {subValue}
            </span>
          )}
        </div>
      </div>
      <div className="relative z-10 mt-auto">
        {tag && (
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-[800] ${tagColor} inline-flex items-center gap-1.5`}
          >
            {tagIcon ? (
              tagIcon
            ) : (
              <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
            )}
            {tag}
          </span>
        )}
        {progress && (
          <div className="mt-3">
            <div className="w-full h-[6px] bg-[#F1F5F9] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1D61E7] rounded-full"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        {link && (
          <button
            onClick={() => {
              if (route) navigate(route);
            }}
            className="text-[#1D61E7] text-[13px] font-[800] flex items-center gap-1 mt-2 hover:gap-2 transition-all"
          >
            {link} <ArrowRight size={14} strokeWidth={3} />
          </button>
        )}
      </div>
    </div>
  );
};

// --- JobCard Component ---
const JobCard = ({
  title,
  company,
  location,
  desc,
  tag,
  tagStyle,
  price,
  time,
  icon,
  iconColor,
  t,
}) => (
  <div className="bg-white p-6 rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="flex gap-4">
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconColor}`}
        >
          {icon}
        </div>
        <div>
          <h3 className="font-[700] text-[18px] text-[#1A202C] tracking-tight">
            {title}
          </h3>
          <p className="text-[13px] text-[#718096] font-semibold">
            {company} • {location}
          </p>
        </div>
      </div>
      <span
        className={`px-3 py-1.5 rounded-full text-[11px] font-[800] ${tagStyle || "bg-[#DCFCE7] text-[#166534]"}`}
      >
        {tag}
      </span>
    </div>
    <p className="text-[#4A5568] text-[14px] mb-6 leading-relaxed font-medium">
      {desc}
    </p>
    <div className="flex items-center gap-6 text-[12px] text-[#94A3B8] font-[700]">
      <span className="flex items-center gap-1.5">
        <Clock size={16} /> {time}
      </span>
      <span className="flex items-center gap-1.5">
        <DollarSign size={16} /> {price}
      </span>
    </div>
  </div>
);

// --- ActivityItem Component ---
const ActivityItem = ({ title, sub, time, icon, isNew }) => (
  <div className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
    <div className="flex items-center gap-3.5">
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center ${isNew ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-500"}`}
      >
        {icon}
      </div>
      <div>
        <h4 className="text-[14px] font-[700] text-[#1A202C]">{title}</h4>
        <p className="text-[12px] text-[#94A3B8] font-semibold">{sub}</p>
      </div>
    </div>
    <span className="text-[11px] text-[#94A3B8] font-[700]">{time}</span>
  </div>
);

export default DashboardContent;
