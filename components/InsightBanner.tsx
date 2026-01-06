
import React from 'react';
import { DailyInsight } from '../types';

interface InsightBannerProps {
  insight: DailyInsight;
  onClose: () => void;
}

const InsightBanner: React.FC<InsightBannerProps> = ({ insight, onClose }) => {
  return (
    <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[90%] md:w-[600px] z-30 animate-in slide-in-from-top duration-500">
      <div className="bg-white/90 backdrop-blur-md border border-blue-100 shadow-2xl rounded-3xl p-6 flex items-start gap-4">
        <div className={`p-3 rounded-2xl shrink-0 ${insight.type === 'bible' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}`}>
          {insight.type === 'bible' ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          )}
        </div>
        <div className="flex-1">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">
            {insight.type === 'bible' ? 'Biblical Wisdom' : 'Daily Insight'}
          </p>
          <p className="text-gray-800 leading-relaxed font-medium">
            "{insight.content}"
          </p>
          {insight.reference && (
            <p className="text-sm font-bold text-blue-600 mt-2">— {insight.reference}</p>
          )}
        </div>
        <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    </div>
  );
};

export default InsightBanner;
