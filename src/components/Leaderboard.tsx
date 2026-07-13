/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Trophy, Medal, Award, ArrowUp, Star, CircleAlert } from 'lucide-react';
import { LeaderboardRecord } from '../types';

interface LeaderboardProps {
  entries: LeaderboardRecord[];
  isLoading: boolean;
}

export default function Leaderboard({ entries, isLoading }: LeaderboardProps) {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter entries based on search term
  const filteredEntries = entries.filter(entry =>
    entry.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sorting: highest postTestScore first, then highest improvement, then alphabetical
  const sortedEntries = [...filteredEntries].sort((a, b) => {
    if (b.postTestScore !== a.postTestScore) {
      return b.postTestScore - a.postTestScore;
    }
    return b.improvement - a.improvement;
  });

  return (
    <div className="glass-panel rounded-[24px] p-6 md:p-8 max-w-4xl mx-auto shadow-xl border border-white/30 relative overflow-hidden" id="leaderboard-section">
      {/* Background Decor */}
      <div className="absolute -top-10 -left-10 w-32 h-32 bg-amber-200 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/20 pb-5 mb-6 gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
            <Trophy className="w-7 h-7 text-amber-500 animate-bounce" />
            ตารางคะแนนเกียรติยศ (Leaderboard)
          </h2>
          <p className="text-xs text-slate-600 font-medium">
            ทำเนียบแสดงสถิติลำดับคะแนนสูงสุดหลังบทเรียน พร้อมสถิติพัฒนาการที่โดดเด่น
          </p>
        </div>

        {/* Real-time Search Box */}
        <div className="relative w-full md:w-64" id="search-container">
          <input
            type="text"
            placeholder="ค้นหาชื่อผู้เรียนแบบทันที..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/40 backdrop-blur-sm pl-10 pr-4 py-2.5 rounded-2xl border border-white/30 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100 text-xs text-slate-800 transition-all font-sans font-semibold shadow-inner"
            id="search-input"
          />
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-500" />
        </div>
      </div>

      {/* Loading Overlay State */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-12 gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs text-slate-500 font-semibold animate-pulse">กำลังประมวลผลดึงอันดับคะแนน...</p>
        </div>
      ) : sortedEntries.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-center">
          <CircleAlert className="w-12 h-12 text-slate-300 mb-2" />
          <p className="text-sm font-bold">ไม่พบข้อมูลผู้เรียนในอันดับ</p>
          <p className="text-xs mt-1">ลองป้อนคำค้นหาอื่น หรือเป็นผู้ทดสอบคนแรกเพื่อรับรางวัล!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="leaderboard-table">
            <thead>
              <tr className="border-b border-white/20 text-[11px] font-extrabold text-slate-500 tracking-wider uppercase">
                <th className="py-3 px-4 text-center w-16">อันดับ</th>
                <th className="py-3 px-4">ชื่อ - นามสกุล</th>
                <th className="py-3 px-4 text-center">ก่อนเรียน</th>
                <th className="py-3 px-4 text-center">หลังเรียน</th>
                <th className="py-3 px-4 text-center">พัฒนาการ</th>
                <th className="py-3 px-4 text-center">ระดับคุณภาพ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/20 text-xs">
              <AnimatePresence>
                {sortedEntries.map((record, index) => {
                  const rank = index + 1;
                  // Color rankings
                  let rankBadge = null;
                  let rowStyle = "hover:bg-blue-50/40";
                  if (rank === 1) {
                    rankBadge = (
                      <div className="inline-flex items-center justify-center w-7 h-7 bg-amber-500 text-white rounded-full font-bold text-xs shadow-md shadow-amber-200">
                        <Medal className="w-4 h-4" />
                      </div>
                    );
                    rowStyle = "bg-amber-50/40 hover:bg-amber-50/60 font-bold border-l-4 border-l-amber-500";
                  } else if (rank === 2) {
                    rankBadge = (
                      <div className="inline-flex items-center justify-center w-7 h-7 bg-slate-400 text-white rounded-full font-bold text-xs shadow-md shadow-slate-200">
                        <Medal className="w-4 h-4" />
                      </div>
                    );
                    rowStyle = "bg-slate-50/30 hover:bg-slate-50/50 border-l-4 border-l-slate-400";
                  } else if (rank === 3) {
                    rankBadge = (
                      <div className="inline-flex items-center justify-center w-7 h-7 bg-amber-700/80 text-white rounded-full font-bold text-xs shadow-md shadow-amber-800/10">
                        <Medal className="w-4 h-4" />
                      </div>
                    );
                    rowStyle = "bg-amber-900/5 hover:bg-amber-900/10 border-l-4 border-l-amber-700/80";
                  } else {
                    rankBadge = (
                      <span className="font-mono text-slate-500 font-bold text-xs">
                        {rank}
                      </span>
                    );
                  }

                  // Determine color of badge
                  let ratingColor = "bg-slate-100 text-slate-700";
                  if (record.rating === "ยอดเยี่ยม" || record.rating === "ดีมาก") {
                    ratingColor = "bg-emerald-50 text-emerald-700 border border-emerald-200";
                  } else if (record.rating === "ผ่านเกณฑ์" || record.rating === "ดี") {
                    ratingColor = "bg-blue-50 text-blue-700 border border-blue-200";
                  } else {
                    ratingColor = "bg-amber-50 text-amber-700 border border-amber-200";
                  }

                  return (
                    <motion.tr
                      key={`${record.name}-${index}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, delay: Math.min(index * 0.05, 0.5) }}
                      className={`transition-colors duration-200 ${rowStyle}`}
                      id={`leaderboard-row-${index}`}
                    >
                      <td className="py-4 px-4 text-center align-middle">
                        {rankBadge}
                      </td>
                      <td className="py-4 px-4 font-sans text-slate-800 font-semibold align-middle">
                        {record.name}
                      </td>
                      <td className="py-4 px-4 text-center align-middle font-mono font-semibold text-slate-500">
                        {record.preTestScore} / 10
                      </td>
                      <td className="py-4 px-4 text-center align-middle font-mono font-bold text-blue-600 text-sm">
                        {record.postTestScore} / 10
                      </td>
                      <td className="py-4 px-4 text-center align-middle font-mono font-semibold text-emerald-600">
                        <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-[11px] font-bold">
                          <ArrowUp className="w-3.5 h-3.5" />
                          +{record.improvement}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center align-middle">
                        <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold ${ratingColor}`}>
                          <Star className="w-3 h-3 fill-current" />
                          {record.rating}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
