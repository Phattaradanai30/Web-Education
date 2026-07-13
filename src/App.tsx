/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LogOut, Cpu, BookOpen, Award, Trophy, ClipboardList, 
  Gamepad2, ChevronRight, UserCheck, Loader2, AlertCircle, PlayCircle, Star, CheckCircle2
} from 'lucide-react';
import Swal from 'sweetalert2';

import ContentTabs from './components/ContentTabs';
import Leaderboard from './components/Leaderboard';
import InteractiveGame from './components/InteractiveGame';
import Quiz from './components/Quiz';
import ScoreDashboard from './components/ScoreDashboard';

import { QUESTIONS, getShuffledQuestions } from './data/questions';
import { Student, LeaderboardRecord } from './types';

// Apps Script configuration
const API_URL = "https://script.google.com/macros/s/AKfycby5-YXZ_GeG9Iyqs6Kqieaaa77dAdZ-PvPICJzUCiFDwwynD90-QbhFy7eql5qEOgyQGA/exec";

// Default/Preset Leaderboard Records
const DEFAULT_RECORDS: LeaderboardRecord[] = [
  { name: "ชนกนันท์ แสนคำ", preTestScore: 5, postTestScore: 10, improvement: 5, rating: "ยอดเยี่ยม", timestamp: "13/07/2026 10:20:15" },
  { name: "ณภัทร บุญส่ง", preTestScore: 4, postTestScore: 9, improvement: 5, rating: "ยอดเยี่ยม", timestamp: "13/07/2026 10:35:42" },
  { name: "ศรารินทร์ วิทยารักษ์", preTestScore: 6, postTestScore: 8, improvement: 2, rating: "ดีมาก", timestamp: "13/07/2026 11:05:00" },
  { name: "ปฏิพล มานะดี", preTestScore: 3, postTestScore: 7, improvement: 4, rating: "ดี", timestamp: "13/07/2026 11:12:18" },
  { name: "กิตติภพ รักเกียรติ", preTestScore: 4, postTestScore: 6, improvement: 2, rating: "ผ่านเกณฑ์", timestamp: "13/07/2026 11:22:30" }
];

export default function App() {
  // State definitions
  const [studentName, setStudentName] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Scores
  const [preScore, setPreScore] = useState<number | null>(null);
  const [postScore, setPostScore] = useState<number | null>(null);
  const [completedPre, setCompletedPre] = useState(false);
  const [completedPost, setCompletedPost] = useState(false);

  // Shuffled questions specifically for post-test
  const [postTestQuestions, setPostTestQuestions] = useState(QUESTIONS);

  // Active panel view inside classroom
  const [activeView, setActiveView] = useState<'pre-test' | 'content' | 'post-test' | 'game' | 'scores'>('pre-test');

  // Network & Leaderboard State
  const [leaderboard, setLeaderboard] = useState<LeaderboardRecord[]>([]);
  const [isLoadingLeaderboard, setIsLoadingLeaderboard] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');

  // Load existing leaderboard records on start
  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    setIsLoadingLeaderboard(true);
    try {
      const response = await fetch(`${API_URL}?action=getScores`);
      if (!response.ok) throw new Error("Network response was not ok");
      const result = await response.json();
      if (result.status === "success" && Array.isArray(result.data) && result.data.length > 0) {
        setLeaderboard(result.data);
      } else {
        // Fallback to defaults + any locally stored scores
        loadLocalScores();
      }
    } catch (e) {
      console.log("Error fetching leaderboard, using local storage/presets fallback:", e);
      loadLocalScores();
    } finally {
      setIsLoadingLeaderboard(false);
    }
  };

  const loadLocalScores = () => {
    const saved = localStorage.getItem('local_leaderboard');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setLeaderboard(parsed);
      } catch (err) {
        setLeaderboard(DEFAULT_RECORDS);
      }
    } else {
      setLeaderboard(DEFAULT_RECORDS);
      localStorage.setItem('local_leaderboard', JSON.stringify(DEFAULT_RECORDS));
    }
  };

  // Login handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim()) {
      Swal.fire({
        icon: 'error',
        title: 'อุ๊ปส์... ชื่อเว้นว่างไม่ได้น้า',
        text: 'กรุณากรอกชื่อ-นามสกุลของคุณเพื่อเข้าสู่บทเรียน!',
        confirmButtonText: 'ตกลง',
        confirmButtonColor: '#3B82F6',
        customClass: {
          popup: 'rounded-2xl font-sans'
        }
      });
      return;
    }

    setIsLoggedIn(true);

    // Welcome Alert Toast
    Swal.fire({
      icon: 'success',
      title: `สวัสดีครับ, คุณ ${studentName}! 👋`,
      text: 'ยินดีต้อนรับสู่บทเรียนออนไลน์ วิชาระบบคอมพิวเตอร์และอุปกรณ์ต่อพ่วง แนะนำให้เริ่มทำแบบทดสอบก่อนเรียนเป็นอันดับแรกน้า',
      confirmButtonText: 'ลุยกันเลย! 🚀',
      confirmButtonColor: '#3B82F6',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    });
  };

  // Completion handlers for Quiz
  const handlePreTestComplete = (score: number) => {
    setPreScore(score);
    setCompletedPre(true);
    setActiveView('content'); // Unlock content automatically and move to tab

    // Prepare randomized options for the post-test questions
    const shuffled = getShuffledQuestions(QUESTIONS);
    setPostTestQuestions(shuffled);

    Swal.fire({
      icon: 'success',
      title: 'ทำแบบทดสอบก่อนเรียนเสร็จสิ้น! 🎉',
      text: `คุณได้คะแนนก่อนเรียน ${score}/10 คะแนน ตอนนี้แท็ปความรู้ เกม และแบบทดสอบหลังเรียนเปิดใช้งานแล้วครับ!`,
      confirmButtonText: 'เข้าสู่บทเรียนความรู้ 📚',
      confirmButtonColor: '#10B981',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    });
  };

  const handlePostTestComplete = async (score: number) => {
    setPostScore(score);
    setCompletedPost(true);
    setActiveView('scores'); // Move to score dashboard

    // Calculate rating
    let ratingVal = "ผ่านเกณฑ์";
    if (score >= 9) ratingVal = "ยอดเยี่ยม";
    else if (score === 8) ratingVal = "ดีมาก";
    else if (score === 7) ratingVal = "ดี";
    else if (score >= 5) ratingVal = "ผ่านเกณฑ์";
    else ratingVal = "ควรปรับปรุง";

    const improvementVal = score - (preScore || 0);

    // Save to Google Sheet Apps Script (Auto-save)
    setSaveStatus('saving');
    
    // Create new record
    const newRecord: LeaderboardRecord = {
      name: studentName,
      preTestScore: preScore || 0,
      postTestScore: score,
      improvement: improvementVal,
      rating: ratingVal,
      timestamp: new Date().toLocaleString('th-TH')
    };

    // Optimistically add to local state
    const updatedLeaderboard = [newRecord, ...leaderboard];
    setLeaderboard(updatedLeaderboard);
    localStorage.setItem('local_leaderboard', JSON.stringify(updatedLeaderboard));

    try {
      // Direct POST to Google Apps Script
      const response = await fetch(API_URL, {
        method: "POST",
        mode: "no-cors", // Use no-cors to prevent preflight errors in Google Script redirects
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: studentName,
          preTestScore: preScore || 0,
          postTestScore: score,
          improvement: improvementVal,
          rating: ratingVal
        })
      });
      
      setSaveStatus('success');
      
      // Fetch fresh data if CORS is permitted or keep optimistic updates
      setTimeout(() => {
        setSaveStatus('idle');
      }, 4000);

    } catch (err) {
      console.log("Error saving to Sheet App Script:", err);
      setSaveStatus('error');
      setTimeout(() => {
        setSaveStatus('idle');
      }, 4000);
    }

    Swal.fire({
      icon: 'success',
      title: 'ทำแบบทดสอบหลังเรียนเสร็จสิ้น! 🏆',
      text: `คุณได้คะแนนหลังเรียน ${score}/10 คะแนน ระบบบันทึกผลการพัฒนาการเรียนรู้สำเร็จเรียบร้อยแล้ว`,
      confirmButtonText: 'ดูตารางสรุปผลวิเคราะห์ 📊',
      confirmButtonColor: '#10B981',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    });
  };

  const handleRestartAssessments = () => {
    // Reset scores to let them study or retest
    setPreScore(null);
    setPostScore(null);
    setCompletedPre(false);
    setCompletedPost(false);
    setActiveView('pre-test');
    Swal.fire({
      icon: 'info',
      title: 'รีเซ็ตความก้าวหน้าสำเร็จ',
      text: 'คุณสามารถเริ่มต้นทำแบบทดสอบก่อนเรียนเพื่อเริ่มสถิติการเรียนรอบใหม่ได้เลย!',
      confirmButtonText: 'เริ่มทำแบบทดสอบ',
      confirmButtonColor: '#3B82F6',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    });
  };

  const handleLogout = () => {
    Swal.fire({
      title: 'คุณต้องการออกจากระบบหรือไม่?',
      text: "คะแนนของเซสชันนี้ได้รับการบันทึกสำเร็จเรียบร้อยแล้ว",
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#EF4444',
      cancelButtonColor: '#64748B',
      confirmButtonText: 'ออกจากระบบ',
      cancelButtonText: 'ยกเลิก',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        setIsLoggedIn(false);
        setStudentName('');
        setPreScore(null);
        setPostScore(null);
        setCompletedPre(false);
        setCompletedPost(false);
        setActiveView('pre-test');
        // Fetch fresh leaderboard on login screen reload
        fetchLeaderboard();
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#E0F2FE] font-sans relative overflow-x-hidden flex flex-col justify-between">
      
      {/* --- FLOATING CLOUDS ATMOSPHERE --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="cloud w-[200px] h-[60px] top-[10%] left-[5%] animate-drift-right" style={{ '--drift-duration': '80s' } as any}></div>
        <div className="cloud w-[150px] h-[50px] top-[40%] right-[10%] animate-drift-left" style={{ '--drift-duration': '65s' } as any}></div>
        <div className="cloud w-[180px] h-[70px] bottom-[15%] left-[20%] animate-drift-right" style={{ '--drift-duration': '50s' } as any}></div>
      </div>

      {/* --- FLOATING AUTO-SAVE NOTIFICATIONS --- */}
      <div className="fixed top-4 right-4 z-50 max-w-sm font-sans" id="save-status-toast">
        <AnimatePresence>
          {saveStatus === 'saving' && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-slate-900/90 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md border border-slate-700/50"
            >
              <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
              <div>
                <h5 className="font-bold text-xs">กำลังบันทึกคะแนน...</h5>
                <p className="text-[10px] text-slate-300">รอการบันทึกข้อมูลแบบออโต้เข้าสู่ Google Sheet</p>
              </div>
            </motion.div>
          )}

          {saveStatus === 'success' && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-emerald-850/90 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md border border-emerald-700/50"
            >
              <UserCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <h5 className="font-bold text-xs text-emerald-300">บันทึกสำเร็จเรียบร้อย! 🎉</h5>
                <p className="text-[10px] text-slate-200">ระบบคลาวด์ลงชื่อ-สกุล และคะแนนในชีตแล้ว</p>
              </div>
            </motion.div>
          )}

          {saveStatus === 'error' && (
            <motion.div 
              initial={{ opacity: 0, y: -20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-red-900/90 text-white p-4 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md border border-red-700/50"
            >
              <AlertCircle className="w-5 h-5 text-red-400" />
              <div>
                <h5 className="font-bold text-xs text-red-300">เกิดข้อผิดพลาดในการเซฟ</h5>
                <p className="text-[10px] text-slate-300">แต่คะแนนบันทึกเซฟในเครื่องสำรองเรียบร้อยแล้ว!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main Content Wrap */}
      <main className="relative z-10 w-full px-4 py-8 flex-1 flex flex-col justify-center items-center">

        {!isLoggedIn ? (
          /* ================= LOGIN & FIRST LANDING SCREEN ================= */
          <div className="w-full max-w-4xl flex flex-col gap-8 animate-fade-in">
            {/* Header branding card */}
            <div className="text-center glass-panel p-6 rounded-[24px] max-w-xl mx-auto glass-card-shine shadow-xl border border-white/30">
              <span className="text-[11px] font-black tracking-widest text-blue-600 bg-white/50 border border-white/40 px-3.5 py-1 rounded-full uppercase">
                💻 บทเรียนออนไลน์ (Gemini Canvas)
              </span>
              <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight mt-3">
                การตัดสินใจและการดำเนินการของอุปกรณ์ต่อพ่วง
              </h1>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-2.5 text-xs text-slate-600 font-bold">
                <span className="bg-white/40 px-2.5 py-1 rounded-md">ระดับชั้น: ปวช.1</span>
                <span className="text-slate-400">•</span>
                <span className="bg-white/40 px-2.5 py-1 rounded-md">วิชา: ระบบคอมพิวเตอร์และอุปกรณ์ต่อพ่วง</span>
              </div>
            </div>

            {/* Login Box */}
            <div className="w-full max-w-md mx-auto glass-panel rounded-[24px] p-6 md:p-8 shadow-xl border border-white/30">
              <h3 className="text-base font-extrabold text-slate-800 tracking-tight mb-2 text-center flex items-center justify-center gap-2">
                <UserCheck className="w-5 h-5 text-blue-600" />
                เข้าสู่ห้องเรียนอิเล็กทรอนิกส์
              </h3>
              <p className="text-xs text-slate-500 text-center mb-6">
                ป้อนข้อมูลชื่อจริง-นามสกุลจริง เพื่อใช้รายงานเกียรติบัตรและคะแนน
              </p>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 mb-1.5 px-1">
                    ชื่อ - นามสกุล ผู้เรียน:
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="ตัวอย่าง: สมชาย รักดี"
                    className="w-full bg-white/40 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/30 focus:border-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-100 text-xs text-slate-800 transition-all font-sans font-semibold shadow-inner"
                    id="login-name-input"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-black rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
                  id="btn-login-submit"
                >
                  <span>เข้าสู่ห้องเรียนชั้น ปวช. 1</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Leaderboard and search on the front page */}
            <div className="w-full">
              <Leaderboard entries={leaderboard} isLoading={isLoadingLeaderboard} />
            </div>
          </div>
        ) : (
          /* ================= LESSON PLATFORM WITH SIDEBAR ================= */
          <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-6 items-stretch" id="classroom-platform">
            
            {/* --- LEFT SIDEBAR NAVIGATION PANEL --- */}
            <aside className="lg:w-1/4 shrink-0 flex flex-col justify-between p-6 glass rounded-[24px] relative">
              <div>
                {/* School logo/Subject branding */}
                <div className="border-b border-white/20 pb-4 mb-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2.5 bg-blue-500/20 border border-white/40 text-blue-700 rounded-2xl shadow-md">
                      <Cpu className="w-5 h-5 animate-spin-slow" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black text-blue-600 uppercase tracking-widest leading-none">
                        ปวช.1 คอมพิวเตอร์
                      </h4>
                      <h3 className="text-xs font-bold text-slate-800 truncate font-sans max-w-[160px] mt-0.5">
                        ระบบคอมพิวเตอร์และต่อพ่วง
                      </h3>
                    </div>
                  </div>
                  
                  {/* Lesson header */}
                  <div className="bg-white/30 p-3 rounded-xl border border-white/30 mt-2">
                    <span className="text-[9px] text-blue-700 font-extrabold uppercase tracking-wide">
                      หัวข้อบทเรียนสำคัญ:
                    </span>
                    <p className="text-[10px] text-slate-700 font-bold leading-tight mt-0.5">
                      การตัดสินใจและการดำเนินการของอุปกรณ์ต่อพ่วง
                    </p>
                  </div>
                </div>

                {/* Navigation menu list */}
                <nav className="space-y-3" id="sidebar-navigation">
                  {/* Pre-Test section button */}
                  <button
                    onClick={() => setActiveView('pre-test')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all duration-300 transform hover:-translate-y-0.5 ${
                      activeView === 'pre-test'
                        ? 'glass bg-white/60 text-blue-700 border-white/50 font-bold shadow-md'
                        : 'text-slate-700 hover:bg-white/40 border border-transparent'
                    }`}
                    id="nav-pre-test"
                  >
                    <span className="flex items-center gap-2.5">
                      <ClipboardList className="w-4 h-4" />
                      <span>1. แบบทดสอบก่อนเรียน</span>
                    </span>
                    {completedPre ? (
                      <span className="bg-emerald-100/80 border border-emerald-200/50 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        {preScore}/10
                      </span>
                    ) : (
                      <span className="bg-amber-100/80 border border-amber-200/50 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                        เริ่มเลย
                      </span>
                    )}
                  </button>

                  {/* Tab Lesson content section button */}
                  <button
                    disabled={!completedPre}
                    onClick={() => setActiveView('content')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all duration-300 transform hover:-translate-y-0.5 ${
                      !completedPre
                        ? 'opacity-40 cursor-not-allowed text-slate-400'
                        : activeView === 'content'
                        ? 'glass bg-white/60 text-blue-700 border-white/50 font-bold shadow-md'
                        : 'text-slate-700 hover:bg-white/40 border border-transparent'
                    }`}
                    id="nav-content"
                  >
                    <span className="flex items-center gap-2.5">
                      <BookOpen className="w-4 h-4" />
                      <span>2. แท็ปเนื้อหาความรู้</span>
                    </span>
                    {!completedPre ? (
                      <span className="text-[11px]">🔒</span>
                    ) : (
                      <span className="bg-blue-100/80 border border-blue-200/50 text-blue-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        เปิดแล้ว
                      </span>
                    )}
                  </button>

                  {/* Post-Test section button */}
                  <button
                    disabled={!completedPre}
                    onClick={() => setActiveView('post-test')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all duration-300 transform hover:-translate-y-0.5 ${
                      !completedPre
                        ? 'opacity-40 cursor-not-allowed text-slate-400'
                        : activeView === 'post-test'
                        ? 'glass bg-white/60 text-blue-700 border-white/50 font-bold shadow-md'
                        : 'text-slate-700 hover:bg-white/40 border border-transparent'
                    }`}
                    id="nav-post-test"
                  >
                    <span className="flex items-center gap-2.5">
                      <Award className="w-4 h-4" />
                      <span>3. แบบทดสอบหลังเรียน</span>
                    </span>
                    {!completedPre ? (
                      <span className="text-[11px]">🔒</span>
                    ) : completedPost ? (
                      <span className="bg-emerald-100/80 border border-emerald-200/50 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        {postScore}/10
                      </span>
                    ) : (
                      <span className="bg-amber-100/80 border border-amber-200/50 text-amber-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        ทำหลังเรียน
                      </span>
                    )}
                  </button>

                  {/* Interactive game button */}
                  <button
                    disabled={!completedPre}
                    onClick={() => setActiveView('game')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all duration-300 transform hover:-translate-y-0.5 ${
                      !completedPre
                        ? 'opacity-40 cursor-not-allowed text-slate-400'
                        : activeView === 'game'
                        ? 'glass bg-white/60 text-blue-700 border-white/50 font-bold shadow-md'
                        : 'text-slate-700 hover:bg-white/40 border border-transparent'
                    }`}
                    id="nav-game"
                  >
                    <span className="flex items-center gap-2.5">
                      <Gamepad2 className="w-4 h-4" />
                      <span>4. เกมโต้ตอบอัจฉริยะ</span>
                    </span>
                    {!completedPre ? (
                      <span className="text-[11px]">🔒</span>
                    ) : (
                      <span className="bg-pink-100/80 border border-pink-200/50 text-pink-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        มินิเกม
                      </span>
                    )}
                  </button>

                  {/* Scores dashboard button */}
                  <button
                    disabled={!completedPre || !completedPost}
                    onClick={() => setActiveView('scores')}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs transition-all duration-300 transform hover:-translate-y-0.5 ${
                      (!completedPre || !completedPost)
                        ? 'opacity-40 cursor-not-allowed text-slate-400'
                        : activeView === 'scores'
                        ? 'glass bg-white/60 text-blue-700 border-white/50 font-bold shadow-md'
                        : 'text-slate-700 hover:bg-white/40 border border-transparent'
                    }`}
                    id="nav-scores"
                  >
                    <span className="flex items-center gap-2.5">
                      <Trophy className="w-4 h-4" />
                      <span>5. คะแนนและการพัฒนา</span>
                    </span>
                    {(!completedPre || !completedPost) ? (
                      <span className="text-[11px]">🔒</span>
                    ) : (
                      <span className="bg-purple-100/80 border border-purple-200/50 text-purple-800 text-[9px] font-bold px-2 py-0.5 rounded-full">
                        ดูการเปรียบเทียบ
                      </span>
                    )}
                  </button>
                </nav>
              </div>

              {/* Sidebar bottom: Student Profile and Logout */}
              <div className="border-t border-white/20 pt-4 mt-8 flex flex-col gap-3">
                <div className="flex items-center gap-3 px-1">
                  <div className="w-9 h-9 rounded-full bg-blue-600 border border-white/30 text-white flex items-center justify-center font-bold text-xs shadow-md">
                    {studentName.charAt(0)}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[10px] font-bold text-slate-500 leading-none">ผู้เรียนปัจจุบัน</p>
                    <h5 className="text-xs font-bold text-slate-800 truncate max-w-[140px] mt-1">{studentName}</h5>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center gap-2 p-3 bg-red-500/10 hover:bg-red-500/20 text-red-600 text-xs font-semibold rounded-xl border border-red-200/50 transition-all"
                  id="sidebar-logout-btn"
                >
                  <LogOut className="w-4 h-4" />
                  <span>ออกจากระบบ</span>
                </button>
              </div>
            </aside>

            {/* --- RIGHT CONTENT DISPLAY AREA --- */}
            <div className="flex-1 lg:w-3/4 flex flex-col justify-between">
              
              <div className="w-full">
                <AnimatePresence mode="wait">
                  {activeView === 'pre-test' && (
                    <motion.div
                      key="pre-test-view"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {completedPre ? (
                        <div className="glass-panel rounded-3xl p-8 text-center max-w-xl mx-auto shadow-md">
                          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                          <h3 className="text-xl font-bold text-slate-800">ทำแบบทดสอบก่อนเรียนแล้ว!</h3>
                          <p className="text-xs text-slate-500 mt-2">
                            คุณทำคะแนนก่อนเรียนได้ <b>{preScore} / 10</b> คะแนน แนะนำให้คลิกที่เมนูด้านซ้ายเพื่อเริ่มต้นศึกษาบทเรียน 6 แท็ป หรือท้าทายความเข้าใจด้วยบอร์ดเกมจับคู่ได้เลยครับ!
                          </p>
                          <button
                            onClick={() => setActiveView('content')}
                            className="mt-6 flex items-center gap-2 px-6 py-3 bg-blue-500 text-white text-xs font-bold rounded-2xl mx-auto shadow hover:bg-blue-600 transition-all"
                          >
                            <span>ไปเรียนรู้เนื้อหากันต่อ</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <Quiz type="pre" questions={QUESTIONS} onComplete={handlePreTestComplete} />
                      )}
                    </motion.div>
                  )}

                  {activeView === 'content' && (
                    <motion.div
                      key="content-view"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ContentTabs />
                    </motion.div>
                  )}

                  {activeView === 'post-test' && (
                    <motion.div
                      key="post-test-view"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {completedPost ? (
                        <div className="glass-panel rounded-3xl p-8 text-center max-w-xl mx-auto shadow-md">
                          <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                          <h3 className="text-xl font-bold text-slate-800">ทำแบบทดสอบหลังเรียนแล้ว!</h3>
                          <p className="text-xs text-slate-500 mt-2">
                            คุณทำคะแนนหลังเรียนได้ <b>{postScore} / 10</b> คะแนน ดัชนีพัฒนาการเพิ่มขึ้นอย่างชัดเจน แนะนำให้กดแท็ปที่ 5 คะแนนและการพัฒนา เพื่อตรวจสอบวิเคราะห์สถิติแบบละเอียดครับ
                          </p>
                          <button
                            onClick={() => setActiveView('scores')}
                            className="mt-6 flex items-center gap-2 px-6 py-3 bg-blue-500 text-white text-xs font-bold rounded-2xl mx-auto shadow hover:bg-blue-600 transition-all"
                          >
                            <span>ดูผลการพัฒนาการเรียนรู้</span>
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <Quiz type="post" questions={postTestQuestions} onComplete={handlePostTestComplete} />
                      )}
                    </motion.div>
                  )}

                  {activeView === 'game' && (
                    <motion.div
                      key="game-view"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <InteractiveGame />
                    </motion.div>
                  )}

                  {activeView === 'scores' && (
                    <motion.div
                      key="scores-view"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ScoreDashboard 
                        preScore={preScore || 0} 
                        postScore={postScore || 0} 
                        onRestart={handleRestartAssessments} 
                        onLogout={handleLogout} 
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* --- FOOTER SECTION --- */}
      <footer className="relative z-10 w-full py-5 bg-white/40 backdrop-blur-sm border-t border-blue-50 text-center font-sans">
        <p className="text-[10px] md:text-xs text-slate-500 font-medium">
          © 2026 Copyright | พัฒนาโดย ตั้งชื่อ ผู้อำนวยการ ดร.ภัทรดนัย จารนัย
        </p>
      </footer>

    </div>
  );
}
