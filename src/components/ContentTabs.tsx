/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Cpu, HardDrive, Settings, Monitor, Play,
  HelpCircle, CheckCircle, Info, Flame, DollarSign, PenTool, ClipboardList, ShieldAlert
} from 'lucide-react';

interface TabItem {
  id: number;
  title: string;
  subtitle: string;
  icon: any;
  videoId?: string; // Embedded youtube video ID
  color: string;
}

export default function ContentTabs() {
  const [activeTab, setActiveTab] = useState(1);

  const tabs: TabItem[] = [
    {
      id: 1,
      title: "ความรู้พื้นฐานระบบคอมพิวเตอร์",
      subtitle: "แท็ปที่ 1: พื้นฐานการทำงานและประมวลผล",
      icon: Cpu,
      videoId: "MSzucSI_AJQ",
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: 2,
      title: "องค์ประกอบคอมพิวเตอร์และต่อพ่วง",
      subtitle: "แท็ปที่ 2: ฮาร์ดแวร์ & อุปกรณ์ Input/Output",
      icon: Monitor,
      videoId: "gXb4VvGN7gE",
      color: "from-purple-500 to-pink-600"
    },
    {
      id: 3,
      title: "การติดตั้งระบบปฏิบัติการและไดรเวอร์",
      subtitle: "แท็ปที่ 3: OS installation & Driver setup",
      icon: Settings,
      videoId: "wTvDSyYfWvI",
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: 4,
      title: "การเชื่อมต่ออุปกรณ์ต่อพ่วงและใช้งาน",
      subtitle: "แท็ปที่ 4: พอร์ตและการส่งสัญญาณแบบละเอียดยิบ",
      icon: PenTool,
      color: "from-teal-500 to-emerald-600"
    },
    {
      id: 5,
      title: "การบำรุงรักษาและแก้ไขปัญหา",
      subtitle: "แท็ปที่ 5: บำรุงรักษา ยืดอายุ ปรับแต่งระบบ",
      icon: HardDrive,
      videoId: "i4RwvSRVZok",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: 6,
      title: "การเลือกสเปกและประมาณราคา",
      subtitle: "แท็ปที่ 6: จัดสเปกคอมพิวเตอร์ คุ้มค่าโดนใจ",
      icon: DollarSign,
      videoId: "0AY8SD-HfOo",
      color: "from-rose-500 to-red-600"
    }
  ];

  const currentTab = tabs.find(t => t.id === activeTab) || tabs[0];

  return (
    <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto items-stretch" id="learning-tabs-container">
      {/* Tabs Menu on Left for large screen, top for mobile */}
      <div className="lg:w-1/4 flex flex-col gap-2 shrink-0">
        <div className="glass-panel p-4 rounded-[24px] shadow-sm flex flex-col gap-1.5 border border-white/30">
          <span className="text-[10px] font-extrabold text-slate-500 tracking-wider uppercase px-2 mb-2 block">
            หัวข้อบทเรียนความรู้ทั้งหมด
          </span>
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 p-3.5 rounded-xl text-left transition-all duration-300 transform hover:-translate-y-0.5 ${
                  isSelected
                    ? 'bg-gradient-to-r text-white shadow-md font-bold scale-102 ' + tab.color
                    : 'bg-transparent text-slate-700 hover:bg-white/40 border border-transparent'
                }`}
                id={`tab-btn-${tab.id}`}
              >
                <div className={`p-2 rounded-xl transition-colors ${isSelected ? 'bg-white/20 text-white' : 'bg-white/50 text-slate-700'}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-xs truncate">{tab.title}</h4>
                  <p className={`text-[10px] truncate ${isSelected ? 'text-white/80' : 'text-slate-500'}`}>
                    {tab.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab content on Right */}
      <div className="lg:w-3/4 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-[24px] p-6 md:p-8 shadow-xl border border-white/30 relative overflow-hidden h-full flex flex-col justify-between"
          >
            {/* Ambient top right glow */}
            <div className={`absolute -top-12 -right-12 w-48 h-48 bg-gradient-to-br ${currentTab.color} rounded-full blur-3xl opacity-20 pointer-events-none`}></div>

            <div>
              {/* Content Header */}
              <div className="flex items-center gap-3 border-b border-blue-50 pb-4 mb-6">
                <div className={`p-3 bg-gradient-to-tr ${currentTab.color} text-white rounded-2xl shadow-md`}>
                  <currentTab.icon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-blue-500 bg-blue-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                    {currentTab.subtitle}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold text-slate-800 tracking-tight mt-1">
                    {currentTab.title}
                  </h3>
                </div>
              </div>

              {/* YouTube Video Section if available */}
              {currentTab.videoId && (
                <div className="mb-6 rounded-2xl overflow-hidden shadow-lg border border-slate-100 bg-slate-900 aspect-video relative group">
                  <iframe
                    className="w-full h-full"
                    src={`https://www.youtube.com/embed/${currentTab.videoId}`}
                    title={currentTab.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {/* Detail Content Section (Bento grid style for Vocational Yr 1 readability) */}
              <div className="text-slate-700 text-sm space-y-5">
                {activeTab === 1 && (
                  <div className="space-y-4 font-sans">
                    <p className="text-slate-600 leading-relaxed">
                      <b>ระบบคอมพิวเตอร์ (Computer System)</b> ทำงานประสานกันผ่านกลไกรับข้อมูล ประมวลผล จัดเก็บ และแสดงข้อมูล โดยมีหัวใจหลักคือหน่วยประมวลผลกลาง (CPU) ที่เสมือนสมองของระบบ
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                        <h4 className="font-bold text-blue-800 text-xs flex items-center gap-1.5 mb-2">
                          <Cpu className="w-4 h-4 text-blue-500" />
                          กระบวนการทำงานหลัก (I-P-O-S)
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                          <li><b>Input:</b> รับสัญญาณจากอุปกรณ์ต่อพ่วง เช่น คีย์บอร์ด</li>
                          <li><b>Processing:</b> CPU ตัดสินใจถอดรหัสรวดเร็วระดับนาโนวินาที</li>
                          <li><b>Output:</b> นำเสนอบนอุปกรณ์ปลายทาง เช่น จอภาพหรือลำโพง</li>
                          <li><b>Storage:</b> บันทึกลงหน่วยความจำถาวรอย่าง SSD หรือแฟลชไดรฟ์</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100">
                        <h4 className="font-bold text-indigo-800 text-xs flex items-center gap-1.5 mb-2">
                          <Info className="w-4 h-4 text-indigo-500" />
                          เกร็ดความรู้ ปวช.1
                        </h4>
                        <p className="text-xs text-slate-600 leading-relaxed">
                          ความเร็วของคอมพิวเตอร์ยุคปัจจุบันวัดเป็นหน่วยกิกะเฮิรตซ์ (GHz) ซึ่งสามารถประมวลสัญญาณไฟฟ้าได้พันล้านครั้งต่อวินาที จึงทำให้ตัดสินใจตอบสนองต่อผู้ใช้งานได้อย่างรวดเร็วทันใจ
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 2 && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      <b>องค์ประกอบของระบบคอมพิวเตอร์และอุปกรณ์ต่อพ่วง (Peripherals)</b> แบ่งสัดส่วนตามทิศทางของข้อมูล เพื่อให้การประสานงานของสัญญาณไฟฟ้าไม่สับสน
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100 text-center">
                        <div className="text-3xl mb-2">⌨️</div>
                        <h5 className="font-bold text-emerald-800 text-xs mb-1">หน่วยรับข้อมูล (Input)</h5>
                        <p className="text-[11px] text-slate-500">แปลงการกดคีย์ เคลื่อนที่เมาส์ หรือความร้อน ให้เป็นเลขฐานสอง 0 และ 1 ส่งต่อให้เมนบอร์ด</p>
                      </div>
                      <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100 text-center">
                        <div className="text-3xl mb-2">🖨️</div>
                        <h5 className="font-bold text-pink-800 text-xs mb-1">หน่วยแสดงผล (Output)</h5>
                        <p className="text-[11px] text-slate-500">ถอดรหัสกระแสข้อมูลดิจิทัลที่ผ่านการคำนวณแล้ว ให้ออกมาเป็นแสง สี ภาพ เสียง หรือหยดน้ำหมึก</p>
                      </div>
                      <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100 text-center">
                        <div className="text-3xl mb-2">💾</div>
                        <h5 className="font-bold text-purple-800 text-xs mb-1">หน่วยความจำ & พอร์ต</h5>
                        <p className="text-[11px] text-slate-500">ใช้เก็บรักษารหัสคำสั่งและข้อมูลให้คงอยู่ แม้ไม่มีการจ่ายพลังงานไฟฟ้ากระแสตรงเข้าระบบ</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 3 && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      คอมพิวเตอร์ที่มีเพียงฮาร์ดแวร์ เปรียบเหมือนรถยนต์ที่ไม่มีคนขับ เราต้องติดตั้งระบบปฏิบัติการ (OS), โปรแกรมขับอุปกรณ์ (Driver) และโปรแกรมประยุกต์
                    </p>
                    <div className="p-4 bg-cyan-50/40 rounded-2xl border border-cyan-100">
                      <h5 className="font-bold text-cyan-800 text-xs flex items-center gap-2 mb-2">
                        <CheckCircle className="w-4 h-4 text-cyan-600" />
                        3 ขั้นตอนสร้างสภาพแวดล้อมระบบคอมพิวเตอร์
                      </h5>
                      <ol className="space-y-2.5 text-xs text-slate-600 list-decimal list-inside">
                        <li><b>ติดตั้งระบบปฏิบัติการ (OS Installation):</b> ลงโปรแกรมหลัก เช่น Windows 11, Linux หรือ macOS ลงในฮาร์ดดิสก์/SSD</li>
                        <li><b>ติดตั้งโปรแกรมขับ (Device Driver Setup):</b> อุปกรณ์ต่อพ่วงประเภท Plug & Play บางตัวระบบจะติดตั้งให้อัตโนมัติ แต่หากเป็นเครื่องพิมพ์หรือการ์ดจอ ต้องดาวน์โหลดไฟล์มาติดตั้งเพื่อปลดล็อคประสิทธิภาพเต็มพิกัด</li>
                        <li><b>ลงโปรแกรมประยุกต์ (Application Software):</b> ติดตั้งโปรแกรมทำงาน โปรแกรมความบันเทิง หรือโปรแกรมสำหรับตรวจเช็คระบบตามวัตถุประสงค์</li>
                      </ol>
                    </div>
                  </div>
                )}

                {activeTab === 4 && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      การเชื่อมต่ออุปกรณ์ต่อพ่วงในปัจจุบัน เป็นยุคทองของ <b>มาตรฐานพอร์ตสากล</b> ที่มีเสถียรภาพสูงและออกแบบมาให้สามารถรับ-ส่งสัญญาณได้พร้อมกัน (Multiplexing)
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Port Details card 1 */}
                      <div className="p-4 bg-teal-50/50 rounded-2xl border border-teal-100">
                        <h5 className="font-bold text-teal-800 text-xs mb-2">🔌 พอร์ตเชื่อมต่อยอดนิยม</h5>
                        <ul className="space-y-2 text-xs text-slate-600">
                          <li>⚡ <b>USB Type-C:</b> พอร์ตอเนกประสงค์ขนาดเล็กความเร็วสูง รองรับการจ่ายไฟพลังงานสูงและส่งสัญญาณจอภาพพร้อมกัน</li>
                          <li>🔌 <b>HDMI / DisplayPort:</b> ใช้ส่งผ่านสัญญาณเสียงและภาพแบบดิจิทัลความละเอียดสูง 4K/8K ไร้สัญญาณรบกวน</li>
                          <li>🌐 <b>RJ-45 (LAN Port):</b> เชื่อมโยงสัญญาณเครือข่ายอินเทอร์เน็ตความเร็วสูงระดับ Gigabits</li>
                        </ul>
                      </div>
                      {/* Operational mechanism card 2 */}
                      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                        <h5 className="font-bold text-emerald-800 text-xs mb-2">⚙️ กลไกการตัดสินใจภายใน (Decisions)</h5>
                        <ul className="space-y-2 text-xs text-slate-600">
                          <li>🚨 <b>Interrupts:</b> สัญญาณขัดจังหวะด่วน ส่งสัญญาณไฟตรงเข้า CPU เพื่อหยุดทำงานปกติมาชาร์จข้อมูลเร่งด่วน เช่นการกดเมาส์</li>
                          <li>📦 <b>Buffering:</b> พักรหัสข้อมูลชั่วคราวในพื้นที่หน่วยความจำแรม ช่วยให้อุปกรณ์ทำงานประสานกันได้โดยไม่ทำให้เครื่องค้าง</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 5 && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      ยืดอายุการใช้งานคอมพิวเตอร์และแกะแก้ปัญหาอย่างมีหลักการ ช่วยป้องกันความสูญเสียทางงบประมาณและข้อมูลสำคัญของผู้เรียน
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100">
                        <h5 className="font-bold text-amber-800 text-xs mb-2 flex items-center gap-1.5">
                          <Flame className="w-4 h-4 text-amber-500" />
                          แนวปฏิบัติการบำรุงรักษา
                        </h5>
                        <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
                          <li>เป่าทำความสะอาดฝุ่นในตัวเคส เพื่อระบายความร้อนได้ดี</li>
                          <li>ไม่นำน้ำ เครื่องดื่ม หรือของเหลวตั้งใกล้อุปกรณ์ต่อพ่วง</li>
                          <li>ตรวจสอบระบบสายไฟ และอุณหภูมิซีพียูเป็นประจำ</li>
                          <li>สำรองไฟล์ข้อมูลสำคัญในไดรฟ์สำรอง หรือบริการคลาวด์</li>
                        </ul>
                      </div>

                      <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100">
                        <h5 className="font-bold text-orange-800 text-xs mb-2 flex items-center gap-1.5">
                          <ShieldAlert className="w-4 h-4 text-orange-500" />
                          ขั้นตอนวินิจฉัยแก้ไขเบื้องต้น
                        </h5>
                        <p className="text-xs text-slate-600 leading-relaxed mb-2">
                          เมื่ออุปกรณ์ เช่น เมาส์หรือแป้นพิมพ์ไม่ติด:
                        </p>
                        <ol className="space-y-1 text-xs text-slate-600 list-decimal list-inside">
                          <li>ถอดแล้วเสียบสายเช็คพอร์ต USB ช่องอื่นเพื่อทดสอบพอร์ตชำรุด</li>
                          <li>รีบูตระบบปฏิบัติการเพื่อเคลียร์บัฟเฟอร์สัญญาณค้าง</li>
                          <li>ตรวจสอบที่ Device Manager ว่ามีเครื่องหมายตกใจสีเหลืองที่ไดรเวอร์หรือไม่</li>
                        </ol>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 6 && (
                  <div className="space-y-4">
                    <p className="text-slate-600 leading-relaxed">
                      การจัดเลือกสเปกคอมพิวเตอร์และอุปกรณ์ต่อพ่วง ให้ยึดหลัก <b>"ความคุ้มค่าและวัตถุประสงค์ของการใช้งาน"</b> เพื่อประสิทธิภาพสูงสุดในงบประมาณที่จำกัด
                    </p>
                    <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100">
                      <h5 className="font-bold text-rose-800 text-xs mb-2 flex items-center gap-1.5">
                        <ClipboardList className="w-4 h-4 text-rose-500" />
                        เกณฑ์แบ่งกลุ่มงบประมาณการจัดสเปก (ปวช.1 ควรรู้)
                      </h5>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                        <div className="bg-white p-3 rounded-xl shadow-sm">
                          <span className="font-bold text-emerald-600">💻 งานเอกสารทั่วไป</span>
                          <p className="text-[10px] text-slate-500 mt-1">งบประมาณ: 12,000 - 15,000 บาท</p>
                          <p className="text-[10px] text-slate-500">เน้น CPU Core i3/Ryzen 3, RAM 8GB/16GB, SSD 512GB</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl shadow-sm">
                          <span className="font-bold text-blue-600">🎮 เล่นเกม/ตัดต่อวิดีโอ</span>
                          <p className="text-[10px] text-slate-500 mt-1">งบประมาณ: 20,000 - 30,000 บาท</p>
                          <p className="text-[10px] text-slate-500">เน้นการ์ดจอแยก RTX 4060, CPU Core i5/Ryzen 5, RAM 16GB</p>
                        </div>
                        <div className="bg-white p-3 rounded-xl shadow-sm">
                          <span className="font-bold text-indigo-600">🖥️ ทำงานกราฟิกขั้นสูง/AI</span>
                          <p className="text-[10px] text-slate-500 mt-1">งบประมาณ: 35,000+ บาทขึ้นไป</p>
                          <p className="text-[10px] text-slate-500">เน้น CPU Core i7/i9, การ์ดจอ RTX 4070 Super, RAM 32GB ขึ้นไป</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Content Footer Info */}
            <div className="mt-8 pt-4 border-t border-blue-50 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>วิชา ระบบคอมพิวเตอร์และอุปกรณ์ต่อพ่วง</span>
              </span>
              <span>บทเรียนออนดีมานด์ ปวช. 1</span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
