import React from "react";
import {
  Heart,
  Info,
  MapPin,
  Briefcase,
  DollarSign,
  Calendar,
  ExternalLink,
  Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Sidebar = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      {/* 1. Pricing Card */}
      <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-6">
        <div className="mb-6">
          <p className="text-gray-400 text-xs mb-1">{t('project_plan.est_budget_title')}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold">80 - 120</span>
            <span className="text-gray-400 font-medium">UF</span>
          </div>
        </div>

        <div className="space-y-3">
          <button 
            onClick={() => navigate("/submit-proposal")}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition"
          >
            {t('project_plan.submit_proposal')}
            <span className="text-xl">→</span>
          </button>
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition">
            <Heart className="w-4 h-4" />
            {t('project_plan.save_request')}
          </button>
        </div>
        <p className="text-[10px] text-gray-500 text-center mt-3">
          {t('project_plan.save_request_note')}
        </p>

        {/* Status Info */}
        <div className="mt-8 space-y-4 pt-6 border-t border-gray-800">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">{t('project_plan.status')}</span>
            <span className="text-green-500 flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              {t('project_plan.receiving_proposals')}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">{t('project_plan.last_activity')}</span>
            <span className="text-gray-300">{t('project_plan.last_activity_value')}</span>
          </div>
        </div>
      </div>

      {/* 2. Client Info Card */}
      <div className="bg-[#1e293b]/50 border border-gray-800 rounded-2xl p-6">
        <h3 className="font-bold mb-6">{t('project_plan.about_client')}</h3>

        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 bg-gray-700 rounded-full overflow-hidden">
            <img
              src="https://ui-avatars.com/api/?name=Tech+Nova&background=random"
              alt="Client"
            />
          </div>
          <div>
            <h4 className="font-bold text-sm">TechNova Solutions</h4>
            <div className="flex items-center gap-1 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${i === 4 ? "fill-none" : "fill-current"}`}
                />
              ))}
              <span className="text-gray-400 text-xs ml-1">4.9</span>
            </div>
          </div>
        </div>

        {/* Client Stats List */}
        <div className="space-y-4">
          <div className="flex gap-3">
            <MapPin className="w-4 h-4 text-gray-500 shrink-0" />
            <div>
              <p className="text-xs font-semibold">Madrid, España</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Briefcase className="w-4 h-4 text-gray-500 shrink-0" />
            <div>
              <p className="text-xs font-semibold">24 {t('project_plan.completed_services')}</p>
              <p className="text-[10px] text-gray-500">{t('project_plan.completed')}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <DollarSign className="w-4 h-4 text-gray-500 shrink-0" />
            <div>
              <p className="text-xs font-semibold">4.500+ UF</p>
              <p className="text-[10px] text-gray-500">{t('project_plan.total_spent')}</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Calendar className="w-4 h-4 text-gray-500 shrink-0" />
            <div>
              <p className="text-xs font-semibold">Nov 2021</p>
              <p className="text-[10px] text-gray-500">{t('project_plan.member_since')}</p>
            </div>
          </div>
        </div>

        <button className="w-full mt-6 text-blue-500 text-sm font-semibold hover:underline flex items-center justify-center gap-1">
          {t('project_plan.view_full_profile')}
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
