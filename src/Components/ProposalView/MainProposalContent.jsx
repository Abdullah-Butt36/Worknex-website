import React, { useState } from 'react';
import { FileText, Calendar, Clock, Flag, Link as LinkIcon, Edit3, Trash2, CheckCircle2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const MainProposalContent = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);

  // Get milestones from translations
  const milestones = t('proposals.sample_milestones', { returnObjects: true }) || [];

  const handleWithdrawProposal = () => {
    if(window.confirm(t('proposals.withdraw_confirm'))) {
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        navigate('/proposal-history');
      }, 2500);
    }
  };

  return (
    <>
    <div className="space-y-10 text-white">
      {/* 1. Header Section */}
      <section>
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
            {t('project_plan.title')}
          </h1>
          <span className="px-3 mt-3 py-1 bg-blue-600/20 text-blue-400 border border-blue-600/30 rounded-full text-xs font-bold tracking-widest uppercase">
            ● {t('proposals.status_sent')}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" /> <span>{t('proposals.sent_on', { date: '24 Oct, 2023' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" /> <span>{t('proposals.expires_in', { days: '6' })}</span>
          </div>
        </div>
      </section>

      {/* 2. Carta de Presentación */}
      <section>
        <div className="flex items-center gap-3 mb-4">
          <FileText className="w-5 h-5 text-blue-500" />
          <h2 className="text-xl font-bold">{t('proposals.cover_letter')}</h2>
        </div>
        <div className="bg-[#1e293b]/40 border border-gray-800 rounded-2xl p-6 md:p-8">
          <div className="space-y-4 text-gray-400 leading-relaxed text-sm md:text-base">
            <p>{t('proposals.sample_cover_letter.greeting')}</p>
            <p>{t('proposals.sample_cover_letter.p1')}</p>
            <p>{t('proposals.sample_cover_letter.p2')}</p>
            <p>{t('proposals.sample_cover_letter.closing')}</p>
          </div>
        </div>
      </section>

      {/* 3. Hitos del Proyecto (Responsive Table) */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Flag className="w-5 h-5 text-blue-500" />
          <h2 className="text-xl font-bold">{t('proposals.project_milestones')}</h2>
        </div>
        <div className="overflow-x-auto bg-[#1e293b]/20 rounded-2xl border border-gray-800">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-800 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-semibold">{t('proposals.description')}</th>
                <th className="px-6 py-4 font-semibold">{t('proposals.delivery_date')}</th>
                <th className="px-6 py-4 font-semibold text-right">{t('proposals.amount')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {milestones.map((m, idx) => (
                <tr key={idx} className="hover:bg-gray-800/30 transition-colors">
                  <td className="px-6 py-5 text-sm font-medium">{m.desc}</td>
                  <td className="px-6 py-5 text-sm text-gray-400">{m.date}</td>
                  <td className="px-6 py-5 text-sm font-bold text-right">{m.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Archivos Adjuntos */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <LinkIcon className="w-5 h-5 text-blue-500" />
          <h2 className="text-xl font-bold">{t('proposals.attached_files')}</h2>
        </div>
        <div className="flex items-center gap-4 p-4 bg-[#1e293b]/40 border border-gray-800 rounded-xl w-fit group cursor-pointer hover:border-gray-600 transition-all">
          <div className="p-3 bg-red-500/20 rounded-lg group-hover:scale-110 transition-transform">
            <FileText className="w-6 h-6 text-red-500" />
          </div>
          <div>
            <p className="text-sm font-bold uppercase tracking-tight">Portafolio_Fintech.pdf</p>
            <p className="text-xs text-gray-500 tracking-wider">2.4 MB</p>
          </div>
        </div>
      </section>

      {/* 5. Bottom Actions */}
      <section className="flex flex-wrap items-center gap-6 pt-6 border-t border-gray-800">
        <button 
          onClick={() => navigate('/proposal-history')}
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95"
        >
          {t('proposals.edit_proposal')}
        </button>
        <button 
          onClick={handleWithdrawProposal}
          className="flex items-center gap-2 text-gray-500 hover:text-red-400 font-semibold transition-colors"
        >
          <Trash2 className="w-5 h-5" />
          {t('proposals.withdraw_proposal')}
        </button>
      </section>
    </div>

    {/* Custom Toast Notification Overlay */}
    {showToast && (
      <div className="fixed top-24 right-4 md:right-8 lg:right-10 z-[2000] animate-in slide-in-from-right fade-in duration-300">
        <div className="bg-[#111827] border border-red-500/30 shadow-2xl shadow-red-500/10 rounded-xl p-4 pr-12 flex items-start gap-3 relative">
          <div className="w-8 h-8 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
            <CheckCircle2 size={18} className="text-red-500" />
          </div>
          <div className="flex flex-col mt-0.5">
            <h4 className="text-white font-[700] text-[14px]">{t('proposals.withdraw_success')}</h4>
            <p className="text-gray-400 text-[12px] mt-0.5">{t('proposals.withdraw_success_msg')}</p>
          </div>
          <button 
            onClick={() => setShowToast(false)}
            className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    )}
    </>
  );
};

export default MainProposalContent;
