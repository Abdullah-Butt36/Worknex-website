import React, { useState, useRef } from "react";
import { Upload, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const FooterSection = ({ onUpload }) => {
  const { t } = useTranslation();
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (onUpload && e.dataTransfer.files.length) {
      onUpload(e);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    if (onUpload && e.target.files.length) {
      // Wrap in a fake drop event structure so onUpload can read .dataTransfer.files
      const wrappedEvent = {
        dataTransfer: { files: e.target.files },
      };
      onUpload(wrappedEvent);
      // Reset input so same file can be uploaded again
      e.target.value = "";
    }
  };

  return (
    <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch pb-10">
      {/* 1. DRAG & DROP ZONE */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        className={`
          lg:col-span-2 border-2 border-dashed rounded-[32px] p-12 
          flex flex-col items-center justify-center transition-all duration-300 group cursor-pointer select-none
          ${
            isDragging
              ? "border-blue-500 bg-blue-500/10 scale-[1.01]"
              : "border-slate-800 bg-[#0f172a]/20 hover:bg-[#1D61E7]/5 hover:border-[#1D61E7]/50"
          }
        `}
      >
        <div
          className={`
          w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-500 shadow-xl
          ${isDragging ? "bg-blue-500 text-white animate-bounce" : "bg-slate-800 text-slate-400 group-hover:text-blue-500"}
        `}
        >
          <Upload size={28} />
        </div>

        <h3 className="text-lg font-bold text-slate-200 mb-2">
          {isDragging
            ? t("personal_doc.footer.dropzone.drop")
            : t("personal_doc.footer.dropzone.drag")}
        </h3>

        <p className="text-sm text-slate-500 text-center max-w-sm font-medium leading-relaxed mb-4">
          {t("personal_doc.footer.dropzone.private_notice")}
        </p>

        <span className="text-xs text-slate-600 border border-slate-700 px-4 py-1.5 rounded-full group-hover:border-blue-500/50 group-hover:text-blue-400 transition-all">
          {t("personal_doc.footer.dropzone.click_to_select")}
        </span>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* 2. PREMIUM PLAN CARD */}
      <div className="bg-[#161e2d] border border-slate-800 rounded-[32px] p-8 relative overflow-hidden flex flex-col justify-between group">
        {/* Background Decorative Glow */}
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-600/10 rounded-full blur-3xl group-hover:bg-blue-600/20 transition-all duration-700"></div>

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-2 bg-yellow-500/10 rounded-lg">
              <Zap size={18} className="text-yellow-500 fill-yellow-500" />
            </div>
            <h3 className="text-xl font-black text-white">
              {t("personal_doc.footer.premium.title")}
            </h3>
          </div>

          <p className="text-sm text-slate-400 leading-relaxed font-medium">
            {t("personal_doc.footer.premium.desc")}
          </p>
        </div>

        <div className="mt-8 relative z-10">
          <button
            onClick={() => navigate("/subscription")}
            className="w-full bg-[#1e293b] hover:bg-slate-700 text-white py-4 rounded-2xl text-[13px] font-bold transition-all active:scale-95 border border-slate-700 shadow-lg flex items-center justify-center gap-2"
          >
            {t("personal_doc.footer.premium.manage_btn")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
