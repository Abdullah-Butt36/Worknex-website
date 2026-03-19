import React from "react";
import Navbar from "./Navbar";
import FilterSidebar from "./FilterSidebar";
import OpportunityFeed from "./OpportunityFeed";
import { useTranslation } from "react-i18next";

const OpportunityLayout = () => {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col">
      <Navbar />

      <div className="flex-grow w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-[280px] shrink-0">
            <FilterSidebar />
          </aside>

          <main className="flex-1">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[#1e293b]">
                {t("opportunity.available_title")}
              </h1>
              <p className="text-gray-500 text-sm mt-1 font-medium">
                {t("opportunity.available_subtitle")}
              </p>
            </div>

            <OpportunityFeed />
          </main>
        </div>
      </div>
    </div>
  );
};

export default OpportunityLayout;
