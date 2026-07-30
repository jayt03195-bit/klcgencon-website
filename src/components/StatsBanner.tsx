import React from 'react';

export const StatsBanner: React.FC = () => {
  return (
    <section className="bg-[#F5F3EF] border-y border-gray-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-gray-300/60">
          
          {/* Stat 1 */}
          <div className="p-4 space-y-2">
            <p className="text-stat-number text-[#D97A2B]">
              30+
            </p>
            <p className="font-heading font-bold text-lg text-[#13293D]">
              Years in the trades
            </p>
            <p className="text-sm text-[#5A6470] font-body">
              Mastering residential craftsmanship since 1995
            </p>
          </div>

          {/* Stat 2 */}
          <div className="p-4 pt-6 lg:pt-4 space-y-2">
            <p className="text-stat-number text-[#D97A2B]">
              5
            </p>
            <p className="font-heading font-bold text-lg text-[#13293D]">
              Trades under one license
            </p>
            <p className="text-sm text-[#5A6470] font-body">
              Carpentry, electrical, plumbing, tile & masonry
            </p>
          </div>

          {/* Stat 3 */}
          <div className="p-4 pt-6 lg:pt-4 space-y-2">
            <p className="text-stat-number text-[#D97A2B]">
              1995
            </p>
            <p className="font-heading font-bold text-lg text-[#13293D]">
              Building since 1995
            </p>
            <p className="text-sm text-[#5A6470] font-body">
              Over three decades of continuous trade experience
            </p>
          </div>

          {/* Stat 4 */}
          <div className="p-4 pt-6 lg:pt-4 space-y-2">
            <p className="text-stat-number text-[#D97A2B]">
              100%
            </p>
            <p className="font-heading font-bold text-lg text-[#13293D]">
              Licensed, bonded & insured
            </p>
            <p className="text-sm text-[#5A6470] font-body">
              Full liability coverage and strict code compliance
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};
