/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  TrendingUp, Star, Award, CheckCircle, Flame, 
  HelpCircle, RefreshCw, LogOut, ArrowRight, ClipboardCheck
} from 'lucide-react';

interface ScoreDashboardProps {
  preScore: number;
  postScore: number;
  onRestart: () => void;
  onLogout: () => void;
}

export default function ScoreDashboard({ preScore, postScore, onRestart, onLogout }: ScoreDashboardProps) {
  const improvement = postScore - preScore;
  const isImproved = improvement > 0;

  // Determine Quality Level and descriptions
  let rating = "ผ่านเกณฑ์";
  let badgeColor = "from-blue-400 to-indigo-500 shadow-blue-100";
  let advice = "คุณทำได้ดีตามมาตรฐานขั้นพื้นฐาน! หมั่นศึกษากลไกการส่งสัญญาณ I/O เพิ่มเติมเพื่อพัฒนาฝีมือต่อไปน้า";
  let iconEmoji = "🤖";

  if (postScore >= 9) {
    rating = "ยอดเยี่ยม";
    badgeColor = "from-amber-400 to-orange-500 shadow-amber-200";
    advice = "สุดยอดอัจฉริยะไอที! คุณเข้าใจการตัดสินใจและการดำเนินการของอุปกรณ์ต่อพ่วงอย่างลึกซึ้ง ไร้ที่ติ!";
    iconEmoji = "🏆";
  } else if (postScore === 8) {
    rating = "ดีมาก";
    badgeColor = "from-emerald-400 to-teal-500 shadow-emerald-100";
    advice = "เยี่ยมยอดมาก! มีความแม่นยำสูงในระดับหัวกะทิของห้องเรียน ปวช.1 สามารถเป็นที่ปรึกษาให้เพื่อนๆ ได้สบาย";
    iconEmoji = "🌟";
  } else if (postScore === 7) {
    rating = "ดี";
    badgeColor = "from-cyan-400 to-blue-500 shadow-blue-100";
    advice = "เก่งมากเลยครับ! ความเข้าใจดีเยี่ยมในเรื่องไดรเวอร์และพอร์ต ค้นคว้าเรื่องสัญญาณขัดจังหวะอีกนิดจะเฉียบคมมาก";
    iconEmoji = "👍";
  } else if (postScore >= 5) {
    rating = "ผ่านเกณฑ์";
    badgeColor = "from-indigo-400 to-purple-500 shadow-purple-100";
    advice = "ยินดีด้วยคุณผ่านเกณฑ์ประเมิน! หากทดลองทบทวนเนื้อหาในแท็ปความรู้และวิดีโอเพิ่มเติม จะคว้าคะแนนเต็มได้แน่นอน";
    iconEmoji = "✏️";
  } else {
    rating = "ควรปรับปรุง";
    badgeColor = "from-rose-400 to-red-500 shadow-rose-100";
    advice = "อย่าเพิ่งท้อแท้นะครับ! บทเรียนนี้ค่อนข้างเทคนิคอล แนะนำให้ย้อนดูคลิปสื่อนวัตกรรมในแท็ป 1-5 อีกครั้งแล้วมาลองใหม่น้า";
    iconEmoji = "💡";
  }

  // Calculate progress percentage
  const prePercentage = (preScore / 10) * 100;
  const postPercentage = (postScore / 10) * 100;

  return (
    <div className="glass-panel rounded-3xl p-6 md:p-8 max-w-3xl mx-auto shadow-xl border border-white/50 relative overflow-hidden" id="score-dashboard">
      {/* Background Ambience */}
      <div className="absolute -top-10 -right-10 w-36 h-36 bg-indigo-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

      {/* Header */}
      <div className="text-center mb-8 border-b border-blue-50 pb-6">
        <span className="text-[10px] font-bold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-widest">
          สรุปรายงานผลสัมฤทธิ์ทางการเรียน
        </span>
        <h2 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight mt-2">
          รายงานวิเคราะห์พัฒนาการผู้เรียน
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          เปรียบเทียบผลคะแนนก่อนและหลังเรียน พร้อมคำนวณการปรับปรุงตัวแบบเรียลไทม์
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch mb-8">
        {/* Quality Rating Card */}
        <div className="md:col-span-4 flex flex-col justify-center items-center text-center p-6 bg-slate-50/50 rounded-2xl border border-slate-100 relative overflow-hidden">
          <div className="text-5xl mb-3 animate-bounce duration-1000">{iconEmoji}</div>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">
            ระดับประเมินคุณภาพ
          </span>
          <div className={`px-4 py-1.5 bg-gradient-to-r ${badgeColor} text-white text-xs font-black rounded-full shadow-lg mb-3`}>
            {rating}
          </div>
          <p className="text-[11px] text-slate-500 italic leading-relaxed px-1">
            "{advice}"
          </p>
        </div>

        {/* Scores Meters comparison */}
        <div className="md:col-span-8 flex flex-col justify-between gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
          {/* Pre score Meter */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5 font-bold text-slate-500">
              <span className="flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4 text-slate-400" />
                คะแนนสอบก่อนเรียน (Pre-Test)
              </span>
              <span className="font-mono text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                {preScore} / 10
              </span>
            </div>
            <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${prePercentage}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-slate-400 h-full rounded-full"
              ></motion.div>
            </div>
          </div>

          {/* Post score Meter */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5 font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-blue-500 animate-pulse" />
                คะแนนสอบหลังเรียน (Post-Test)
              </span>
              <span className="font-mono text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md text-sm font-black">
                {postScore} / 10
              </span>
            </div>
            <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden shadow-inner">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${postPercentage}%` }}
                transition={{ duration: 1.1, ease: "easeOut", delay: 0.2 }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full rounded-full"
              ></motion.div>
            </div>
          </div>

          {/* Development Box */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-3.5 mt-1 text-xs">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              ดัชนีพัฒนาการด้านความรู้ (Improvement Index):
            </span>
            <span className={`font-mono font-black text-sm px-3 py-1 rounded-xl shadow-sm ${
              isImproved 
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' 
                : 'bg-slate-100 text-slate-500'
            }`}>
              {isImproved ? `+${improvement}` : `${improvement}`} คะแนน
            </span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center items-center border-t border-blue-50 pt-6">
        <button
          onClick={onRestart}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-2xl border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow transform hover:-translate-y-0.5 transition-all duration-300"
          id="btn-restart-lessons"
        >
          <RefreshCw className="w-4 h-4" />
          <span>ทบทวนและทำแบบทดสอบใหม่</span>
        </button>

        <button
          onClick={onLogout}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white font-extrabold rounded-2xl shadow-lg shadow-pink-100 hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300"
          id="btn-logout-panel"
        >
          <LogOut className="w-4 h-4" />
          <span>ออกจากระบบบัญชีผู้ใช้</span>
        </button>
      </div>
    </div>
  );
}
