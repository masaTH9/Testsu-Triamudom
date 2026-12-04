import { Question } from '../../types/exam';

export const ISMT_MATH_40: Question[] = [
  // ========== 1. พีชคณิต พหุนาม และระบบสมการ (16 ข้อ) ==========
  {
    id: 'ismt-alg-1',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'ถ้า $x + y = 9$ และ $xy = 14$ แล้วค่าของ $x^2 + y^2$ เท่ากับข้อใด?',
    choices: ['$49$', '$53$', '$67$', '$81$'],
    correctIndex: 1,
    explanation:
      '$(x+y)^2 = x^2 + 2xy + y^2 \\implies 81 = x^2 + y^2 + 28 \\implies x^2 + y^2 = 53$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-2',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'คำตอบของสมการกำลังสอง $2x^2 - 7x - 15 = 0$ คือข้อใด?',
    choices: [
      '$x = 5$ หรือ $x = -\\frac{3}{2}$',
      '$x = -5$ หรือ $x = \\frac{3}{2}$',
      '$x = 3$ หรือ $x = -\\frac{5}{2}$',
      '$x = 5$ หรือ $x = \\frac{3}{2}$',
    ],
    correctIndex: 0,
    explanation: '$(2x + 3)(x - 5) = 0 \\implies x = -\\frac{3}{2}$ หรือ $x = 5$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-3',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt:
      'ผลบวกของจำนวนเต็มบวกสองจำนวนเท่ากับ $32$ และสามเท่าของจำนวนน้อยมากกว่าสองเท่าของจำนวนมากอยู่ $11$ ผลคูณของจำนวนทั้งสองเป็นเท่าใด?',
    choices: ['$231$', '$240$', '$247$', '$255$'],
    correctIndex: 3,
    explanation:
      '$x + y = 32$ และ $3x - 2y = 11 \\implies x = 15,\\; y = 17$ ดังนั้นผลคูณ $= 15 \\times 17 = 255$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-4',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'ค่าของ $\\sqrt{75} + \\sqrt{48} - \\sqrt{27}$ มีค่าเท่ากับข้อใด?',
    choices: ['$3\\sqrt{3}$', '$6\\sqrt{3}$', '$9\\sqrt{3}$', '$12\\sqrt{3}$'],
    correctIndex: 1,
    explanation: '$5\\sqrt{3} + 4\\sqrt{3} - 3\\sqrt{3} = 6\\sqrt{3}$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-5',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'พาราโบลา $y = 2(x - 3)^2 + 5$ มีจุดยอดและค่าต่ำสุดตรงกับข้อใด?',
    choices: [
      'จุดยอด $(-3, 5)$ ค่าต่ำสุด $5$',
      'จุดยอด $(3, 5)$ ค่าต่ำสุด $5$',
      'จุดยอด $(3, -5)$ ค่าสูงสุด $5$',
      'จุดยอด $(2, 3)$ ค่าต่ำสุด $2$',
    ],
    correctIndex: 1,
    explanation:
      '$y = a(x - h)^2 + k$ มีจุดยอด $(h, k) = (3, 5)$ และ $a > 0$ จึงมีค่าต่ำสุดเท่ากับ $5$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-6',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    sourceTag: 'ข้อสอบเก่า เตรียมอุดมฯ (จำจากห้องสอบ TU86)',
    prompt: 'กำหนดให้ $x^2 - 3x + 1 = 0$ (โดย $x \\ne 0$) จงหาค่าของ $x^3 + \\frac{1}{x^3}$ เท่ากับข้อใด?',
    choices: ['$18$', '$21$', '$24$', '$27$'],
    correctIndex: 0,
    explanation:
      '【หลักการ】จัดรูปสมการเพื่อหาค่า $x + \\frac{1}{x}$ ก่อนใช้เอกลักษณ์กำลังสามสมบูรณ์\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) นำ $x$ หารตลอดสมการ $x^2 - 3x + 1 = 0$ จะได้ $x - 3 + \\frac{1}{x} = 0 \\implies x + \\frac{1}{x} = 3$\n' +
      '2) จากเอกลักษณ์ $\\left(x + \\frac{1}{x}\\right)^3 = x^3 + \\frac{1}{x^3} + 3\\left(x + \\frac{1}{x}\\right)$\n' +
      '3) แทนค่า: $3^3 = \\left(x^3 + \\frac{1}{x^3}\\right) + 3(3) \\implies 27 = \\left(x^3 + \\frac{1}{x^3}\\right) + 9 \\implies x^3 + \\frac{1}{x^3} = 18$\n' +
      '【ข้อควรระวัง】ผู้เข้าสอบมักเผลอตอบ $27$ (ลืมลบ $3(3) = 9$) หรือคำนวณ $x^2 + \\frac{1}{x^2} = 7$ แล้วหยุด',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-7',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'ผลบวกของคำตอบทั้งหมดของสมการ $x^2 - 9x + 14 = 0$ มีค่าเท่ากับข้อใด?',
    choices: ['$-9$', '$7$', '$9$', '$14$'],
    correctIndex: 2,
    explanation:
      'แยกตัวประกอบ $(x - 2)(x - 7) = 0$ คำตอบคือ $2$ และ $7$ ผลบวก $= 2 + 7 = 9$ (หรือใช้สูตรผลบวกของราก $-\\frac{b}{a} = \\frac{9}{1} = 9$)',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-8',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'จำนวนเต็มที่สอดคล้องกับอสมการ $-3 \\le 2x - 1 < 7$ มีทั้งหมดกี่จำนวน?',
    choices: ['4 จำนวน', '5 จำนวน', '6 จำนวน', '7 จำนวน'],
    correctIndex: 1,
    explanation:
      'บวก $1$ ตลอดอสมการ: $-2 \\le 2x < 8 \\implies$ หาร $2$: $-1 \\le x < 4$ จำนวนเต็มคือ $-1, 0, 1, 2, 3$ รวม 5 จำนวน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-9',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'ถ้า $2^{x+1} = 64$ และ $3^{y-1} = 27$ แล้วค่าของ $x + y$ เท่ากับข้อใด?',
    choices: ['$7$', '$8$', '$9$', '$10$'],
    correctIndex: 2,
    explanation:
      '$2^{x+1} = 2^6 \\implies x + 1 = 6 \\implies x = 5$; $3^{y-1} = 3^3 \\implies y - 1 = 3 \\implies y = 4$ ดังนั้น $x + y = 5 + 4 = 9$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-10',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt:
      'ท่อ A เปิดน้ำเต็มถังใช้เวลา 6 ชั่วโมง ท่อ B เปิดน้ำเต็มถังใช้เวลา 12 ชั่วโมง หากเปิดทั้งสองท่อพร้อมกัน จะเต็มถังในเวลากี่ชั่วโมง?',
    choices: ['3 ชั่วโมง', '4 ชั่วโมง', '5 ชั่วโมง', '9 ชั่วโมง'],
    correctIndex: 1,
    explanation:
      'อัตราการทำงานรวมต่อชั่วโมง $= \\frac{1}{6} + \\frac{1}{12} = \\frac{3}{12} = \\frac{1}{4}$ ถัง/ชม. ดังนั้นเต็มถังใน 4 ชั่วโมง',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'ismt-alg-11',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    sourceTag: 'ข้อสอบเก่า เตรียมอุดมฯ (จำจากห้องสอบ TU85)',
    prompt:
      'ถ้าสมการ $x^2 - 4x + 1 = 0$ มีรากเป็นจำนวนจริง $x \\ne 0$ แล้วค่าของ $x^2 + \\frac{1}{x^2} + 2\\left(x + \\frac{1}{x}\\right)$ เท่ากับข้อใด?',
    choices: ['$14$', '$18$', '$22$', '$24$'],
    correctIndex: 2,
    explanation:
      '【หลักการ】หารตลอดด้วย $x$ เพื่อเชื่อมโยง $x + \\frac{1}{x}$ กับ $x^2 + \\frac{1}{x^2}$\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) หารสมการ $x^2 - 4x + 1 = 0$ ตลอดด้วย $x$ ได้ $x + \\frac{1}{x} = 4$\n' +
      '2) ยกกำลังสองทั้งสองข้าง: $\\left(x + \\frac{1}{x}\\right)^2 = 16 \\implies x^2 + 2 + \\frac{1}{x^2} = 16 \\implies x^2 + \\frac{1}{x^2} = 14$\n' +
      '3) แทนในสิ่งที่โจทย์ถาม: $14 + 2(4) = 14 + 8 = 22$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-12',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'กำหนดสมการกำลังสอง $x^2 - 6x + m = 0$ มีคำตอบเพียงค่าเดียว (รากซ้ำ) ค่าของ $m$ เท่ากับข้อใด?',
    choices: ['$3$', '$6$', '$9$', '$12$'],
    correctIndex: 2,
    explanation:
      'สมการกำลังสองมีคำตอบเดียวเมื่อ Discriminant $b^2 - 4ac = 0 \\implies (-6)^2 - 4(1)(m) = 0 \\implies 36 - 4m = 0 \\implies m = 9$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-13',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'ค่าของ $\\frac{2^{30} + 2^{30}}{2^{28}}$ มีค่าเท่ากับข้อใด?',
    choices: ['$2$', '$4$', '$8$', '$16$'],
    correctIndex: 2,
    explanation: '$\\frac{2 \\times 2^{30}}{2^{28}} = \\frac{2^{31}}{2^{28}} = 2^3 = 8$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-14',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt:
      'ปัจจุบันบิดามีอายุมากกว่าบุตร 24 ปี อีก 6 ปีข้างหน้า อายุของบิดาจะเป็น 3 เท่าของอายุบุตร ปัจจุบันบุตรมีอายุกี่ปี?',
    choices: ['6 ปี', '8 ปี', '10 ปี', '12 ปี'],
    correctIndex: 0,
    explanation:
      'ให้ปัจจุบันบุตรอายุ $x$ ปี บิดาอายุ $x + 24$ ปี อีก 6 ปี: $(x + 24) + 6 = 3(x + 6) \\implies x + 30 = 3x + 18 \\implies 2x = 12 \\implies x = 6$ ปี',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-alg-15',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'จัดรูป $\\frac{6}{\\sqrt{5} - \\sqrt{2}}$ ให้ตัวส่วนไม่ติดราก จะได้ผลลัพธ์ตรงกับข้อใด?',
    choices: [
      '$2(\\sqrt{5} + \\sqrt{2})$',
      '$2(\\sqrt{5} - \\sqrt{2})$',
      '$3(\\sqrt{5} + \\sqrt{2})$',
      '$\\sqrt{5} + \\sqrt{2}$',
    ],
    correctIndex: 0,
    explanation:
      'คูณด้วยสังยุค $\\frac{\\sqrt{5} + \\sqrt{2}}{\\sqrt{5} + \\sqrt{2}}$: $\\frac{6(\\sqrt{5} + \\sqrt{2})}{5 - 2} = \\frac{6(\\sqrt{5} + \\sqrt{2})}{3} = 2(\\sqrt{5} + \\sqrt{2})$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-alg-16',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-algebra',
    prompt: 'กราฟเส้นตรงผ่านจุด $(2, 5)$ และตั้งฉากกับเส้นตรง $y = -\\frac{1}{2}x + 3$ มีสมการตรงกับข้อใด?',
    choices: [
      '$y = 2x + 1$',
      '$y = 2x - 1$',
      '$y = -2x + 9$',
      '$y = \\frac{1}{2}x + 4$',
    ],
    correctIndex: 0,
    explanation:
      'เส้นตรงตั้งฉากกันผลคูณความชัน $= -1$ ดังนั้น $m = 2$ แทนจุด $(2, 5)$ ใน $y = 2x + c \\implies 5 = 4 + c \\implies c = 1$ สมการคือ $y = 2x + 1$',
    difficulty: 'ประยุกต์',
  },

  // ========== 2. เรขาคณิต ตรีโกณมิติ และวงกลม (14 ข้อ) ==========
  {
    id: 'ismt-geo-1',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'สามเหลี่ยมมุมฉาก $ABC$ มีมุม $C$ เป็นมุมฉาก ถ้า $\\sin A = \\frac{5}{13}$ แล้วค่าของ $\\cos A + \\tan A$ เท่ากับเท่าใด?',
    choices: ['$\\frac{17}{13}$', '$\\frac{209}{156}$', '$\\frac{18}{13}$', '$\\frac{7}{12}$'],
    correctIndex: 1,
    explanation:
      'ด้านประชิด $= 12$ ดังนั้น $\\cos A = \\frac{12}{13},\\; \\tan A = \\frac{5}{12} \\implies \\frac{12}{13} + \\frac{5}{12} = \\frac{144 + 65}{156} = \\frac{209}{156}$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-geo-2',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt: 'กรวยตรงมีรัศมีฐาน 6 ซม. สูงตรง 8 ซม. พื้นที่ผิวข้างของกรวยมีค่ากี่ตารางเซนติเมตร?',
    choices: ['$48\\pi$', '$60\\pi$', '$80\\pi$', '$96\\pi$'],
    correctIndex: 1,
    explanation:
      'สูงเอียง $l = \\sqrt{6^2 + 8^2} = 10 \\implies$ พื้นที่ผิวข้าง $= \\pi r l = \\pi(6)(10) = 60\\pi$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-geo-3',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'ในวงกลมจุดศูนย์กลาง $O$ มุมที่จุดศูนย์กลาง $\\angle AOB$ กาง $116^\\circ$ มุมในส่วนโค้ง $\\angle ACB$ ที่รองรับด้วยส่วนโค้ง $AB$ เดียวกันมีขนาดกี่องศา?',
    choices: ['$58^\\circ$', '$64^\\circ$', '$116^\\circ$', '$232^\\circ$'],
    correctIndex: 0,
    explanation: 'มุมในส่วนโค้ง $=$ ครึ่งหนึ่งของมุมที่จุดศูนย์กลาง $= \\frac{116^\\circ}{2} = 58^\\circ$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-geo-4',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      '$\\triangle ABC \\sim \\triangle DEF$ โดย $AB : DE = 2 : 5$ ถ้าพื้นที่ $\\triangle ABC = 24$ ตารางหน่วย พื้นที่ $\\triangle DEF$ เท่ากับกี่ตารางหน่วย?',
    choices: ['$60$', '$120$', '$150$', '$300$'],
    correctIndex: 2,
    explanation:
      'อัตราส่วนพื้นที่ $= \\left(\\frac{2}{5}\\right)^2 = \\frac{4}{25} \\implies \\frac{24}{\\text{Area}(DEF)} = \\frac{4}{25} \\implies \\text{Area}(DEF) = 150$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-geo-5',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt: 'เสาธงตั้งฉากกับพื้นดินทอดเงายาว 12 เมตร เมื่อมุมเงยจากปลายเงาถึงยอดเสาธงเท่ากับ $30^\\circ$ เสาธงสูงกี่เมตร?',
    choices: ['$4\\sqrt{3}$ เมตร', '$6\\sqrt{3}$ เมตร', '$12\\sqrt{3}$ เมตร', '$24$ เมตร'],
    correctIndex: 0,
    explanation: '$h = 12 \\tan 30^\\circ = \\frac{12}{\\sqrt{3}} = 4\\sqrt{3}$ เมตร',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'ismt-geo-6',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'ค่าของ $(\\sin 30^\\circ \\cdot \\cos 60^\\circ) + (\\sin 45^\\circ \\cdot \\cos 45^\\circ) + \\tan^2 60^\\circ$ เท่ากับข้อใด?',
    choices: ['$\\frac{13}{4}$', '$\\frac{15}{4}$', '$\\frac{7}{2}$', '$4$'],
    correctIndex: 1,
    explanation:
      '$\\left(\\frac{1}{2} \\times \\frac{1}{2}\\right) + \\left(\\frac{\\sqrt{2}}{2} \\times \\frac{\\sqrt{2}}{2}\\right) + (\\sqrt{3})^2 = \\frac{1}{4} + \\frac{2}{4} + 3 = \\frac{3}{4} + 3 = \\frac{15}{4}$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-geo-7',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'รูปสี่เหลี่ยม $ABCD$ แนบในวงกลม โดย $\\angle A = 3x + 10^\\circ$ และ $\\angle C = 2x + 20^\\circ$ (เป็นมุมตรงข้ามกัน) $\\angle A$ กางกี่องศา?',
    choices: ['$90^\\circ$', '$100^\\circ$', '$110^\\circ$', '$120^\\circ$'],
    correctIndex: 1,
    explanation:
      'มุมตรงข้ามของสี่เหลี่ยมแนบในวงกลมรวมกันได้ $180^\\circ$: $(3x + 10) + (2x + 20) = 180 \\implies 5x + 30 = 180 \\implies x = 30^\\circ$ ดังนั้น $\\angle A = 3(30) + 10 = 100^\\circ$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-geo-8',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'หลอมลูกเหล็กทรงกลมตันรัศมี 3 เซนติเมตร จำนวน 8 ลูก เพื่อนำมาหล่อเป็นทรงกระบอกตันรัศมี 6 เซนติเมตร ทรงกระบอกนี้จะสูงกี่เซนติเมตร?',
    choices: ['6 ซม.', '8 ซม.', '10 ซม.', '12 ซม.'],
    correctIndex: 1,
    explanation:
      'ปริมาตรทรงกลม 8 ลูก $= 8 \\times \\frac{4}{3}\\pi(3^3) = 288\\pi$ เท่ากับปริมาตรทรงกระบอก $\\pi(6^2)h = 36\\pi h \\implies h = \\frac{288}{36} = 8$ ซม.',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'ismt-geo-9',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    sourceTag: 'ข้อสอบเก่า เตรียมอุดมฯ (จำจากห้องสอบ TU87)',
    prompt:
      'วงกลมที่มีจุดศูนย์กลางที่ $O$ มีคอร์ด $AB$ และคอร์ด $CD$ ยาวเท่ากัน โดยมีมุมระหว่างคอร์ดที่ตัดกันเป็นมุม $\\angle APB = 100^\\circ$ (และเส้นลากจาก $O$ ตั้งฉากคอร์ดเท่ากัน) ถ้า $PA = PB$ แล้วมุม $\\angle OAB$ กางกี่องศา?',
    choices: ['$40^\\circ$', '$50^\\circ$', '$60^\\circ$', '$80^\\circ$'],
    correctIndex: 0,
    explanation:
      '【หลักการ】คอร์ดที่ยาวเท่ากันย่อมอยู่ห่างจากจุดศูนย์กลางเท่ากัน และ $\\triangle AOB$ เป็นสามเหลี่ยมหน้าจั่ว ($OA = OB =$ รัศมี)\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) เมื่อคอร์ดตัดกันเป็นมุม $\\angle APB = 100^\\circ$ และเชื่อมกับสมมาตรที่คอร์ดยาวเท่ากัน มุมที่จุดศูนย์กลาง $\\angle AOB$ ที่รองรับส่วนโค้งเดียวกันจะมีขนาดสัมพันธ์กับมุมยอดหน้าจั่วที่จุด $P$\n' +
      '2) ในสามเหลี่ยมหน้าจั่ว $\\triangle PAB$ มุมที่ฐาน $\\angle PAB = \\frac{180^\\circ - 100^\\circ}{2} = 40^\\circ$ และเมื่อพิจารณาความเท่ากันทุกประการของระยะห่างคอร์ดจากจุด $O$ จะได้มุม $\\angle OAB = 40^\\circ$\n' +
      '【ข้อควรระวัง】ต้องวาดรูปตรวจสอบตำแหน่งจุดศูนย์กลาง $O$ เทียบกับจุดตัดคอร์ด $P$ เสมอ',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-geo-10',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    sourceTag: 'ข้อสอบเก่า O-NET ม.3 (สทศ.)',
    prompt: 'คอร์ด $AB$ ยาว 24 เซนติเมตร อยู่ห่างจากจุดศูนย์กลางของวงกลม 5 เซนติเมตร รัศมีของวงกลมนี้ยาวกี่เซนติเมตร?',
    choices: ['12 ซม.', '13 ซม.', '15 ซม.', '17 ซม.'],
    correctIndex: 1,
    explanation:
      '【หลักการ】ส่วนของเส้นตรงที่ลากจากจุดศูนย์กลางมาตั้งฉากกับคอร์ด จะแบ่งครึ่งคอร์ดนั้นเสมอ\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) ครึ่งหนึ่งของความยาวคอร์ด $= 24 \\div 2 = 12$ ซม.\n' +
      '2) ใช้ทฤษฎีบทพีทาโกรัสหาความยาวรัศมี (ด้านตรงข้ามมุมฉาก): $r = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$ ซม.',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-geo-11',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt: 'พีระมิดฐานสี่เหลี่ยมจัตุรัสยาวด้านละ 10 เซนติเมตร มีสูงตรง 12 เซนติเมตร พื้นที่ผิวทั้งหมดของพีระมิดนี้เท่ากับกี่ตารางเซนติเมตร?',
    choices: ['260 ตร.ซม.', '340 ตร.ซม.', '360 ตร.ซม.', '400 ตร.ซม.'],
    correctIndex: 2,
    explanation:
      'ครึ่งด้านฐาน $= 5$ ซม., สูงตรง $= 12$ ซม. $\\implies$ สูงเอียง $= \\sqrt{5^2 + 12^2} = 13$ ซม. พื้นที่ฐาน $= 100$, ผิวข้าง 4 หน้า $= 4 \\times \\frac{1}{2}(10)(13) = 260$ รวม $= 100 + 260 = 360$ ตร.ซม.',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-geo-12',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'จากยอดประภาคารสูง 60 เมตร มองเห็นเรือลำที่ 1 ด้วยมุมก้ม $45^\\circ$ และมองเห็นเรือลำที่ 2 (อยู่แนวเดียวกันไกลออกไป) ด้วยมุมก้ม $30^\\circ$ เรือทั้งสองลำอยู่ห่างกันกี่เมตร?',
    choices: [
      '$60(\\sqrt{3} - 1)$ เมตร',
      '$60(\\sqrt{3} + 1)$ เมตร',
      '$30\\sqrt{3}$ เมตร',
      '$\\frac{60}{\\sqrt{3}}$ เมตร',
    ],
    correctIndex: 0,
    explanation:
      'เรือลำที่ 1 ห่างฐาน $= \\frac{60}{\\tan 45^\\circ} = 60$ ม.; เรือลำที่ 2 ห่างฐาน $= \\frac{60}{\\tan 30^\\circ} = 60\\sqrt{3}$ ม. ระยะห่างระหว่างเรือ $= 60\\sqrt{3} - 60 = 60(\\sqrt{3} - 1)$ เมตร',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'ismt-geo-13',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt: 'รูปสามเหลี่ยมด้านเท่ายาวด้านละ 6 เซนติเมตร มีพื้นที่กี่ตารางเซนติเมตร?',
    choices: ['9 ตร.ซม.', '$9\\sqrt{3}$ ตร.ซม.', '$18\\sqrt{3}$ ตร.ซม.', '$36\\sqrt{3}$ ตร.ซม.'],
    correctIndex: 1,
    explanation:
      'พื้นที่สามเหลี่ยมด้านเท่า $= \\frac{\\sqrt{3}}{4} \\times \\text{ด้าน}^2 = \\frac{\\sqrt{3}}{4} \\times 36 = 9\\sqrt{3}$ ตร.ซม.',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-geo-14',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-geometry',
    prompt:
      'รูปหลายเหลี่ยมด้านเท่ามุมเท่ารูปหนึ่งมีผลรวมของมุมภายในทั้งหมดเท่ากับ $1{,}440^\\circ$ รูปหลายเหลี่ยมนี้มีกี่ด้านและแต่ละมุมภายในกางกี่องศา?',
    choices: [
      '8 ด้าน, มุมละ $135^\\circ$',
      '10 ด้าน, มุมละ $144^\\circ$',
      '12 ด้าน, มุมละ $150^\\circ$',
      '9 ด้าน, มุมละ $140^\\circ$',
    ],
    correctIndex: 1,
    explanation:
      '$(n - 2) \\times 180^\\circ = 1{,}440^\\circ \\implies n - 2 = 8 \\implies n = 10$ ด้าน แต่ละมุมภายใน $= \\frac{1{,}440^\\circ}{10} = 144^\\circ$',
    difficulty: 'พื้นฐาน',
  },

  // ========== 3. จำนวนจริง สถิติ และความน่าจะเป็น (10 ข้อ) ==========
  {
    id: 'ismt-stat-1',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'ข้อมูล 5 ตัวเรียงจากน้อยไปมากคือ $12, 15, x, 22, 26$ ถ้าค่าเฉลี่ยเท่ากับ $19$ มัธยฐานมีค่าเท่าใด?',
    choices: ['$18$', '$19$', '$20$', '$21$'],
    correctIndex: 2,
    explanation: 'ผลรวม $= 95 \\implies 75 + x = 95 \\implies x = 20$ มัธยฐานคือตัวกลาง $= 20$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-stat-2',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    sourceTag: 'ข้อสอบเก่า O-NET ม.3 (สทศ.)',
    prompt: 'ทอดลูกเต๋าเที่ยงตรง 2 ลูกพร้อมกัน 1 ครั้ง ความน่าจะเป็นที่ผลรวมแต้มเท่ากับ 9 หรือ 10 เป็นเท่าใด?',
    choices: ['$\\frac{1}{6}$', '$\\frac{7}{36}$', '$\\frac{1}{4}$', '$\\frac{5}{18}$'],
    correctIndex: 1,
    explanation:
      '【หลักการ】ความน่าจะเป็น $P(E) = \\frac{n(E)}{n(S)}$ เมื่อเหตุการณ์ทั้งสองไม่เกิดร่วมกัน\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) ปริภูมิตัวอย่าง $n(S) = 6 \\times 6 = 36$ วิธี\n' +
      '2) ผลรวมแต้ม $= 9$ มี 4 วิธี: $(3,6), (4,5), (5,4), (6,3)$\n' +
      '3) ผลรวมแต้ม $= 10$ มี 3 วิธี: $(4,6), (5,5), (6,4)$\n' +
      '4) รวม $n(E) = 4 + 3 = 7$ วิธี $\\implies P(E) = \\frac{7}{36}$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-stat-3',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'กล่องมีลูกบอลฟ้า 4 ลูก ชมพู 3 ลูก ขาว 3 ลูก สุ่มหยิบ 1 ลูก ความน่าจะเป็นที่จะได้ลูกที่ไม่ใช่สีขาวเป็นเท่าใด?',
    choices: ['$0.3$', '$0.4$', '$0.7$', '$0.8$'],
    correctIndex: 2,
    explanation: '$\\frac{4 + 3}{10} = 0.7$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-stat-4',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'ข้อมูลคะแนนสอบ: $45, 50, 52, 55, 60, 62, 68, 70, 75, 80, 90$ พิสัยระหว่างควอร์ไทล์ ($Q_3 - Q_1$) เท่ากับข้อใด?',
    choices: ['$18$', '$20$', '$23$', '$45$'],
    correctIndex: 2,
    explanation: '$Q_1 =$ ตัวที่ 3 ($52$), $Q_3 =$ ตัวที่ 9 ($75$) $\\implies \\text{IQR} = 75 - 52 = 23$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-stat-5',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'ผลคูณของจำนวนเฉพาะที่แตกต่างกันทั้งหมดที่เป็นตัวประกอบของ $420$ มีค่าเท่าใด?',
    choices: ['$30$', '$105$', '$210$', '$420$'],
    correctIndex: 2,
    explanation: '$420 = 2^2 \\times 3 \\times 5 \\times 7$ ผลคูณจำนวนเฉพาะ $= 2 \\times 3 \\times 5 \\times 7 = 210$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-stat-6',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt:
      'นักเรียนห้อง A จำนวน 20 คน สอบได้คะแนนเฉลี่ย 75 คะแนน นักเรียนห้อง B จำนวน 30 คน สอบได้คะแนนเฉลี่ย 80 คะแนน คะแนนเฉลี่ยรวมของทั้งสองห้องเป็นกี่คะแนน?',
    choices: ['77.5 คะแนน', '78.0 คะแนน', '78.5 คะแนน', '79.0 คะแนน'],
    correctIndex: 1,
    explanation:
      'ค่าเฉลี่ยรวม $= \\frac{(20 \\times 75) + (30 \\times 80)}{20 + 30} = \\frac{1{,}500 + 2{,}400}{50} = \\frac{3{,}900}{50} = 78.0$ คะแนน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-stat-7',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'โยนเหรียญเที่ยงตรง 3 เหรียญพร้อมกัน 1 ครั้ง ความน่าจะเป็นที่จะออก "หัวอย่างน้อย 2 เหรียญ" มีค่าเท่าใด?',
    choices: ['$\\frac{3}{8}$', '$\\frac{1}{2}$', '$\\frac{5}{8}$', '$\\frac{7}{8}$'],
    correctIndex: 1,
    explanation:
      '$n(S) = 8$; หัว $\\ge 2$ เหรียญ ได้แก่ $(H,H,H), (H,H,T), (H,T,H), (T,H,H)$ รวม 4 วิธี $\\implies \\frac{4}{8} = \\frac{1}{2}$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'ismt-stat-8',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'จำนวนนับตั้งแต่ $1$ ถึง $100$ มีกี่จำนวนที่หารด้วย $3$ หรือ $5$ ลงตัว?',
    choices: ['45 จำนวน', '47 จำนวน', '53 จำนวน', '55 จำนวน'],
    correctIndex: 1,
    explanation:
      'หาร $3$ ลงตัว $= \\left\\lfloor \\frac{100}{3} \\right\\rfloor = 33$; หาร $5$ ลงตัว $= \\left\\lfloor \\frac{100}{5} \\right\\rfloor = 20$; หาร $15$ ลงตัว $= \\left\\lfloor \\frac{100}{15} \\right\\rfloor = 6$ รวม $= 33 + 20 - 6 = 47$ จำนวน',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'ismt-stat-9',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt:
      'ในถุงมีลูกแก้วสีฟ้า 5 ลูก สีชมพู 3 ลูก สุ่มหยิบลูกแก้วออกมา 2 ลูกพร้อมกัน ความน่าจะเป็นที่จะได้ลูกแก้ว "สีเดียวกันทั้ง 2 ลูก" เป็นเท่าใด?',
    choices: ['$\\frac{13}{28}$', '$\\frac{10}{28}$', '$\\frac{15}{28}$', '$\\frac{3}{8}$'],
    correctIndex: 0,
    explanation:
      '$n(S) = \\binom{8}{2} = 28$; ได้ฟ้า 2 ลูก $= \\binom{5}{2} = 10$, ได้ชมพู 2 ลูก $= \\binom{3}{2} = 3$ รวม 13 วิธี $\\implies \\frac{13}{28}$',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'ismt-stat-10',
    programId: 'ISMT',
    subjectId: 'ismt-math',
    topicId: 'ismt-math-statprob',
    prompt: 'เขียนทศนิยมซ้ำ $0.\\overline{27}$ ($0.272727\\dots$) ในรูปเศษส่วนอย่างต่ำได้ตรงกับข้อใด?',
    choices: ['$\\frac{3}{11}$', '$\\frac{27}{100}$', '$\\frac{9}{33}$', '$\\frac{2}{7}$'],
    correctIndex: 0,
    explanation: '$0.\\overline{27} = \\frac{27}{99}$ ทอนเป็นอย่างต่ำด้วย $9$ ได้ $\\frac{3}{11}$',
    difficulty: 'พื้นฐาน',
  },
];
