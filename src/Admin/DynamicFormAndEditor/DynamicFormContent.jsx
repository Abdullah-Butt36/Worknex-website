import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  GripVertical,
  Copy,
  Trash2,
  X,
  MousePointer2,
  Plus,
  Eye,
  Rocket,
  Settings,
  ChevronDown,
} from "lucide-react";

const DynamicFormContent = () => {
  const { t } = useTranslation();
  const [formFields, setFormFields] = useState([
    {
      id: 1,
      question: "What is the severity of the problem?",
      type: "Options Selector",
      options: ["High", "Medium", "Low"],
      logic: "If High, then Mark as High Priority",
    },
    {
      id: 2,
      question: "Describe the incident",
      type: "Long Text",
      options: [],
      logic: null,
    },
    {
      id: 3,
      question: "Internal Escalation (Admin use only)",
      type: "Options Selector",
      options: ["Yes", "No"],
      logic: "If Yes, then Notify Senior Support",
      isInternal: true,
    },
  ]);

  const addNewQuestion = () => {
    const newField = {
      id: Date.now(),
      question: "",
      type: "Short Text",
      options: [],
      logic: null,
    };
    setFormFields([...formFields, newField]);
  };

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in duration-700 pb-24">
      {/* --- HEADER TITLE SECTION --- */}
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-white text-2xl md:text-3xl font-bold tracking-tight truncate">
              {t("admin.dynamic_form.incident_report")}
            </h1>
            <span className="bg-[#EAB308]/10 text-[#EAB308] text-[10px] md:text-[13px] font-black font-semibold px-2 py-1 mt-1 rounded border border-[#EAB308]/20 shrink-0">
              {t("admin.dynamic_form.draft")}
            </span>
          </div>
          <p className="text-slate-500 text-xs md:text-sm max-w-xl leading-relaxed">
            {t("admin.dynamic_form.config_fields_logic")}
          </p>
        </div>

        <div className="flex gap-3 w-full lg:w-auto">
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-[#15202B] text-white px-4 md:px-5 py-2.5 rounded-xl border border-white/5 text-[11px] md:text-[13px] font-bold hover:bg-[#1E2A37] transition-all">
            <Eye size={16} />{" "}
            <span className=" xs:inline">
              {t("admin.dynamic_form.preview")}
            </span>
          </button>
          <button className="flex-1 lg:flex-none flex items-center justify-center gap-2 bg-[#2563EB] text-white px-4 md:px-5 py-2.5 rounded-xl text-[11px] md:text-[13px] font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20">
            <Rocket size={16} />{" "}
            <span className=" xs:inline">
              {t("admin.dynamic_form.publish_changes")}
            </span>
          </button>
        </div>
      </div>

      {/* --- DYNAMIC CARDS LIST --- */}
      <div className="space-y-4 md:space-y-6">
        {formFields.map((field) => (
          <div
            key={field.id}
            className="bg-[#111C26] rounded-[20px] md:rounded-[24px] border border-white/5 overflow-hidden shadow-2xl group animate-in slide-in-from-bottom-4 duration-500"
          >
            {field.isInternal && (
              <div className="bg-blue-500/5 px-6 md:px-8 py-2 border-b border-white/5 text-center sm:text-left">
                <span className="text-[12.5px] md:text-[15px] font-bold text-blue-500 ">
                  {t("admin.dynamic_form.internal_use")}
                </span>
              </div>
            )}

            <div className="p-5 md:p-8 space-y-6 md:space-y-8">
              <div className="flex flex-col sm:flex-row items-start gap-4 md:gap-6">
                <div className="flex sm:flex-col items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                  <GripVertical className="text-slate-700 cursor-grab group-hover:text-slate-400 transition-colors shrink-0" />
                  <div className="flex sm:flex-col gap-4">
                    <button
                      className="text-slate-600 hover:text-white transition-colors"
                      title={t("admin.content.duplicate") || "Duplicate"}
                    >
                      <Copy size={18} />
                    </button>
                    <button
                      className="text-slate-600 hover:text-red-400 transition-colors"
                      title={t("admin.content.delete") || "Delete"}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button className="text-slate-600 hover:text-blue-500 transition-colors">
                      <Settings size={18} />
                    </button>
                  </div>
                </div>

                <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 w-full">
                  {/* Question Field */}
                  <div className="md:col-span-8 space-y-3">
                    <label className="text-[12px] md:text-[15px] font-black font-semibold text-slate-500 ">
                      {t("admin.dynamic_form.question_label")}
                    </label>
                    <input
                      className="w-full bg-[#080E14] border border-white/5 rounded-xl py-3 px-4 md:px-5 text-white text-[14px] md:text-[15px] focus:border-blue-500/40 outline-none transition-all placeholder:text-slate-800"
                      placeholder={t(
                        "admin.dynamic_form.write_question_placeholder",
                      )}
                      defaultValue={field.question}
                    />
                  </div>

                  {/* Type Field Dropdown */}
                  <div className="md:col-span-4 space-y-3">
                    <label className="text-[12px] md:text-[16px] font-black  text-slate-600 block">
                      {t("admin.dynamic_form.field_type")}
                    </label>
                    <div className="w-full bg-[#080E14] border border-white/5 rounded-xl py-3 px-4 md:px-5 text-slate-400 text-[14px] md:text-[15px] flex items-center justify-between cursor-pointer hover:border-white/10 transition-all">
                      <span className="truncate">{field.type}</span>
                      <ChevronDown
                        size={18}
                        className="text-slate-700 shrink-0"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Options Section */}
              {field.options && field.options.length > 0 && (
                <div className="sm:pl-12 space-y-4">
                  <p className="text-[12px] md:text-[16px] font-semibold font-black  text-slate-500">
                    {t("admin.dynamic_form.configured_options")}
                  </p>
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {field.options.map((opt, i) => (
                      <span
                        key={i}
                        className="bg-[#080E14] border border-white/5 text-slate-300 px-3 md:px-4 py-2 rounded-xl text-[12px] md:text-[13px] flex items-center gap-2 md:gap-3"
                      >
                        {opt}
                        <X
                          size={14}
                          className="text-slate-600 cursor-pointer hover:text-white transition-colors"
                        />
                      </span>
                    ))}
                    <button className="text-blue-500 text-[11px] md:text-[12px] font-bold px-3 md:px-4 py-2 hover:bg-blue-500/5 rounded-xl transition-all border border-dashed border-blue-500/20">
                      + {t("admin.dynamic_form.add_option")}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Logic Bar Footer */}
            <div className="bg-black/25 px-5 md:px-10 py-4 md:py-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 md:gap-4 w-full sm:w-auto">
                <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/10 shrink-0">
                  <MousePointer2 size={16} className="text-blue-500" />
                </div>
                <p className="text-[12px] md:text-[13px] text-slate-500 truncate">
                  {t("admin.dynamic_form.logic_label")}{" "}
                  <span className="text-white font-bold">
                    {field.logic || t("admin.dynamic_form.continue")}
                  </span>
                </p>
              </div>
              <button className="w-full sm:w-auto text-blue-500 text-[12px] md:text-[14px] font-black font-semibold hover:text-blue-400 transition-colors py-2 sm:py-0">
                {t("admin.dynamic_form.edit_logic")}
              </button>
            </div>
          </div>
        ))}

        {/* --- ADD NEW QUESTION BUTTON --- */}
        <button
          onClick={addNewQuestion}
          className="w-full py-10 md:py-14 border-2 border-dashed border-white/5 rounded-[24px] md:rounded-[32px] flex flex-col items-center justify-center gap-3 md:gap-4 text-slate-600 hover:border-blue-500/30 hover:bg-blue-500/[0.02] hover:text-blue-400 transition-all group"
        >
          <div className="w-12 h-12 md:w-14 md:h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-blue-500/10 transition-all border border-white/5 shadow-inner shrink-0">
            <Plus size={24} md:size={28} />
          </div>
          <span className="text-[14px] md:text-[15px] font-bold tracking-tight px-4 text-center">
            {t("admin.dynamic_form.add_new_question")}
          </span>
        </button>
      </div>

      {/* --- STATUS BAR --- */}
      <div className="mt-8 mb-6 flex justify-center sm:justify-end">
        <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#0B1219] border border-white/10 px-4 md:px-6 py-3 rounded-2xl md:rounded-full shadow-xl w-full sm:w-auto">
          <div className="flex items-center gap-2">
            <span className="bg-white/10 px-2 py-0.5 rounded text-white font-bold text-[10px]">
              ⌘ S
            </span>
            <span className="text-[13px] font-black font-semibold text-slate-500 ">
              {t("admin.dynamic_form.save")}
            </span>
          </div>
          <div className="hidden sm:block h-5 w-[1px] bg-white/10 mx-1" />
          <span className="text-[10px] md:text-[11px] font-medium text-slate-600 italic">
            {t("admin.dynamic_form.last_saved_prefix")}:
            {t("admin.dynamic_form.last_saved_time")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DynamicFormContent;
