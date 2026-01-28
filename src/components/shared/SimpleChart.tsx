import React from 'react';

interface ChartData {
  label: string;
  value: number;
  trend?: 'up' | 'down';
}

interface SimpleChartProps {
  data: ChartData[];
  title: string;
  color?: string;
}

const SimpleChart: React.FC<SimpleChartProps> = ({ data, title, color = 'emerald' }) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);

  return (
    <div className="frosted rounded-lg sm:rounded-xl p-4 sm:p-5 lg:p-6 border border-white/20 shadow-frost">
      <h3 className="text-base sm:text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => {
          const percentage = (item.value / maxValue) * 100;
          const isUp = item.trend === 'up';
          const isDown = item.trend === 'down';

          return (
            <div key={index} className="space-y-1">
              <div className="flex justify-between items-center text-xs sm:text-sm">
                <span className="text-white/80 font-medium">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold">{item.value}</span>
                  {isUp && (
                    <span className="text-emerald-400 flex items-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                    </span>
                  )}
                  {isDown && (
                    <span className="text-red-400 flex items-center">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    </span>
                  )}
                </div>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 sm:h-2.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    color === 'emerald'
                      ? 'bg-gradient-to-r from-emerald-500 to-emerald-600'
                      : color === 'green'
                      ? 'bg-gradient-to-r from-green-500 to-green-600'
                      : 'bg-gradient-to-r from-diamond-500 to-diamond-600'
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SimpleChart;
