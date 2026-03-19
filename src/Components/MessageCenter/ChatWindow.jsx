import React, { useState, useRef } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  MoreVertical,
  Paperclip,
  Smile,
  Image as ImageIcon,
  Download,
  MoreHorizontal,
  SendHorizontal,
  X,
  FileText as FileIcon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const ChatWindow = ({ chatData, onBack }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [inputText, setInputText] = useState("");
  const [attachments, setAttachments] = useState([]);

  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  if (!chatData) return <div className="flex-1 bg-[#060B15]" />;

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      setAttachments([...attachments, ...files]);
    }
  };

  const removeAttachment = (indexToRemove) => {
    setAttachments(attachments.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="flex flex-col h-full bg-[#060B15] overflow-hidden w-full max-w-full">
      {/* --- HEADER --- */}
      <header className="min-h-[75px] md:h-[85px] px-3 md:px-8 border-b border-gray-800/40 flex items-center justify-between bg-[#060B15]/90 backdrop-blur-md z-30 shrink-0 py-2 md:py-0">
        <div className="flex items-center gap-2 md:gap-4 min-w-0 flex-1">
          <button
            onClick={onBack}
            className="md:hidden p-2 -ml-1 text-gray-400 hover:text-white transition-colors shrink-0"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="relative shrink-0">
            <div className="w-9 h-9 md:w-11 md:h-11 bg-gradient-to-tr from-[#1f2937] to-[#111827] rounded-full shrink-0 border border-gray-700/50 flex items-center justify-center font-bold text-white shadow-xl text-sm">
              {chatData.client.charAt(0)}
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 md:w-3 md:h-3 bg-[#10B981] rounded-full border-[2px] border-[#060B15] shadow-sm"></div>
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-[14px] md:text-[16px] font-[700] text-white tracking-tight truncate leading-tight">
              {chatData.title}
            </h3>

            <div className="flex flex-col md:flex-row md:items-center gap-y-1 md:gap-x-3 mt-1">
              <div className="flex items-center gap-1.5">
                <span className="flex items-center gap-1 text-[9px] md:text-[11px] text-[#10B981] font-[700] whitespace-nowrap uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse shadow-[0_0_5px_#10B981]"></span>
                  {t("chat_window.active_conversation")}
                </span>
              </div>
              <span className="hidden md:block text-gray-300 text-[14px]">
                •
              </span>
              <div className="flex items-center gap-1 text-[9px] md:text-[11px] font-[600] text-gray-500 whitespace-nowrap">
                <span className="md:hidden text-gray-700 mr-1">—</span>
                {t("chat_window.direct_relationship")}
                <span className="text-gray-400 ml-1">
                  {t("chat_window.client")}
                </span>
                <span className="text-[10px] mx-0.5">↔️</span>
                <span className="text-gray-400">
                  {t("chat_window.provider")}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 md:gap-3 shrink-0 ml-2">
          <button className="hidden flex items-center gap-1.5 bg-[#10B981]/10 text-[#10B981] px-2 md:px-4 py-1.5 md:py-2 rounded-lg md:rounded-xl text-[10px] md:text-[11px] font-[700] border border-[#10B981]/20 hover:bg-[#10B981]/20 transition-all">
            <CheckCircle2 size={14} />
            <span className=" sm:inline">{t("chat_window.mark_complete")}</span>
          </button>
          <button
            onClick={() => navigate("/client-payment-gate")}
            className="hidden flex items-center gap-1.5 bg-white/5 text-gray-300 p-2 md:px-4 md:py-2 rounded-lg md:rounded-xl border border-gray-800 hover:bg-white/10 transition-all shadow-sm"
            title={t("chat_window.view_contract")}
          >
            <FileText size={16} className="text-gray-400" />
            <span className="hidden sm:inline text-[10px] md:text-[11px] font-[700]">
              {t("chat_window.view_contract")}
            </span>
          </button>
          <button className="p-1 md:p-2 text-gray-500 hover:text-white transition-colors">
            <MoreVertical size={20} />
          </button>
        </div>
      </header>

      {/* --- MESSAGES AREA (iPhone SE Optimized) --- */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden px-2.5 sm:px-4 md:px-10 py-6 md:py-8 space-y-6 md:space-y-8 no-scrollbar scroll-smooth w-full">
        <div className="flex justify-center mb-6 md:mb-10">
          <span className="bg-[#111827] text-gray-500 text-[9px] md:text-[10px] font-[800] px-4 md:px-5 py-1.5 rounded-full uppercase tracking-[0.2em] border border-gray-800/30">
            {t("chat_window.today")}
          </span>
        </div>

        {/* INCOMING GROUP - Restricted max-w for SE */}
        <div className="flex gap-2.5 md:gap-4 max-w-[85%] md:max-w-[80%] items-start">
          <div className="w-7 h-7 md:w-9 md:h-9 bg-gray-800 rounded-full shrink-0 border border-gray-700 mt-1 flex items-center justify-center text-[10px] md:text-[12px] font-bold text-gray-400">
            {chatData.client.charAt(0)}
          </div>
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex items-center gap-2 md:gap-3 mb-0.5 px-0.5">
              <span className="text-[12px] md:text-[13px] font-[700] text-white truncate">
                {chatData.client}
              </span>
              <span className="text-[9px] md:text-[10px] text-gray-600 font-[500]">
                10:30 AM
              </span>
            </div>

            <div className="bg-[#111827] p-3 md:p-4 rounded-2xl rounded-tl-none border border-gray-800/50 text-[#D1D5DB] text-[13px] md:text-[14px] leading-relaxed shadow-sm w-fit max-w-full break-words overflow-hidden">
              {t("chat_window.sample_messages.m1")}
            </div>

            {/* PDF Attachment Box (Adjusted for narrow screens) */}
            <div className="bg-[#111827] p-3 md:p-4 rounded-2xl border border-gray-800/50 space-y-3 md:space-y-4 w-full max-w-[260px] sm:w-[380px] md:w-[400px] shadow-md">
              <p className="text-[#D1D5DB] text-[13px] md:text-[14px] leading-relaxed break-words">
                {t("chat_window.sample_messages.m2")}
              </p>
              <div className="bg-[#060B15] p-2 md:p-3 rounded-xl border border-gray-800 group cursor-pointer hover:border-gray-700 transition-all flex items-center justify-between min-w-0">
                <div className="flex items-center gap-2 md:gap-3 min-w-0">
                  <div className="bg-red-500/10 p-1.5 md:p-2 rounded-lg border border-red-500/20 shrink-0">
                    <FileIcon className="text-red-500" size={16} md:size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] md:text-[13px] font-[700] text-white truncate">
                      Requerimientos.pdf
                    </p>
                    <p className="text-[8px] md:text-[10px] text-gray-500 font-[600]">
                      2.4 MB
                    </p>
                  </div>
                </div>
                <Download
                  size={15}
                  className="text-gray-500 group-hover:text-white shrink-0 ml-1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* OUTGOING GROUP - Restricted max-w for SE */}
        <div className="flex flex-col items-end gap-2 w-full">
          <div className="flex items-center gap-2 md:gap-3 mb-0.5 pr-1">
            <span className="text-[9px] md:text-[10px] text-gray-600 font-[500]">
              10:42 AM
            </span>
            <span className="text-[11px] md:text-[12px] font-[800] text-white uppercase tracking-wider">
              {t("chat_window.you")}
            </span>
          </div>

          <div className="bg-[#1D61E7] p-3 md:p-4 rounded-2xl rounded-tr-none max-w-[82%] md:max-w-[70%] text-white text-[13px] md:text-[14px] leading-relaxed shadow-lg break-words overflow-hidden">
            {t("chat_window.sample_messages.m3")}
          </div>

          <div className="bg-[#1D61E7] p-3 md:p-4 rounded-2xl rounded-tr-none max-w-[82%] md:max-w-[70%] text-white text-[13px] md:text-[14px] leading-relaxed shadow-lg break-words overflow-hidden">
            {t("chat_window.sample_messages.m4")}
          </div>

          <div className="flex items-center gap-1.5 mr-1 mt-0.5">
            <span className="text-[8px] md:text-[9px] text-gray-600 font-[800] uppercase tracking-tighter">
              READ
            </span>
            <div className="flex -space-x-1">
              <CheckCircle2
                size={12}
                className="text-[#1D61E7] fill-[#1D61E7]/10"
              />
              <CheckCircle2
                size={12}
                className="text-[#1D61E7] fill-[#1D61E7]/10"
              />
            </div>
          </div>
        </div>
      </div>

      {/* --- INPUT AREA --- */}
      <footer className="p-3 md:p-8 pt-2 shrink-0 w-full bg-[#060B15]">
        <div className="max-w-[900px] mx-auto bg-[#111827] border border-gray-800 rounded-[20px] md:rounded-[24px] p-2.5 md:p-4 focus-within:border-gray-700 transition-all shadow-2xl flex flex-col">
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2 pb-2 border-b border-gray-800/50">
              {attachments.map((file, idx) => (
                <div
                  key={idx}
                  className="relative flex items-center gap-2 bg-[#1F2937] border border-gray-700 rounded-lg p-1.5 max-w-[140px]"
                >
                  <FileIcon size={12} className="text-blue-500 shrink-0" />
                  <span className="text-[10px] text-gray-300 truncate">
                    {file.name}
                  </span>
                  <button
                    onClick={() => removeAttachment(idx)}
                    className="text-gray-500 hover:text-red-500 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={t("chat_window.placeholder")}
            className="w-full bg-transparent border-none outline-none text-white text-[13px] md:text-[14px] resize-none h-[40px] md:h-[60px] no-scrollbar py-1"
          ></textarea>

          <div className="flex items-center justify-between mt-2 border-t border-gray-800/50 pt-3">
            <div className="flex items-center gap-4 md:gap-5 text-gray-500">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="hover:text-white transition-colors"
              >
                <Paperclip size={18} />
              </button>
              <button
                onClick={() => imageInputRef.current?.click()}
                className="hover:text-white transition-colors"
              >
                <ImageIcon size={18} />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                className="hidden"
                multiple
              />
              <input
                type="file"
                ref={imageInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
                multiple
              />
              <button className="hidden xs:block hover:text-white transition-colors">
                <Smile size={18} />
              </button>
            </div>

            <button className="bg-[#1D61E7] text-white px-4 py-2 rounded-xl text-[12px] font-[700] flex items-center gap-2 active:scale-95 transition-all shadow-lg">
              {t("chat_window.send")}
              <SendHorizontal size={14} />
            </button>
          </div>
        </div>
        <p className="text-center text-gray-600 text-[10px] mt-2 font-[600] opacity-50 uppercase tracking-tighter">
          {t("chat_window.input_note")}
        </p>
      </footer>
    </div>
  );
};

export default ChatWindow;
