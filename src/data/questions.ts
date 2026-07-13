/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from '../types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "ข้อใดคืออุปกรณ์ทำหน้าที่เป็นหน่วยรับข้อมูล (Input Unit) ทั้งหมด?",
    options: [
      "คีย์บอร์ด, เมาส์, เครื่องสแกนเนอร์",
      "จอภาพ, เครื่องพิมพ์, ลำโพง",
      "หน่วยประมวลผลกลาง (CPU), แรม (RAM), ฮาร์ดดิสก์",
      "เมนบอร์ด, การ์ดแสดงผล, การ์ดเสียง"
    ],
    answerIndex: 0
  },
  {
    id: 2,
    text: "สัญญาณขัดจังหวะที่อุปกรณ์ต่อพ่วงส่งไปยัง CPU เพื่อขอใช้งานประมวลผลทันที เรียกว่าเทคนิคใด?",
    options: [
      "Polling (การเวียนถาม)",
      "Interrupt (การขัดจังหวะ)",
      "Buffering (การพักข้อมูล)",
      "Handshaking (การประสานงาน)"
    ],
    answerIndex: 1
  },
  {
    id: 3,
    text: "เทคนิคการพักข้อมูลชั่วคราวเพื่อลดช่องว่างความเร็วในการส่งข้อมูลระหว่าง CPU และอุปกรณ์ต่อพ่วงที่ช้ากว่า เรียกว่าอะไร?",
    options: [
      "Caching (การทำแคช)",
      "Spooling (การสพูลลิง)",
      "Buffering (การใช้บัฟเฟอร์)",
      "Direct Memory Access (DMA)"
    ],
    answerIndex: 2
  },
  {
    id: 4,
    text: "อุปกรณ์ต่อพ่วงชนิดใดที่มีความจำเป็นอย่างยิ่งที่ต้องลงโปรแกรมขับเคลื่อน (Driver) เพื่อเข้าถึงฟังก์ชันระดับสูงทั้งหมด?",
    options: [
      "สายต่อไฟเลี้ยงจอภาพ",
      "พัดลมระบายความร้อนเคสคอมพิวเตอร์",
      "เครื่องพิมพ์มัลติฟังก์ชัน (Printer/Scanner) หรือการ์ดจอสเปกสูง",
      "แผ่นกรองแสงจอภาพคอมพิวเตอร์"
    ],
    answerIndex: 2
  },
  {
    id: 5,
    text: "ระบบ 'Plug and Play' (PnP) ของอุปกรณ์ต่อพ่วงส่งผลดีต่อผู้ใช้งานอย่างไร?",
    options: [
      "ทำให้อุปกรณ์ประหยัดกระแสไฟฟ้าได้ 50%",
      "ระบบปฏิบัติการตรวจพบและกำหนดค่าให้กับอุปกรณ์ต่อพ่วงโดยอัตโนมัติทันทีที่เสียบใช้งาน",
      "ทำให้อุปกรณ์ต่อพ่วงทุกชนิดทำงานได้โดยไม่ต้องเปิดสวิตช์เครื่อง",
      "ทำให้อุปกรณ์ต่อพ่วงไม่จำเป็นต้องใช้สายสัญญาณในการเชื่อมต่อ"
    ],
    answerIndex: 1
  },
  {
    id: 6,
    text: "พอร์ตประเภทใดในปัจจุบันที่ได้รับความนิยมสูงสุดในการเชื่อมต่ออุปกรณ์ต่อพ่วงที่หลากหลายประเภทเนื่องจากมีความเร็วสูงและเป็นมาตรฐานสากล?",
    options: [
      "PS/2 Port",
      "USB (Universal Serial Bus)",
      "LPT (Parallel Port)",
      "Serial Port (DB9)"
    ],
    answerIndex: 1
  },
  {
    id: 7,
    text: "เมื่อต้องการส่งต่อภาพและเสียงความละเอียดสูงจากคอมพิวเตอร์ไปยังจอแสดงผลมอนิเตอร์ในปัจจุบัน ควรเลือกใช้พอร์ตชนิดใด?",
    options: [
      "VGA Port",
      "HDMI หรือ DisplayPort",
      "SATA Interface",
      "IDE/PATA Connection"
    ],
    answerIndex: 1
  },
  {
    id: 8,
    text: "ระบบคอมพิวเตอร์ใช้การทำงานใดเพื่อจัดลำดับและเก็บบันทึกคิวงานพิมพ์เอกสารลงหน่วยความจำสำรองก่อนส่งมอบให้เครื่องพิมพ์ที่ความเร็วต่ำกว่า?",
    options: [
      "Spooling (เช่น Print Spooler)",
      "Formatting (การฟอร์แมต)",
      "Partitioning (การแบ่งพาร์ทิชัน)",
      "Defragmenting (การจัดเรียงข้อมูล)"
    ],
    answerIndex: 0
  },
  {
    id: 9,
    text: "หากผู้เรียนพบปัญหาเสียบเมาส์ผ่านช่องพอร์ต USB แล้วไม่มีการตอบสนองใดๆ ลำดับขั้นตอนแรกที่ควรตรวจสอบคืออะไร?",
    options: [
      "สั่งซื้อเมาส์ตัวใหม่ทางออนไลน์มาเปลี่ยนทันที",
      "ทำการติดตั้งระบบปฏิบัติการ Windows ใหม่ทั้งระบบ",
      "ตรวจสอบทางกายภาพว่าพอร์ตและขั้วต่อเสียบแน่นดีหรือไม่ และตรวจสอบสัญญาณไฟบนเมาส์",
      "ถอดสายไฟที่พ่วงกับเคสคอมพิวเตอร์ออกทันที"
    ],
    answerIndex: 2
  },
  {
    id: 10,
    text: "ลำดับการตัดสินใจและทำงานร่วมกันเมื่อผู้ใช้เคาะปุ่มบนคีย์บอร์ดจนกระทั่งอักษรขึ้นจอภาพคืออย่างไร?",
    options: [
      "กดปุ่มเกิดสัญญาณไฟฟ้า -> คอนโทรลเลอร์ตรวจรับส่งรหัส -> ส่งสัญญาณขัดจังหวะ (IRQ) ไปยัง CPU -> CPU สั่งการแสดงรหัสผ่านการ์ดจอสู่หน้าจอ",
      "จอภาพส่งพิกัดไปให้เครื่องพิมพ์ -> เครื่องพิมพ์ตอบสนอง -> แรมเก็บข้อมูล -> คีย์บอร์ดประมวลผล",
      "ข้อมูลพิมพ์ถูกส่งลงฮาร์ดดิสก์เพื่อเซฟ -> จากนั้นส่งไปแรม -> คีย์บอร์ดรับสัญญาณไฟกระพริบ",
      "กดปุ่ม -> CPU ร้อนขึ้นทันที -> เกิดระบบล่มสีน้ำเงิน (Blue Screen)"
    ],
    answerIndex: 0
  }
];

/**
 * Shuffles the options of each question while maintaining correct answerIndex mapping.
 */
export function getShuffledQuestions(original: Question[]): Question[] {
  return original.map(q => {
    const correctAnswerText = q.options[q.answerIndex];
    // Create copy and shuffle using Fisher-Yates
    const shuffledOptions = [...q.options];
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = shuffledOptions[i];
      shuffledOptions[i] = shuffledOptions[j];
      shuffledOptions[j] = temp;
    }
    const newAnswerIndex = shuffledOptions.indexOf(correctAnswerText);
    return {
      ...q,
      options: shuffledOptions,
      answerIndex: newAnswerIndex !== -1 ? newAnswerIndex : q.answerIndex
    };
  });
}
