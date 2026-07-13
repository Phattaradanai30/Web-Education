/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, CheckCircle2, AlertCircle, RefreshCw, 
  ArrowRight, ShieldCheck, Cpu, HardDrive, Inbox, Monitor, 
  HelpCircle, Volume2, Award
} from 'lucide-react';
import Swal from 'sweetalert2';

// Stage 1 Items: Sort Peripherals
interface SortingItem {
  id: string;
  name: string;
  category: 'input' | 'output' | 'storage_interface';
  icon: string;
  desc: string;
}

const SORTING_ITEMS: SortingItem[] = [
  { id: '1', name: 'แป้นพิมพ์ (Keyboard)', category: 'input', icon: '⌨️', desc: 'รับรหัสปุ่มกดผ่านแรงกดปุ่มนิ้วมือ' },
  { id: '2', name: 'จอภาพ (Monitor)', category: 'output', icon: '🖥️', desc: 'รับรหัสพิกเซลสัญญาณภาพออกมาฉายบนจอ' },
  { id: '3', name: 'เครื่องสแกน (Scanner)', category: 'input', icon: '📠', desc: 'แปลงรูปภาพเอกสารจริงเป็นไฟล์พิกเซลดิจิทัล' },
  { id: '4', name: 'เครื่องพิมพ์ (Printer)', category: 'output', icon: '🖨️', desc: 'พ่นน้ำหมึกลงบนกระดาษตามคิวงานพิมพ์' },
  { id: '5', name: 'ลำโพง (Speaker)', category: 'output', icon: '🔊', desc: 'แปลงความถี่คลื่นสัญญาณไฟฟ้าเป็นคลื่นเสียง' },
  { id: '6', name: 'แฟลชไดรฟ์ (USB Flash Drive)', category: 'storage_interface', icon: '💾', desc: 'จัดเก็บและถ่ายโอนไฟล์ผ่านทางพอร์ตสากล USB' }
];

// Stage 2 Items: Match Term with Definition
interface TermItem {
  id: string;
  term: string;
}

interface DefItem {
  id: string;
  text: string;
  termId: string;
}

const TERMS: TermItem[] = [
  { id: 't1', term: 'Interrupt (ขัดจังหวะ)' },
  { id: 't2', term: 'Buffering (พักข้อมูล)' },
  { id: 't3', term: 'Device Driver (โปรแกรมขับ)' },
  { id: 't4', term: 'Spooling (การจัดคิวพิมพ์)' }
];

const DEFINITIONS: DefItem[] = [
  { id: 'd1', text: 'คิวพักคำสั่งงานที่ช้า เช่นพักเอกสารทั้งหมดในฮาร์ดดิสก์เพื่อรอคิวพิมพ์', termId: 't4' },
  { id: 'd2', text: 'สัญญาณขัดจังหวะที่ส่งจากโมดูลต่อพ่วงแจ้ง CPU ขอคิวประมวลผลเร่งด่วน', termId: 't1' },
  { id: 'd3', text: 'หน่วยความจำชั่วคราวช่วยซับและประสานช่องว่างความเร็วระหว่างอุปกรณ์เร็วกับช้า', termId: 't2' },
  { id: 'd4', text: 'ซอฟต์แวร์ระดับต่ำช่วยแปลคำสั่งสากลจาก OS ไปเป็นภาษาของฮาร์ดแวร์เฉพาะตัว', termId: 't3' }
];

export default function InteractiveGame() {
  const [stage, setStage] = useState<1 | 2 | 3>(1); // Stage 1, 2, Completed
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Stage 1 State
  const [sortedItems, setSortedItems] = useState<{ [key: string]: 'input' | 'output' | 'storage_interface' }>({});
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const [wrongAttemptsStage1, setWrongAttemptsStage1] = useState(0);

  // Stage 2 State
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [selectedDef, setSelectedDef] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]); // list of matched termIds
  const [wrongPairs, setWrongPairs] = useState<{ termId: string; defId: string } | null>(null);

  // Sound Synthesizer via Web Audio API
  const playSound = (type: 'correct' | 'incorrect' | 'complete' | 'select') => {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      if (type === 'select') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, ctx.currentTime);
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      } else if (type === 'correct') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.16); // G5
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else if (type === 'incorrect') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, ctx.currentTime); // A3
        osc.frequency.setValueAtTime(147, ctx.currentTime + 0.1); // D3
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
        osc.start();
        osc.stop(ctx.currentTime + 0.35);
      } else if (type === 'complete') {
        const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Arpeggio C Major
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
          gain.gain.setValueAtTime(0.07, ctx.currentTime + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.005, ctx.currentTime + idx * 0.08 + 0.3);
          osc.start(ctx.currentTime + idx * 0.08);
          osc.stop(ctx.currentTime + idx * 0.08 + 0.3);
        });
      }
    } catch (e) {
      console.log("Web Audio API blocked or not supported", e);
    }
  };

  // Stage 1 Action: Sort current item
  const handleSortItem = (category: 'input' | 'output' | 'storage_interface') => {
    const currentItem = SORTING_ITEMS[activeItemIndex];
    if (currentItem.category === category) {
      playSound('correct');
      setSortedItems(prev => ({ ...prev, [currentItem.id]: category }));
      
      // Sweet alert toast
      const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true
      });
      Toast.fire({
        icon: 'success',
        title: `ถูกต้อง! ${currentItem.name} คืออุปกรณ์ ${category === 'input' ? 'หน่วยรับข้อมูล' : category === 'output' ? 'หน่วยแสดงผล' : 'หน่วยเก็บข้อมูล/เชื่อมต่อ'}`
      });

      if (activeItemIndex < SORTING_ITEMS.length - 1) {
        setActiveItemIndex(prev => prev + 1);
      } else {
        // Complete Stage 1
        setTimeout(() => {
          playSound('complete');
          Swal.fire({
            icon: 'success',
            title: 'ยินดีด้วย!',
            text: 'คุณผ่านภารกิจแยกประเภทอุปกรณ์ต่อพ่วงครบถ้วนแล้ว ไปลุยภารกิจต่อไปกันเลย!',
            confirmButtonText: 'ลุยภารกิจที่ 2 🚀',
            confirmButtonColor: '#3B82F6',
            background: '#ffffff',
            customClass: {
              popup: 'rounded-2xl font-sans'
            }
          }).then(() => {
            setStage(2);
          });
        }, 500);
      }
    } else {
      playSound('incorrect');
      setWrongAttemptsStage1(prev => prev + 1);
      Swal.fire({
        icon: 'error',
        title: 'ยังไม่ถูกน้า...',
        text: `ลองพิจารณาอีกครั้งว่า ${currentItem.name} ทำหน้าที่รับค่า แสดงผล หรือจัดเก็บกันแน่?`,
        confirmButtonText: 'ลองอีกครั้ง',
        confirmButtonColor: '#EF4444',
        background: '#ffffff',
        customClass: {
          popup: 'rounded-2xl font-sans'
        }
      });
    }
  };

  // Stage 2 Action: Match Term & Definition
  const handleTermSelect = (termId: string) => {
    playSound('select');
    if (matchedPairs.includes(termId)) return;
    setSelectedTerm(termId);
    checkMatch(termId, selectedDef);
  };

  const handleDefSelect = (defId: string) => {
    playSound('select');
    const def = DEFINITIONS.find(d => d.id === defId);
    if (!def || matchedPairs.includes(def.termId)) return;
    setSelectedDef(defId);
    checkMatch(selectedTerm, defId);
  };

  const checkMatch = (termId: string | null, defId: string | null) => {
    if (!termId || !defId) return;

    const def = DEFINITIONS.find(d => d.id === defId);
    if (def && def.termId === termId) {
      // It's a match!
      playSound('correct');
      setMatchedPairs(prev => [...prev, termId]);
      setSelectedTerm(null);
      setSelectedDef(null);

      const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true
      });
      Toast.fire({
        icon: 'success',
        title: 'จับคู่สัมพันธ์สำเร็จ!'
      });

      // Check if Stage 2 is complete
      if (matchedPairs.length + 1 === TERMS.length) {
        setTimeout(() => {
          playSound('complete');
          Swal.fire({
            icon: 'success',
            title: 'สุดยอดอัจฉริยะคอมพิวเตอร์!',
            text: 'คุณจับคู่กลไกการตัดสินใจและการดำเนินการของอุปกรณ์ต่อพ่วงได้ถูกต้องครบถ้วน 100%',
            confirmButtonText: 'ดูผลสัมฤทธิ์ของเกม 🏆',
            confirmButtonColor: '#10B981',
            background: '#ffffff',
            customClass: {
              popup: 'rounded-2xl font-sans'
            }
          }).then(() => {
            setStage(3);
          });
        }, 600);
      }
    } else {
      // Incorrect match
      playSound('incorrect');
      setWrongPairs({ termId, defId });
      setTimeout(() => {
        setWrongPairs(null);
        setSelectedTerm(null);
        setSelectedDef(null);
      }, 1000);
    }
  };

  // Restart everything
  const handleRestart = () => {
    setStage(1);
    setSortedItems({});
    setActiveItemIndex(0);
    setWrongAttemptsStage1(0);
    setSelectedTerm(null);
    setSelectedDef(null);
    setMatchedPairs([]);
    setWrongPairs(null);
    playSound('select');
  };

  return (
    <div id="game-section" className="glass-panel rounded-[24px] p-6 md:p-8 max-w-4xl mx-auto shadow-xl border border-white/30 relative overflow-hidden">
      {/* Dynamic Ambient Header Glow */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-teal-300 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/20 pb-5 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-tr from-pink-500 to-pink-400 text-white rounded-2xl shadow-lg shadow-pink-100 animate-pulse">
            <Gamepad2 className="w-7 h-7" id="game-icon" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
              เกมโต้ตอบอัจฉริยะ (Interactive Game)
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              ท้าทายความเข้าใจด้วยบอร์ดเกมจับคู่และจำแนกกลไกตัดสินใจอุปกรณ์
            </p>
          </div>
        </div>

        {/* Audio Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all duration-300 ${
            soundEnabled 
              ? 'bg-white/40 text-blue-700 border border-white/30 hover:bg-white/60' 
              : 'bg-white/10 text-slate-500 border border-white/10 hover:bg-white/25'
          }`}
          id="sound-toggle-btn"
        >
          <Volume2 className="w-4 h-4" />
          <span>เสียงเอฟเฟกต์: {soundEnabled ? 'เปิด' : 'ปิด'}</span>
        </button>
      </div>

      {/* STAGE 1: CLASSIFY DEVICES */}
      {stage === 1 && (
        <div>
          {/* Progress Indicators */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-xs text-slate-500 mb-2 font-semibold">
              <span>ภารกิจที่ 1/2: แยกแยะประเภทอุปกรณ์ต่อพ่วง</span>
              <span className="font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                คิวอุปกรณ์: {activeItemIndex + 1} / {SORTING_ITEMS.length}
              </span>
            </div>
            {/* Smooth mini bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-pink-400 h-full transition-all duration-500"
                style={{ width: `${(activeItemIndex / SORTING_ITEMS.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Card queue side */}
            <div className="lg:col-span-5 flex flex-col justify-center items-center p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200 text-center relative overflow-hidden">
              <span className="text-xs font-bold text-pink-500 bg-pink-50 px-2.5 py-1 rounded-full mb-3 tracking-widest uppercase">
                อุปกรณ์ท้าทายในระบบ
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={SORTING_ITEMS[activeItemIndex].id}
                  initial={{ opacity: 0, scale: 0.8, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -15 }}
                  transition={{ type: "spring", stiffness: 150 }}
                  className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 w-full max-w-[260px] cursor-default select-none glass-card-shine transform hover:scale-105 duration-300"
                >
                  <div className="text-6xl mb-4 animate-bounce duration-1000">{SORTING_ITEMS[activeItemIndex].icon}</div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{SORTING_ITEMS[activeItemIndex].name}</h3>
                  <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-xl italic">
                    "{SORTING_ITEMS[activeItemIndex].desc}"
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex gap-1 items-center text-slate-400 text-xs">
                <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
                <span>คลิกปุ่มสีฝั่งขวาเพื่อจับคู่กลุ่มให้ตรงฟังก์ชันการทำงาน</span>
              </div>
            </div>

            {/* Selection targets side */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <h4 className="text-sm font-semibold text-slate-700">คลิกจัดประเภทของอุปกรณ์ชิ้นนี้:</h4>
              
              {/* Category targets list */}
              <div className="grid grid-cols-1 gap-3">
                {/* Input Unit Button */}
                <button
                  onClick={() => handleSortItem('input')}
                  className="group flex items-center justify-between p-4 bg-white hover:bg-emerald-50/60 text-slate-800 border border-slate-200 hover:border-emerald-300 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
                  id="btn-sort-input"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-emerald-100 text-emerald-600 rounded-xl group-hover:scale-110 duration-300">
                      <Inbox className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">หน่วยรับข้อมูล (Input Unit)</h5>
                      <p className="text-xs text-slate-500">เมาส์, คีย์บอร์ด, เครื่องสแกน คอยป้อนสัญญาณนำเข้า</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 duration-300" />
                </button>

                {/* Output Unit Button */}
                <button
                  onClick={() => handleSortItem('output')}
                  className="group flex items-center justify-between p-4 bg-white hover:bg-blue-50/60 text-slate-800 border border-slate-200 hover:border-blue-300 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
                  id="btn-sort-output"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl group-hover:scale-110 duration-300">
                      <Monitor className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">หน่วยแสดงผล (Output Unit)</h5>
                      <p className="text-xs text-slate-500">จอภาพ, เครื่องพิมพ์, ลำโพง ถอดรหัสแสดงผลให้มนุษย์เห็น</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-blue-500 group-hover:translate-x-1 duration-300" />
                </button>

                {/* Storage & Interface Button */}
                <button
                  onClick={() => handleSortItem('storage_interface')}
                  className="group flex items-center justify-between p-4 bg-white hover:bg-amber-50/60 text-slate-800 border border-slate-200 hover:border-amber-300 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-left"
                  id="btn-sort-storage"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-3 bg-amber-100 text-amber-600 rounded-xl group-hover:scale-110 duration-300">
                      <HardDrive className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="font-bold text-slate-800 text-sm">หน่วยเก็บบันทึกและพอร์ตเชื่อมต่อ (Storage & Port)</h5>
                      <p className="text-xs text-slate-500">USB, แฟลชไดรฟ์, เมมโมรี่การ์ด คอยขนส่งและเก็บข้อมูลถาวร</p>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-amber-500 group-hover:translate-x-1 duration-300" />
                </button>
              </div>

              {/* Mistakes info */}
              <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-50 p-2.5 rounded-xl border border-slate-100 mt-2">
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-slate-400" />
                  ตอบผิดในรอบนี้:
                </span>
                <span className="font-mono font-bold text-red-500">{wrongAttemptsStage1} ครั้ง</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: MATCH TECHNICAL TERMS */}
      {stage === 2 && (
        <div>
          {/* Progress indicators */}
          <div className="mb-6">
            <div className="flex justify-between items-center text-xs text-slate-500 mb-2 font-semibold">
              <span>ภารกิจที่ 2/2: จับคู่ความสัมพันธ์กลไกภายในระบบ</span>
              <span className="font-mono text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                สำเร็จแล้ว: {matchedPairs.length} / {TERMS.length}
              </span>
            </div>
            {/* Smooth bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${(matchedPairs.length / TERMS.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <p className="text-xs text-slate-500 mb-4 bg-emerald-50 border border-emerald-100 text-emerald-800 p-2.5 rounded-xl flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>คำแนะนำ: เลือกการ์ดข้อกำหนดซ้ายมือ (สีม่วง) 1 ใบ แล้วมาคลิกกล่องความหมายขวามือ (สีชมพู) 1 ใบเพื่อเชื่อมข้อมูลสัมพันธ์กัน!</span>
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Col: Terms */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-indigo-700 tracking-wider uppercase mb-1">📋 กลไก / ศัพท์เทคนิค</h4>
              {TERMS.map(t => {
                const isMatched = matchedPairs.includes(t.id);
                const isSelected = selectedTerm === t.id;
                const isWrong = wrongPairs?.termId === t.id;

                return (
                  <button
                    key={t.id}
                    disabled={isMatched}
                    onClick={() => handleTermSelect(t.id)}
                    className={`p-4 rounded-2xl text-sm font-bold text-left shadow-sm transition-all duration-300 border ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600 cursor-not-allowed opacity-75'
                        : isSelected
                        ? 'bg-indigo-600 border-indigo-700 text-white ring-4 ring-indigo-200 scale-102'
                        : isWrong
                        ? 'bg-red-500 border-red-600 text-white animate-bounce'
                        : 'bg-white hover:bg-indigo-50 border-slate-200 hover:border-indigo-300 text-slate-800 transform hover:-translate-y-0.5'
                    } flex items-center justify-between`}
                    id={`term-${t.id}`}
                  >
                    <span className="flex items-center gap-2">
                      <Cpu className={`w-4 h-4 ${isMatched ? 'text-emerald-500' : isSelected ? 'text-indigo-200' : 'text-indigo-500'}`} />
                      {t.term}
                    </span>
                    {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Right Col: Definitions */}
            <div className="flex flex-col gap-3">
              <h4 className="text-xs font-bold text-pink-700 tracking-wider uppercase mb-1">💡 ความหมาย / หน้าที่การทำงาน</h4>
              {DEFINITIONS.map(d => {
                const isMatched = matchedPairs.includes(d.termId);
                const isSelected = selectedDef === d.id;
                const isWrong = wrongPairs?.defId === d.id;

                return (
                  <button
                    key={d.id}
                    disabled={isMatched}
                    onClick={() => handleDefSelect(d.id)}
                    className={`p-4 rounded-2xl text-xs font-medium text-left shadow-sm transition-all duration-300 border ${
                      isMatched
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-500 cursor-not-allowed opacity-75'
                        : isSelected
                        ? 'bg-pink-600 border-pink-700 text-white ring-4 ring-pink-200 scale-102'
                        : isWrong
                        ? 'bg-red-500 border-red-600 text-white animate-bounce'
                        : 'bg-white hover:bg-pink-50 border-slate-200 hover:border-pink-300 text-slate-700 transform hover:-translate-y-0.5'
                    } flex items-center justify-between gap-2`}
                    id={`def-${d.id}`}
                  >
                    <span>{d.text}</span>
                    {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: GAME COMPLETED */}
      {stage === 3 && (
        <div className="text-center py-8 px-4 flex flex-col items-center">
          <div className="w-24 h-24 bg-gradient-to-tr from-emerald-500 to-teal-400 text-white rounded-full flex items-center justify-center shadow-xl shadow-emerald-100 animate-bounce mb-6">
            <Award className="w-14 h-14" />
          </div>

          <h3 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight mb-2">
            ภารกิจจับคู่อัจฉริยะเสร็จสิ้นสมบูรณ์! 🎉
          </h3>
          <p className="text-sm text-slate-500 max-w-lg mb-6">
            คุณสามารถเรียนรู้ คัดแยกประเภทอุปกรณ์ และเข้าใจระบบความสัมพันธ์ของการเชื่อมโยง เช่น <b>Interrupt (การขัดจังหวะ)</b>, <b>Driver (ตัวขับโปรแกรม)</b>, และ <b>Spooling</b> ได้ลึกซึ้ง เหมาะสำหรับเรียนรู้ก้าวสู่นักเทคนิคคอมพิวเตอร์ระดับเทพ!
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={handleRestart}
              className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-indigo-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
              id="btn-restart-game"
            >
              <RefreshCw className="w-4 h-4 animate-spin-slow" />
              <span>เริ่มเล่นท้าทายใหม่อีกครั้ง</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
