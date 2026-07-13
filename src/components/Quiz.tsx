/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ClipboardCheck, Clock, CheckCircle2, ChevronRight, 
  HelpCircle, AlertTriangle, ShieldCheck 
} from 'lucide-react';
import { Question } from '../types';
import Swal from 'sweetalert2';

interface QuizProps {
  type: 'pre' | 'post';
  questions: Question[];
  onComplete: (score: number) => void;
}

export default function Quiz({ type, questions, onComplete }: QuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(20);
  const [scores, setScores] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentQuestion = questions[currentIdx];

  // Start countdown timer for current question
  useEffect(() => {
    // Reset timer to 20 seconds whenever question index changes
    setSecondsLeft(20);

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setSecondsLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [currentIdx]);

  // Handle what happens when the 20-second timer hits 0
  const handleTimeout = () => {
    Swal.fire({
      icon: 'warning',
      title: 'หมดเวลาสำหรับการทำข้อนี้!',
      text: 'ระบบขยับไปข้อถัดไปโดยอัตโนมัติ',
      timer: 1500,
      showConfirmButton: false,
      background: '#ffffff',
      customClass: {
        popup: 'rounded-2xl font-sans'
      }
    });

    // Record score as 0 for this question
    setScores(prev => [...prev, 0]);
    advanceQuiz();
  };

  // Move to next question or complete quiz
  const advanceQuiz = () => {
    setSelectedOption(null);
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Quiz finished! Calculate total score
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      setQuizFinished(true);
    }
  };

  const handleOptionClick = (idx: number) => {
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) {
      Swal.fire({
        icon: 'info',
        title: 'กรุณาเลือกตัวเลือก',
        text: 'เลือกคำตอบที่ถูกต้องที่สุดก่อนส่งน้า',
        confirmButtonText: 'รับทราบ',
        confirmButtonColor: '#3B82F6',
        customClass: {
          popup: 'rounded-2xl font-sans'
        }
      });
      return;
    }

    const isCorrect = selectedOption === currentQuestion.answerIndex;
    const points = isCorrect ? 1 : 0;

    // Save score
    setScores(prev => [...prev, points]);

    // Show quick feedback
    const Toast = Swal.mixin({
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: false
    });
    Toast.fire({
      icon: isCorrect ? 'success' : 'error',
      title: isCorrect ? 'บันทึกคำตอบแล้ว' : 'บันทึกคำตอบแล้ว'
    });

    advanceQuiz();
  };

  // Trigger completion callback when quiz finish state changes to true
  useEffect(() => {
    if (quizFinished) {
      const finalScore = scores.reduce((sum, score) => sum + score, 0);
      onComplete(finalScore);
    }
  }, [quizFinished, scores, onComplete]);

  // Get percentage for timer bar
  const timerPercentage = (secondsLeft / 20) * 100;

  // Determine color of timer bar
  let timerBarColor = "bg-emerald-500";
  if (secondsLeft <= 5) {
    timerBarColor = "bg-red-500 animate-pulse";
  } else if (secondsLeft <= 10) {
    timerBarColor = "bg-amber-500";
  }

  return (
    <div className="glass-panel rounded-[24px] p-6 md:p-8 max-w-2xl mx-auto shadow-xl border border-white/30 relative overflow-hidden" id="quiz-runner-container">
      {/* Background Decor */}
      <div className="absolute -top-10 -right-10 w-28 h-28 bg-blue-100 rounded-full blur-2xl opacity-30 pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/20 pb-4 mb-6">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-white/50 border border-white/30 text-blue-600 rounded-xl">
            <ClipboardCheck className="w-5 h-5" id="quiz-icon" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-blue-600 bg-white/50 border border-white/35 px-2 py-0.5 rounded-md uppercase tracking-wider">
              {type === 'pre' ? 'แบบทดสอบก่อนเรียน (Pre-test)' : 'แบบทดสอบหลังเรียน (Post-test)'}
            </span>
            <h3 className="text-sm font-bold text-slate-800 font-sans mt-0.5">
              วัดระดับความรอบรู้: การตัดสินใจและการดำเนินงานต่อพ่วง
            </h3>
          </div>
        </div>

        {/* Dynamic Timer indicator */}
        <div className="flex items-center gap-1.5 bg-white/40 border border-white/30 px-3.5 py-1.5 rounded-2xl shadow-sm" id="timer-box">
          <Clock className={`w-4 h-4 ${secondsLeft <= 5 ? 'text-red-500 animate-spin-slow' : 'text-slate-500'}`} />
          <span className="font-mono font-bold text-xs text-slate-700">
            {secondsLeft} วินาที
          </span>
        </div>
      </div>

      {/* Question Progress Area */}
      <div className="mb-6">
        <div className="flex justify-between items-center text-xs text-slate-500 font-semibold mb-2">
          <span>คำถามข้อที่ {currentIdx + 1} จากทั้งหมด 10 ข้อ</span>
          <span className="font-mono">{Math.round(((currentIdx + 1) / 10) * 100)}%</span>
        </div>

        {/* Dynamic Timer Visual Progress Line */}
        <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mb-1 shadow-inner">
          <div 
            className={`h-full transition-all duration-1000 ease-linear ${timerBarColor}`}
            style={{ width: `${timerPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Question Content Card */}
      <div className="mb-6 bg-white/40 border border-white/30 p-5 rounded-2xl glass-card-shine relative">
        <h4 className="text-slate-800 text-sm md:text-base font-bold leading-relaxed flex items-start gap-2">
          <span className="inline-flex items-center justify-center bg-blue-600 text-white rounded-lg px-2 py-1 text-xs font-mono shrink-0">
            Q{currentIdx + 1}
          </span>
          <span>{currentQuestion.text}</span>
        </h4>
      </div>

      {/* Choices Area */}
      <div className="grid grid-cols-1 gap-3.5 mb-8">
        {currentQuestion.options.map((option, idx) => {
          const isSelected = selectedOption === idx;
          const label = String.fromCharCode(3658 + idx); // Thai alphabetic labels: ก, ข, ค, ง

          return (
            <button
              key={`${currentIdx}-${idx}`}
              onClick={() => handleOptionClick(idx)}
              className={`p-4 rounded-2xl text-xs md:text-sm text-left transition-all duration-300 border flex items-center gap-3 shadow-sm ${
                isSelected
                  ? 'bg-blue-600 border-blue-700 text-white shadow-md font-bold scale-[1.01]'
                  : 'bg-white/40 border-white/30 hover:bg-white/60 text-slate-700 hover:border-slate-300 hover:shadow transform hover:-translate-y-0.5'
              }`}
              id={`choice-btn-${idx}`}
            >
              <div className={`w-7 h-7 rounded-lg font-bold flex items-center justify-center shrink-0 ${
                isSelected ? 'bg-white/20 text-white' : 'bg-white/50 text-slate-700'
              }`}>
                {label}
              </div>
              <span className="font-medium">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Quiz Controls */}
      <div className="flex justify-between items-center border-t border-white/20 pt-5">
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          <span>คะแนนจะประมวลผลอัตโนมัติเมื่อทำครบ 10 ข้อ</span>
        </div>

        <button
          onClick={handleSubmitAnswer}
          className="flex items-center gap-1.5 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-2xl shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
          id="btn-submit-answer"
        >
          <span>{currentIdx === questions.length - 1 ? 'เสร็จสิ้นแบบทดสอบ' : 'ส่งคำตอบข้อนี้'}</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
