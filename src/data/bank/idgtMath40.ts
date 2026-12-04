import { Question } from '../../types/exam';

export const IDGT_MATH_40: Question[] = [
  // ========== 1. พีชคณิต ลำดับรูปแบบ และตรรกะการแก้ปัญหา (16 ข้อ) ==========
  {
    id: 'idgt-math-log-1',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'ลำดับตัวเลข $2, 6, 12, 20, 30, \\dots$ จำนวนถัดไปคือข้อใด?',
    choices: ['$38$', '$40$', '$42$', '$44$'],
    correctIndex: 2,
    explanation:
      'ผลต่างระหว่างพจน์เพิ่มขึ้นทีละ $2$ คือ $+4, +6, +8, +10$ พจน์ถัดไปจึงบวก $12$: $30 + 12 = 42$ (หรือ $n(n+1)$ เมื่อ $n=6$ ได้ $6 \\times 7 = 42$)',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-2',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'นิยามตัวดำเนินการใหม่ $a \\oplus b = a^2 - 2b$ จงหาค่าของ $(5 \\oplus 3) \\oplus 10$',
    choices: ['$261$', '$341$', '$361$', '$401$'],
    correctIndex: 1,
    explanation:
      '$5 \\oplus 3 = 5^2 - 2(3) = 25 - 6 = 19$; จากนั้น $19 \\oplus 10 = 19^2 - 2(10) = 361 - 20 = 341$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-log-3',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'กำหนดระบบสมการ $x + 2y = 14$ และ $3x - y = 7$ ค่าของ $x + y$ เท่ากับเท่าใด?',
    choices: ['$7$', '$8$', '$9$', '$10$'],
    correctIndex: 2,
    explanation:
      'จากสมการที่สอง $y = 3x - 7$ แทนในสมการแรก: $x + 2(3x - 7) = 14 \\implies 7x - 14 = 14 \\implies x = 4,\\; y = 5$ ดังนั้น $x + y = 9$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-4',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'สมการเส้นตรงที่ผ่านจุด $(2, 5)$ และ $(4, 11)$ มีความชัน (Slope) และจุดตัดแกน $Y$ คือข้อใด?',
    choices: [
      'ความชัน $3$, จุดตัด $(0, -1)$',
      'ความชัน $3$, จุดตัด $(0, 1)$',
      'ความชัน $2$, จุดตัด $(0, 1)$',
      'ความชัน $4$, จุดตัด $(0, -3)$',
    ],
    correctIndex: 0,
    explanation:
      '$m = \\frac{11 - 5}{4 - 2} = \\frac{6}{2} = 3$; สมการ $y = 3x + c$ แทน $(2,5)$: $5 = 6 + c \\implies c = -1$ จึงตัดแกน $Y$ ที่ $(0, -1)$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-log-5',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'ค่าของ $2^{10} - 2^9$ เท่ากับข้อใด?',
    choices: ['$2$', '$2^8$', '$2^9$', '$512^2$'],
    correctIndex: 2,
    explanation: '$2^{10} - 2^9 = 2^9(2 - 1) = 2^9 \\;(= 512)$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-6',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt:
      'เซิร์ฟเวอร์ A ประมวลผลคำสั่งเสร็จทุก 12 วินาที และเซิร์ฟเวอร์ B ประมวลผลเสร็จทุก 18 วินาที หากเริ่มต้นพร้อมกันเวลา 09:00:00 น. ทั้งสองเครื่องจะทำงานครบรอบพร้อมกันอีกครั้งในเวลากี่นาฬิกา?',
    choices: ['09:00:30 น.', '09:00:36 น.', '09:01:12 น.', '09:03:36 น.'],
    correctIndex: 1,
    explanation: 'ค.ร.น. ของ $12$ และ $18$ คือ $36$ วินาที จึงพร้อมกันอีกครั้งที่ 09:00:36 น.',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-7',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'จงหาค่า $x$ จากสมการ $3^{2x - 1} = 27^{x - 2}$',
    choices: ['$3$', '$4$', '$5$', '$6$'],
    correctIndex: 2,
    explanation:
      '$3^{2x - 1} = (3^3)^{x - 2} = 3^{3x - 6} \\implies 2x - 1 = 3x - 6 \\implies x = 5$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-log-8',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'จำนวนเต็มบวกที่น้อยที่สุดซึ่งสอดคล้องกับอสมการ $5x - 7 > 2x + 8$ คือจำนวนใด?',
    choices: ['$4$', '$5$', '$6$', '$7$'],
    correctIndex: 2,
    explanation: '$3x > 15 \\implies x > 5$ จำนวนเต็มบวกที่น้อยที่สุดที่มากกว่า $5$ คือ $6$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-9',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt:
      'หุ่นยนต์ตัวหนึ่งเคลื่อนที่ตามลำดับขั้น: ก้าวที่ 1 เดิน 3 เมตร, ก้าวที่ 2 เดิน 7 เมตร, ก้าวที่ 3 เดิน 11 เมตร, $\\dots$ หากต้องการระยะทางในก้าวที่ $n$ เป็นสูตรพจน์ทั่วไป จะตรงกับข้อใด?',
    choices: ['$4n - 1$', '$3n + 1$', '$4n + 1$', '$2n + 1$'],
    correctIndex: 0,
    explanation:
      'ลำดับเลขคณิต $a_1 = 3$, ผลต่างร่วม $d = 4$ ดังนั้น $a_n = 3 + (n - 1)4 = 4n - 1$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-log-10',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'ผลบวกของจำนวนคี่บวก $15$ จำนวนแรก ($1 + 3 + 5 + \\dots + 29$) มีค่าเท่ากับข้อใด?',
    choices: ['$195$', '$210$', '$225$', '$255$'],
    correctIndex: 2,
    explanation: 'ผลบวกของจำนวนคี่บวก $n$ จำนวนแรกเท่ากับ $n^2$ ดังนั้น $15^2 = 225$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-11',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    sourceTag: 'ข้อสอบเก่า เตรียมอุดมฯ (จำจากห้องสอบ TU85)',
    prompt: 'ถ้า $x^2 - 4x + 1 = 0$ (โดย $x \\ne 0$) แล้วค่าของ $x^2 + \\frac{1}{x^2}$ เท่ากับเท่าใด?',
    choices: ['$10$', '$14$', '$16$', '$18$'],
    correctIndex: 1,
    explanation:
      '【หลักการ】หารสมการกำลังสองด้วย $x$ เพื่อหาผลบวกส่วนกลับ $x + \\frac{1}{x}$\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) นำ $x$ หารตลอดสมการ $x^2 - 4x + 1 = 0$ จะได้ $x - 4 + \\frac{1}{x} = 0 \\implies x + \\frac{1}{x} = 4$\n' +
      '2) ยกกำลังสองทั้งสองข้าง: $\\left(x + \\frac{1}{x}\\right)^2 = 4^2 \\implies x^2 + 2 + \\frac{1}{x^2} = 16$\n' +
      '3) ย้าย $2$ ไปลบ: $x^2 + \\frac{1}{x^2} = 16 - 2 = 14$\n' +
      '【ข้อควรระวัง】พจน์กลางของ $\\left(x + \\frac{1}{x}\\right)^2$ คือ $2$ ไม่ใช่ $6$ อย่าเผลอลบผิดเป็น $10$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-log-12',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'ข้อความเชิงตรรกะ "ถ้านักเรียนส่งงานครบ แล้วนักเรียนจะผ่านเกณฑ์" สมมูลกับข้อความใด?',
    choices: [
      'ถ้านักเรียนผ่านเกณฑ์ แล้วนักเรียนส่งงานครบ',
      'ถ้านักเรียนไม่ส่งงานครบ แล้วนักเรียนจะไม่ผ่านเกณฑ์',
      'ถ้านักเรียนไม่ผ่านเกณฑ์ แล้วนักเรียนส่งงานไม่ครบ',
      'นักเรียนส่งงานครบ และนักเรียนผ่านเกณฑ์',
    ],
    correctIndex: 2,
    explanation:
      'ประโยคเงื่อนไข $p \\rightarrow q$ สมมูลกับ Contrapositive คือ $\\sim q \\rightarrow \\sim p$ ("ถ้าไม่ผ่านเกณฑ์ แสดงว่าส่งงานไม่ครบ")',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-math-log-13',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt:
      'ร้านอุปกรณ์คอมพิวเตอร์จัดโปรโมชันลดราคาคีย์บอร์ด $20\\%$ จากป้าย แล้วลดเพิ่มอีก $10\\%$ จากราคาที่ลดแล้ว ลูกค้าจะได้ส่วนลดรวมเทียบกับราคาป้ายจริงกี่เปอร์เซ็นต์?',
    choices: ['$28\\%$', '$30\\%$', '$32\\%$', '$25\\%$'],
    correctIndex: 0,
    explanation:
      'สมมติราคา $100$ บาท ลด $20\\%$ เหลือ $80$ บาท ลดเพิ่ม $10\\%$ ของ $80$ ($= 8$) เหลือ $72$ บาท จึงลดรวม $28\\%$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-14',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'ผลคูณของคำตอบทั้งหมดของสมการ $x^2 - 8x + 12 = 0$ เท่ากับข้อใด?',
    choices: ['$-12$', '$8$', '$12$', '$-8$'],
    correctIndex: 2,
    explanation:
      'แยกตัวประกอบได้ $(x - 2)(x - 6) = 0$ คำตอบคือ $2$ และ $6$ ผลคูณเท่ากับ $12$ (หรือตามสูตร $\\frac{c}{a} = \\frac{12}{1} = 12$)',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-log-15',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt:
      'ในการทดสอบตรรกะ: นักเรียน 3 คน คือ เอก บี และซี มีเพียง 1 คนที่เขียนโค้ดเสร็จ เอกกล่าวว่า "บีทำเสร็จ", บีกล่าวว่า "ผมไม่ได้ทำ", ซีกล่าวว่า "เอกโกหก" หากมีผู้พูดจริงเพียง 1 คนเท่านั้น ใครคือผู้ที่เขียนโค้ดเสร็จ?',
    choices: ['เอก', 'บี', 'ซี', 'สรุปไม่ได้'],
    correctIndex: 1,
    explanation:
      'ทดสอบกรณี บี ทำเสร็จ: เอกพูดจริง ("บีทำเสร็จ"), บีพูดเท็จ ("ผมไม่ได้ทำ"), ซีพูดเท็จ ("เอกโกหก") ทำให้มีผู้พูดจริงเพียง 1 คนตามเงื่อนไข ดังนั้น บี คือผู้ที่เขียนโค้ดเสร็จ',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-math-log-16',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-logic',
    prompt: 'กราฟของพาราโบลา $y = (x - 3)^2 + 5$ มีจุดยอด (Vertex) และค่าต่ำสุดเท่าใด?',
    choices: [
      'จุดยอด $(3, 5)$, ค่าต่ำสุด $5$',
      'จุดยอด $(-3, 5)$, ค่าต่ำสุด $5$',
      'จุดยอด $(3, -5)$, ค่าต่ำสุด $-5$',
      'จุดยอด $(5, 3)$, ค่าต่ำสุด $3$',
    ],
    correctIndex: 0,
    explanation:
      'รูปมาตรฐาน $y = a(x - h)^2 + k$ เมื่อ $a = 1 > 0$ เป็นหงาย จุดยอด $(h, k) = (3, 5)$ มีค่าต่ำสุด $y = 5$',
    difficulty: 'พื้นฐาน',
  },

  // ========== 2. เรขาคณิต พิกัดฉาก และการแปลงทางเรขาคณิต (12 ข้อ) ==========
  {
    id: 'idgt-math-geo-1',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: 'ระยะทางระหว่างจุด $A(-2, 3)$ และจุด $B(4, 11)$ บนระนาบพิกัดฉากเท่ากับกี่หน่วย?',
    choices: ['8 หน่วย', '10 หน่วย', '12 หน่วย', '14 หน่วย'],
    correctIndex: 1,
    explanation:
      '$d = \\sqrt{(4 - (-2))^2 + (11 - 3)^2} = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$ หน่วย',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-2',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: "เมื่อสะท้อนจุด $P(5, -2)$ บนหน้าจอเกมกราฟิกข้ามแกน $X$ จะได้จุดภาพ $P'$ ที่มีพิกัดตรงกับข้อใด?",
    choices: ['$(-5, -2)$', '$(5, 2)$', '$(-5, 2)$', '$(-2, 5)$'],
    correctIndex: 1,
    explanation:
      'การสะท้อนข้ามแกน $X$ พิกัด $(x, y)$ จะเปลี่ยนเป็น $(x, -y)$ ดังนั้น $(5, -2) \\rightarrow (5, 2)$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-3',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: 'วัตถุ 2 มิติที่พิกัด $(3, 4)$ ถูกหมุนทวนเข็มนาฬิกา $90^\\circ$ รอบจุดกำเนิด $(0, 0)$ จะไปอยู่ที่พิกัดใด?',
    choices: ['$(-4, 3)$', '$(4, -3)$', '$(-3, -4)$', '$(-3, 4)$'],
    correctIndex: 0,
    explanation:
      'การหมุนทวนเข็มนาฬิกา $90^\\circ$ รอบจุด $(0,0)$ จะเปลี่ยนพิกัด $(x, y)$ เป็น $(-y, x)$ ดังนั้น $(3, 4) \\rightarrow (-4, 3)$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-geo-4',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: 'จุดกึ่งกลางของส่วนของเส้นตรงที่เชื่อมระหว่างจุด $(-4, 7)$ และ $(10, -1)$ คือพิกัดใด?',
    choices: ['$(3, 3)$', '$(7, 4)$', '$(6, 6)$', '$(3, 4)$'],
    correctIndex: 0,
    explanation:
      'จุดกึ่งกลาง $= \\left(\\frac{-4 + 10}{2},\\; \\frac{7 + (-1)}{2}\\right) = \\left(\\frac{6}{2},\\; \\frac{6}{2}\\right) = (3, 3)$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-5',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'สไปรต์ (Sprite) อยู่ ณ พิกัด $(-1, 6)$ ถูกเลื่อนขนานด้วยเวกเตอร์ $(4, -9)$ จากนั้นสะท้อนข้ามแกน $Y$ จะไปหยุดที่พิกัดสุดท้ายใด?',
    choices: ['$(-3, -3)$', '$(3, -3)$', '$(-3, 3)$', '$(5, 3)$'],
    correctIndex: 0,
    explanation:
      'เลื่อนขนาน: $(-1+4,\\; 6-9) = (3, -3)$; สะท้อนข้ามแกน $Y$ เปลี่ยน $x$ เป็น $-x$: $(-3, -3)$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-geo-6',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'จอภาพสี่เหลี่ยมผืนผ้าอัตราส่วนกว้างต่อยาว $16 : 9$ มีความกว้าง 32 เซนติเมตร เส้นทแยงมุมของจอภาพนี้ยาวกี่เซนติเมตร? (ค่าประมาณใกล้เคียง)',
    choices: ['$\\sqrt{1348}$ ซม.', '$40$ ซม.', '$\\sqrt{1349}$ ซม.', '$\\sqrt{1280}$ ซม.'],
    correctIndex: 0,
    explanation:
      'ความกว้าง $32 = 16 \\times 2$ ดังนั้นความสูง $= 9 \\times 2 = 18$ ซม.; เส้นทแยงมุม $= \\sqrt{32^2 + 18^2} = \\sqrt{1024 + 324} = \\sqrt{1348}$ ซม.',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-geo-7',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'ถังทรงกระบอกใบหนึ่งมีรัศมี 7 เซนติเมตร และสูง 10 เซนติเมตร ปริมาตรของถังใบนี้เท่ากับกี่ลูกบาศก์เซนติเมตร? (กำหนด $\\pi \\approx \\frac{22}{7}$)',
    choices: ['440 ลบ.ซม.', '770 ลบ.ซม.', '1,540 ลบ.ซม.', '3,080 ลบ.ซม.'],
    correctIndex: 2,
    explanation:
      '$V = \\pi r^2 h = \\frac{22}{7} \\times 7^2 \\times 10 = 22 \\times 7 \\times 10 = 1{,}540$ ลูกบาศก์เซนติเมตร',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-8',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'สามเหลี่ยมมุมฉาก $ABC$ มีมุม $C$ เป็นมุมฉาก ด้าน $AC$ ยาว $5$ หน่วย ด้าน $BC$ ยาว $12$ หน่วย ค่าของ $\\sin A + \\cos A$ เท่ากับเท่าใด?',
    choices: ['$\\frac{17}{13}$', '$\\frac{12}{13}$', '$\\frac{7}{13}$', '$1$'],
    correctIndex: 0,
    explanation:
      '$AB = \\sqrt{5^2 + 12^2} = 13$; $\\sin A = \\frac{BC}{AB} = \\frac{12}{13}$ และ $\\cos A = \\frac{AC}{AB} = \\frac{5}{13}$ ดังนั้น $\\frac{12}{13} + \\frac{5}{13} = \\frac{17}{13}$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-geo-9',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: 'รูปสามเหลี่ยมที่มีจุดยอดอยู่ที่ $(0, 0),\\; (6, 0)$ และ $(2, 5)$ มีพื้นที่กี่ตารางหน่วย?',
    choices: ['12 ตารางหน่วย', '15 ตารางหน่วย', '20 ตารางหน่วย', '30 ตารางหน่วย'],
    correctIndex: 1,
    explanation:
      'ฐานอยู่บนแกน $X$ จาก $(0,0)$ ถึง $(6,0)$ ยาว $6$ หน่วย สูงเท่ากับพิกัด $y$ ของจุดยอดคือ $5$ หน่วย พื้นที่ $= \\frac{1}{2} \\times 6 \\times 5 = 15$ ตารางหน่วย',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-10',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt: 'รูปหลายเหลี่ยมด้านเท่ามุมเท่ารูปหนึ่งมีผลรวมมุมภายในเท่ากับ $1{,}080^\\circ$ รูปนี้มีกี่ด้าน?',
    choices: ['6 ด้าน', '7 ด้าน', '8 ด้าน', '9 ด้าน'],
    correctIndex: 2,
    explanation: 'ผลรวมมุมภายใน $= (n - 2) \\times 180^\\circ = 1{,}080^\\circ \\implies n - 2 = 6 \\implies n = 8$ ด้าน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-geo-11',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'เมื่อขยายสเกลโมเดลลูกบาศก์ 3 มิติให้ความยาวด้านทุกด้านเพิ่มขึ้นเป็น 3 เท่า ปริมาตรของลูกบาศก์ใหม่จะเพิ่มขึ้นเป็นกี่เท่าของเดิม?',
    choices: ['3 เท่า', '9 เท่า', '18 เท่า', '27 เท่า'],
    correctIndex: 3,
    explanation:
      'ปริมาตรแปรผันตามกำลังสามของความยาวด้าน ดังนั้นเมื่อด้านเพิ่ม $3$ เท่า ปริมาตรจะเพิ่ม $3^3 = 27$ เท่า',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-math-geo-12',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-geo',
    prompt:
      'เสาธงสูงตั้งฉากกับพื้นดิน ทอดเงายาว 12 เมตร ในขณะที่ไม้เมตรยาว 1 เมตรปักตั้งฉากทอดเงายาว 0.8 เมตร เสาธงสูงกี่เมตร?',
    choices: ['9.6 เมตร', '14 เมตร', '15 เมตร', '16 เมตร'],
    correctIndex: 2,
    explanation:
      'โดยสามเหลี่ยมคล้าย: $\\frac{\\text{ความสูงเสาธง}}{12} = \\frac{1}{0.8} \\implies \\text{ความสูง} = \\frac{12}{0.8} = 15$ เมตร',
    difficulty: 'พื้นฐาน',
  },

  // ========== 3. สถิติ การวิเคราะห์ข้อมูล และความน่าจะเป็น (12 ข้อ) ==========
  {
    id: 'idgt-math-dat-1',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'คะแนนสอบวิชาวิทยาการคำนวณของนักเรียน 7 คน คือ $12, 15, 18, 12, 20, 14, 14$ ค่าเฉลี่ยเลขคณิตและมัธยฐานตรงกับข้อใด?',
    choices: [
      'ค่าเฉลี่ย 15, มัธยฐาน 14',
      'ค่าเฉลี่ย 14, มัธยฐาน 15',
      'ค่าเฉลี่ย 15, มัธยฐาน 15',
      'ค่าเฉลี่ย 14.5, มัธยฐาน 14',
    ],
    correctIndex: 0,
    explanation:
      'ผลรวม $= 105$, ค่าเฉลี่ย $= \\frac{105}{7} = 15$; เรียงข้อมูล: $12, 12, 14, 14, 15, 18, 20$ ตัวกลางที่ 4 คือ $14$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-2',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt: 'รหัส PIN 4 หลักที่สร้างจากตัวเลข $0\\text{–}9$ โดยห้ามใช้ตัวเลขซ้ำกันเลย มีจำนวนวิธีสร้างได้ทั้งหมดกี่แบบ?',
    choices: ['10,000 แบบ', '5,040 แบบ', '4,536 แบบ', '6,561 แบบ'],
    correctIndex: 1,
    explanation: 'หลักแรกเลือกได้ $10$ วิธี, ถัดมา $9, 8, 7$ วิธี รวม $10 \\times 9 \\times 8 \\times 7 = 5{,}040$ แบบ',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-dat-3',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'การแข่งขันโครงงานดิจิทัลให้น้ำหนักคะแนน ความคิดสร้างสรรค์ $30\\%$, ความถูกต้องทางเทคนิค $50\\%$ และ การนำเสนอ $20\\%$ หากทีมหนึ่งได้คะแนน $80, 90$ และ $75$ ตามลำดับ คะแนนเฉลี่ยถ่วงน้ำหนักคือเท่าใด?',
    choices: ['$81.7$', '$84.0$', '$85.0$', '$86.5$'],
    correctIndex: 1,
    explanation: '$(80 \\times 0.30) + (90 \\times 0.50) + (75 \\times 0.20) = 24 + 45 + 15 = 84.0$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-4',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'กล่องอุปกรณ์มีสาย USB ที่ใช้งานได้ 7 เส้น และสายชำรุด 3 เส้น สุ่มหยิบขึ้นมา 1 เส้น ความน่าจะเป็นที่จะได้สายที่ใช้งานได้เท่ากับข้อใด?',
    choices: ['$\\frac{3}{10}$', '$\\frac{7}{10}$', '$\\frac{3}{7}$', '$\\frac{1}{3}$'],
    correctIndex: 1,
    explanation: '$n(E) = 7,\\; n(S) = 7 + 3 = 10$ ดังนั้น $P(E) = \\frac{7}{10}$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-5',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'ความน่าจะเป็นที่ระบบสำรองไฟหลักจะล่มคือ $0.05$ และความน่าจะเป็นที่ระบบสำรองไฟรองจะล่มคือ $0.10$ (อิสระต่อกัน) ความน่าจะเป็นที่ระบบทั้งสองจะล่มพร้อมกันเท่ากับเท่าใด?',
    choices: ['$0.15$', '$0.05$', '$0.005$', '$0.855$'],
    correctIndex: 2,
    explanation: 'เหตุการณ์อิสระต่อกันเกิดพร้อมกัน: $P(A \\cap B) = 0.05 \\times 0.10 = 0.005$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-dat-6',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'ชุดข้อมูลเวลาตอบสนองของเซิร์ฟเวอร์ (ms) คือ $10, 12, 15, 18, 20, 22, 25, 30, 35, 120$ หากมีค่าผิดปกติ (Outlier) $120$ เพิ่มเข้ามา ค่าสถิติใดได้รับผลกระทบมากที่สุด?',
    choices: [
      'ฐานนิยม (Mode)',
      'มัธยฐาน (Median)',
      'ค่าเฉลี่ยเลขคณิต (Mean)',
      'ควอร์ไทล์ที่ 1 ($Q_1$)',
    ],
    correctIndex: 2,
    explanation:
      'ค่าเฉลี่ยเลขคณิตใช้ทุกค่ามาคำนวณ จึงไวต่อค่าผิดปกติ (Outlier) สูงมาก ส่วนมัธยฐานและควอร์ไทล์อิงตำแหน่งจึงได้รับผลกระทบน้อยกว่า',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-dat-7',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'โยนลูกเต๋าเที่ยงตรง 2 ลูกพร้อมกัน 1 ครั้ง ความน่าจะเป็นที่ผลบวกของแต้มบนหน้าลูกเต๋าทั้งสองลูกจะมากกว่า $9$ เท่ากับข้อใด?',
    choices: ['$\\frac{1}{12}$', '$\\frac{1}{9}$', '$\\frac{1}{6}$', '$\\frac{5}{36}$'],
    correctIndex: 2,
    explanation:
      'แต้มรวม $> 9$ คือ $10, 11, 12$ ได้แก่ $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$ รวม $6$ วิธี จาก $36$ วิธี $= \\frac{6}{36} = \\frac{1}{6}$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-dat-8',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'นักเรียนกลุ่ม A จำนวน 20 คน มีคะแนนเฉลี่ย 75 คะแนน และกลุ่ม B จำนวน 30 คน มีคะแนนเฉลี่ย 85 คะแนน คะแนนเฉลี่ยรวมของนักเรียนทั้ง 50 คนเท่ากับกี่คะแนน?',
    choices: ['80 คะแนน', '81 คะแนน', '82 คะแนน', '83 คะแนน'],
    correctIndex: 1,
    explanation:
      'รวมคะแนน $= (20 \\times 75) + (30 \\times 85) = 1{,}500 + 2{,}550 = 4{,}050$; เฉลี่ยรวม $= \\frac{4{,}050}{50} = 81$ คะแนน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-9',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'จากแผนภาพกล่อง (Box Plot) แสดงผลสอบ: ค่าต่ำสุด $= 40$, $Q_1 = 55$, $Q_2 = 68$, $Q_3 = 82$, ค่าสูงสุด $= 95$ ช่วงพิสัยระหว่างควอร์ไทล์ (IQR) มีค่าเท่ากับข้อใด?',
    choices: ['$27$', '$28$', '$55$', '$13$'],
    correctIndex: 0,
    explanation: '$\\text{IQR} = Q_3 - Q_1 = 82 - 55 = 27$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-10',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'ต้องเลือกตัวแทนนักเรียน 2 คน จากผู้สมัครโครงการ IDGT ทั้งหมด 5 คน เพื่อไปแข่งขันเขียนโปรแกรม สามารถจัดทีมได้กี่วิธีที่แตกต่างกัน?',
    choices: ['10 วิธี', '20 วิธี', '25 วิธี', '120 วิธี'],
    correctIndex: 0,
    explanation: 'จัดหมู่ $\\binom{5}{2} = \\frac{5 \\times 4}{2 \\times 1} = 10$ วิธี',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-math-dat-11',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'ตารางแจกแจงข้อมูลการใช้งานแอปพลิเคชันแสดงว่า ร้อยละ 40 ใช้เวลา 1–2 ชม./วัน และร้อยละ 25 ใช้เวลามากกว่า 2 ชม./วัน หากสำรวจนักเรียน 240 คน จะมีกี่คนที่ใช้เวลาน้อยกว่า 1 ชม./วัน?',
    choices: ['60 คน', '72 คน', '84 คน', '96 คน'],
    correctIndex: 2,
    explanation:
      'ส่วนที่เหลือคือน้อยกว่า 1 ชม. $= 100\\% - (40\\% + 25\\%) = 35\\%$ ของ $240$ คน $= 0.35 \\times 240 = 84$ คน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-math-dat-12',
    programId: 'IDGT',
    subjectId: 'idgt-math',
    topicId: 'idgt-math-data',
    prompt:
      'ข้อมูลชุดหนึ่งมี 5 จำนวนคือ $x, 10, 14, 18, 22$ เรียงจากน้อยไปมากแล้วพบว่าค่าเฉลี่ยเลขคณิตเท่ากับมัธยฐาน จงหาค่าของ $x$',
    choices: ['$4$', '$6$', '$8$', '$9$'],
    correctIndex: 1,
    explanation:
      'มัธยฐานคือตัวที่ 3 $= 14$; ดังนั้น $\\frac{x + 10 + 14 + 18 + 22}{5} = 14 \\implies x + 64 = 70 \\implies x = 6$',
    difficulty: 'วิเคราะห์',
  },
];
