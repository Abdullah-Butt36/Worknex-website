import React, { useState, useRef } from "react";
import {
  Cloud,
  Search,
  ChevronDown,
  FileText,
  Download,
  Trash2,
  UploadCloud,
  X,
  CheckCircle,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import FooterSection from "./FooterSection";

const getFileType = (name) => {
  const ext = name.split(".").pop().toLowerCase();
  if (ext === "pdf") return "pdf";
  if (["doc", "docx"].includes(ext)) return "doc";
  if (["xls", "xlsx"].includes(ext)) return "xls";
  return "zip";
};

// Helper: Bytes ko readable format mein convert karne ke liye
const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

// Types ke colors define kiye hain (Dark theme ke liye subtle opacity ke sath)
const typeColors = {
  pdf: "bg-red-500/10 text-red-400",
  doc: "bg-blue-500/10 text-blue-400",
  xls: "bg-green-500/10 text-green-400",
  zip: "bg-orange-500/10 text-orange-400",
};

const DocumentLibrary = () => {
  const { t } = useTranslation();

  // Initial Dummy Data
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: "Contrato de Servicios_v2.pdf",
      sub: "Legal • Privado",
      origin: "Documento",
      date: "12 Oct, 2023",
      size: "2.4 MB",
      type: "pdf",
    },
    {
      id: 2,
      name: "Brief de Solicitud - Redesign.docx",
      sub: "Solicitud",
      origin: "Solicitud",
      date: "10 Oct, 2023",
      size: "845 KB",
      type: "doc",
    },
    {
      id: 3,
      name: "Presupuesto Q4 2023.xlsx",
      sub: "Finanzas • Privado",
      origin: "Subida",
      date: "08 Oct, 2023",
      size: "1.8 MB",
      type: "xls",
    },
    {
      id: 4,
      name: "Assets de Marketing.zip",
      sub: "Marketing",
      origin: "Chat",
      date: "05 Oct, 2023",
      size: "156 MB",
      type: "zip",
    },
    {
      id: 5,
      name: "Factura #00459 - Diseño Web.pdf",
      sub: "Facturación",
      origin: "Facturación",
      date: "01 Oct, 2023",
      size: "150 KB",
      type: "pdf",
    },
  ]);

  const [search, setSearch] = useState("");
  const [uploadedToast, setUploadedToast] = useState(null);
  const fileInputRef = useRef(null);

  // File add karne ka logic
  const addFiles = (files) => {
    const newDocs = Array.from(files).map((file, i) => ({
      id: Date.now() + i,
      name: file.name,
      sub: t("personal_doc.table.origin_user_upload", {
        defaultValue: "Subida de usuario",
      }),
      origin: t("personal_doc.table.origin_user_upload", {
        defaultValue: "Subida de usuario",
      }),
      date: new Date().toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      size: formatSize(file.size),
      type: getFileType(file.name),
    }));
    setDocuments((prev) => [...newDocs, ...prev]);

    setUploadedToast(
      t("personal_doc.toast.uploaded", { count: newDocs.length }),
    );
    setTimeout(() => setUploadedToast(null), 3000);
  };

  const handleUpload = (e) => {
    if (e.dataTransfer?.files?.length) addFiles(e.dataTransfer.files);
  };

  const handleDelete = (id) =>
    setDocuments((prev) => prev.filter((d) => d.id !== id));

  const filtered = documents.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="animate-in fade-in duration-700 pb-20">
      {/* --- UPLOAD TOAST --- */}
      {uploadedToast && (
        <div className="fixed top-6 right-6 z-[999] flex items-center gap-3 bg-[#1D61E7] text-white px-5 py-3 rounded-xl shadow-2xl animate-in slide-in-from-top duration-300">
          <CheckCircle size={18} />
          <span className="text-sm font-semibold">{uploadedToast}</span>
        </div>
      )}

      {/* --- 1. HEADER & STORAGE SECTION --- */}
      <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-12">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3 tracking-tight text-white">
            {t("personal_doc.library_title")}
          </h1>
          <p className="text-slate-500 max-w-xl text-sm md:text-base leading-relaxed">
            {t("personal_doc.library_desc")}
          </p>
        </div>

        {/* Storage Stats Card */}
        <div className="w-full lg:w-72 bg-[#161e2d] border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-500">
              <Cloud size={20} />
            </div>
            <div className="flex-1">
              <div className="flex justify-between text-[14px] font-semibold  mb-1">
                <span className="text-slate-200">
                  {t("personal_doc.storage.title")}
                </span>
                <span className="text-slate-400">1.2 GB / 5 GB</span>
              </div>
              <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-[24%] shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000"></div>
              </div>
            </div>
          </div>
          <p className="text-[12px] text-slate-500 leading-tight ">
            {t("personal_doc.storage.growth_notice")}
          </p>
        </div>
      </div>

      {/* --- 2. ACTION BAR (Search & Upload) --- */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            size={18}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("personal_doc.search_files_placeholder")}
            className="w-full bg-[#161e2d] border border-slate-800 rounded-xl py-3.5 pl-12 pr-10 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-slate-200"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
            >
              <X size={15} />
            </button>
          )}
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-[#161e2d] border border-slate-800 px-4 py-3.5 rounded-xl flex items-center gap-2 text-sm text-slate-300 hover:bg-slate-800 transition-all font-medium">
            {t("personal_doc.action_bar.all_files")} <ChevronDown size={16} />
          </button>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="bg-[#1D61E7] hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl flex items-center gap-2 text-sm font-bold shadow-lg shadow-blue-900/20 transition-all active:scale-95 whitespace-nowrap"
          >
            <UploadCloud size={18} /> {t("personal_doc.action_bar.upload_btn")}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            className="hidden"
            onChange={(e) => e.target.files.length && addFiles(e.target.files)}
          />
        </div>
      </div>

      {/* --- 3. DOCUMENTS CONTAINER (Responsive Table/Cards) --- */}
      <div className="bg-[#0f172a]/50 border border-slate-800/50 rounded-[28px] overflow-hidden shadow-2xl">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-600">
            <div className="p-6 bg-slate-800/30 rounded-full mb-4">
              <FileText size={48} className="opacity-20" />
            </div>
            <p className="font-bold text-lg text-slate-400">
              {t("personal_doc.empty_state.title")}
            </p>
            <p className="text-sm mt-1">{t("personal_doc.empty_state.desc")}</p>
          </div>
        ) : (
          <>
            {/* --- DESKTOP TABLE VIEW (md: visible) --- */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-800/80 text-[11px] uppercase tracking-[0.15em] text-slate-500 font-extrabold">
                    <th className="px-8 py-6">
                      {t("personal_doc.table.name")}
                    </th>
                    <th className="px-8 py-6">
                      {t("personal_doc.table.origin")}
                    </th>
                    <th className="px-8 py-6">
                      {t("personal_doc.table.date")}
                    </th>
                    <th className="px-8 py-6">
                      {t("personal_doc.table.size")}
                    </th>
                    <th className="px-8 py-6 text-right">
                      {t("personal_doc.table.actions")}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {filtered.map((doc) => (
                    <tr
                      key={doc.id}
                      className="hover:bg-blue-500/[0.02] transition-colors group"
                    >
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-4">
                          <div
                            className={`p-3 rounded-2xl ${typeColors[doc.type] || typeColors.zip}`}
                          >
                            <FileText size={20} />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[14px] font-bold text-slate-200 group-hover:text-blue-400 transition-colors truncate max-w-xs">
                              {doc.name}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-1">
                              {doc.sub}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="px-3 py-1.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                          {doc.origin}
                        </span>
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-400">
                        {doc.date}
                      </td>
                      <td className="px-8 py-5 text-sm text-slate-400">
                        {doc.size}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                          <button className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                            <Download size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(doc.id)}
                            className="p-2 hover:bg-red-500/10 rounded-lg text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* --- MOBILE CARD VIEW (md: hidden) --- */}
            <div className="md:hidden divide-y divide-slate-800/40">
              {filtered.map((doc) => (
                <div
                  key={doc.id}
                  className="p-5 space-y-4 active:bg-slate-800/20 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`p-3 rounded-xl ${typeColors[doc.type] || typeColors.zip} shrink-0`}
                    >
                      <FileText size={22} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-slate-200 truncate">
                        {doc.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {doc.sub}
                      </p>
                    </div>
                    {/* Action buttons are always visible on mobile */}
                    <div className="flex gap-1 shrink-0">
                      <button className="p-2 text-slate-400 hover:text-blue-400 active:scale-90 transition-all">
                        <Download size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        className="p-2 text-slate-400 hover:text-red-500 active:scale-90 transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex gap-2">
                      <span className="px-2.5 py-1 bg-slate-800/50 border border-slate-700/50 rounded-md text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        {doc.origin}
                      </span>
                      <span className="text-[11px] text-slate-500 self-center">
                        {doc.size}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-500 font-medium italic opacity-70">
                      {doc.date}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* --- FOOTER SECTION (Drag & Drop UI) --- */}
      <div className="mt-12">
        <FooterSection onUpload={handleUpload} />
      </div>
    </div>
  );
};

export default DocumentLibrary;
