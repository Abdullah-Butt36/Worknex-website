import React from 'react';
import { DollarSign, Calendar, MapPin, Lock, Zap, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const OpportunityFeed = () => {    
  const navigate = useNavigate();
  const { t } = useTranslation();
  const opportunities = [
    {
      id: 1,
      tag: t('opportunity.tags.web'),
      title: t('opportunity.jobs.job_1_title'),
      budget: `$5,000 - $8,000 USD`,
      duration: t('common.months_3'),
      location: t('common.remote_latam'),
      desc: t('opportunity.jobs.job_1_desc'),
      time: t('common.time_ago_2h'),
      isPremium: false,
    },
    {
      id: 2,
      tag: t('opportunity.tags.strategic'),
      title: t('opportunity.jobs.job_2_title'),
      budget: '$10k - $15k',
      duration: t('common.months_6'),
      location: null,
      desc: t('opportunity.jobs.job_2_desc'),
      time: t('common.time_ago_45m'),
      isPremium: true,
    },
    {
      id: 3,
      tag: t('opportunity.tags.marketing'),
      title: t('opportunity.jobs.job_3_title'),
      budget: `$2,500 / ${t('subscription.monthly').toLowerCase()}`,
      duration: t('common.indefinite'),
      location: t('common.hybrid_bogota'),
      desc: t('opportunity.jobs.job_3_desc'),
      time: t('common.yesterday'),
      isPremium: false,
    },
    {
      id: 4,
      tag: t('opportunity.tags.mobile'),
      title: t('opportunity.jobs.job_4_title'),
      budget: '$20k - $30k',
      duration: t('common.months_8'),
      location: t('dashboard.remote'),
      desc: t('opportunity.jobs.job_4_desc'),
      time: t('common.time_ago_3h'),
      isPremium: true,
    }
  ];

  return (
    <div className="space-y-6">
      {/* Sorting Header */}
      <div className="flex justify-end mb-4">
        <div className="flex items-center gap-2 text-sm text-gray-400">
          <span>{t('opportunity.sort_by')}:</span>
          <div className="bg-gray-200 h-7 w-28 rounded-full border border-gray-300 cursor-pointer"></div>
        </div>
      </div>

      {opportunities.map((opp) => (
        <div key={opp.id} className="relative bg-white border border-gray-100 rounded-[32px] p-6 md:p-8 shadow-sm transition-all hover:shadow-md overflow-hidden">
          
          {/* Card Content */}
          <div className={opp.isPremium ? "blur-[1px] pointer-events-none select-none opacity-40" : ""}>
            <div className="flex justify-between items-start mb-4">
              <div className="flex flex-wrap gap-2">
                <span className={`px-3 py-1 text-[10px] font-bold rounded-full uppercase ${
                  opp.tag.includes('Marketing') ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {opp.tag}
                </span>
                {!opp.isPremium && (
                  <span className="px-3 py-1 bg-green-50 text-green-600 text-[10px] font-bold rounded-full flex items-center gap-1 uppercase">
                    <Zap className="w-3 h-3 fill-current" /> {t('opportunity.included_in_plan')}
                  </span>
                )}
              </div>
              <span className="text-xs text-gray-400 font-medium whitespace-nowrap">{opp.time}</span>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-[#1e293b] mb-4">
              {opp.title}
            </h2>

            <div className="flex flex-wrap gap-5 text-sm text-gray-500 mb-6 font-medium">
              <div className="flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-gray-400" /> {opp.budget}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" /> {opp.duration}
              </div>
              {opp.location && (
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-gray-400" /> {opp.location}
                </div>
              )}
            </div>

            <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-2">
              {opp.desc}
            </p>

            <div className="flex items-center justify-between border-t border-gray-50 pt-6">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white"></div>
                {opp.id === 1 && <div className="w-8 h-8 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-gray-400">+2</div>}
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => navigate('/proposal-soft-gate')}
                  className="text-sm font-bold text-[#1e293b] hover:text-blue-600"
                >
                  {t('opportunity.view_details')}
                </button>
                <button 
                  onClick={() => navigate('/submit-proposal')}
                  className="px-7 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-full flex items-center gap-2 "
                >
                  {t('opportunity.apply_now')} <Send className="w-4 h-4 rotate-45" />
                </button>
              </div>
            </div>
          </div>

          {/* Premium Lock Overlay */}
          {opp.isPremium && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mb-4 border border-yellow-200 shadow-sm">
                <Lock className="w-7 h-7 text-yellow-600" />
              </div>
              <h3 className="text-lg font-bold text-[#1e293b] mb-2">{t('opportunity.premium_available')}</h3>
              <p className="text-sm text-gray-500 max-w-[260px] mb-6 font-medium">
                {t('opportunity.premium_exclusive')}
              </p>
              <button 
                onClick={() => navigate('/subscription')}
                className="px-6 py-3 bg-[#0b111e] hover:bg-black text-white text-[13px] font-bold rounded-xl flex items-center gap-2 shadow-xl transition-transform active:scale-95"
              >
                <Zap className="w-4 h-4 text-yellow-400 fill-current" /> {t('opportunity.upgrade_to_view')} 
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default OpportunityFeed;
