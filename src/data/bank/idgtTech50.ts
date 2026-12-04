import { Question } from '../../types/exam';

export const IDGT_TECH_50: Question[] = [
  // ========== 1. แนวคิดเชิงคำนวณ อัลกอริทึม และผังงาน (18 ข้อ) ==========
  {
    id: 'idgt-tech-ct-1',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'การแยกปัญหาใหญ่ของการพัฒนาแอปพลิเคชันจองคิวห้องพยาบาล ออกเป็นส่วนย่อย เช่น ระบบลงทะเบียน ระบบจัดคิว และระบบแจ้งเตือน ตรงกับองค์ประกอบใดของแนวคิดเชิงคำนวณ?',
    choices: ['Abstraction', 'Decomposition', 'Pattern Recognition', 'Algorithm Design'],
    correctIndex: 1,
    explanation: 'Decomposition คือการแตกปัญหาใหญ่ที่ซับซ้อนออกเป็นปัญหาย่อย ๆ ที่จัดการและแก้ไขได้ง่ายขึ้น',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-2',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'ในการสร้างแบบจำลองแผนที่เส้นทางรถโดยสารประจำทางโดยตัดรายละเอียดของต้นไม้ สีอาคาร และร้านค้าข้างทางออก เหลือเพียงป้ายจอดและเส้นเชื่อมระหว่างป้าย เป็นการใช้หลักการใด?',
    choices: ['Decomposition', 'Pattern Recognition', 'Abstraction', 'Debugging'],
    correctIndex: 2,
    explanation: 'Abstraction (นามธรรม) คือการคัดเลือกเฉพาะสาระสำคัญที่จำเป็นต่อการแก้ปัญหา และตัดรายละเอียดที่ไม่เกี่ยวข้องออกไป',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-3',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1 / ม.ต้น',
    prompt: 'เลขฐานสอง (101101)₂ มีค่าเท่ากับเลขฐานสิบใด?',
    choices: ['43', '45', '47', '53'],
    correctIndex: 1,
    explanation: '(1×32) + (0×16) + (1×8) + (1×4) + (0×2) + (1×1) = 32 + 8 + 4 + 1 = 45',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-4',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'เลขฐานสิบ 156 เมื่อแปลงเป็นเลขฐานสิบหก (Hexadecimal) จะตรงกับข้อใด?',
    choices: ['9A', '9C', 'A6', '8C'],
    correctIndex: 1,
    explanation: '156 ÷ 16 ได้ผลหาร 9 เศษ 12 ซึ่งเลข 12 ในฐานสิบหกแทนด้วย C จึงได้ 9C',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-5',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'สัญลักษณ์รูปสี่เหลี่ยมขนมเปียกปูน (Diamond) ในผังงาน (Flowchart) ใช้แทนการทำงานลักษณะใด?',
    choices: ['การรับข้อมูลเข้าหรือแสดงผล', 'จุดเริ่มต้นและจุดสิ้นสุด', 'การประมวลผลทางคณิตศาสตร์', 'การตรวจสอบเงื่อนไขและตัดสินใจ'],
    correctIndex: 3,
    explanation: 'สี่เหลี่ยมขนมเปียกปูน (Decision) ใช้สำหรับตรวจสอบเงื่อนไขที่มีทางเลือก จริง/เท็จ (True/False)',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-6',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'หากมีข้อมูลที่เรียงลำดับแล้วจำนวน 1,024 ตัว และใช้การค้นหาแบบทวิภาค (Binary Search) จะต้องเปรียบเทียบข้อมูลอย่างมากที่สุดกี่ครั้งจึงจะทราบผลว่ามีข้อมูลที่ต้องการหรือไม่?',
    choices: ['10 ครั้ง', '11 ครั้ง', '32 ครั้ง', '512 ครั้ง'],
    correctIndex: 1,
    explanation:
      'Binary Search ใช้การเปรียบเทียบสูงสุด $\\lfloor \\log_2(n) \\rfloor + 1$ ครั้ง สำหรับ $n = 1{,}024$ จะได้ $\\log_2(1024) + 1 = 10 + 1 = 11$ ครั้ง (และอย่างน้อย 10–11 ครั้งตามเกณฑ์)',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-ct-7',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'นิพจน์ตรรกะบูลีน (A AND B) OR (NOT A) เมื่อกำหนดให้ A = False และ B = True มีค่าความจริงตรงกับข้อใด?',
    choices: ['True', 'False', 'Error', 'ไม่สามารถสรุปได้'],
    correctIndex: 0,
    explanation: 'A AND B = False AND True = False; NOT A = True; ดังนั้น False OR True = True',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-8',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'ในการเรียงลำดับข้อมูล [8, 3, 5, 1] จากน้อยไปมากด้วยวิธี Bubble Sort ในรอบแรก (Pass 1) หลังเปรียบเทียบสลับคู่ติดกันจนสุดแถว ข้อมูลจะเรียงตัวอย่างไร?',
    choices: ['[1, 3, 5, 8]', '[3, 5, 1, 8]', '[3, 8, 5, 1]', '[1, 8, 3, 5]'],
    correctIndex: 1,
    explanation: 'รอบที่ 1: (8,3)->[3,8,5,1], (8,5)->[3,5,8,1], (8,1)->[3,5,1,8] ค่ามากสุดคือ 8 จะลอยไปอยู่ตำแหน่งท้ายสุด',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-9',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'รหัสสี RGB ในรูปแบบฐานสิบหก #FF0080 มีค่าองค์ประกอบสีแดง (R), เขียว (G), น้ำเงิน (B) ในระบบเลขฐานสิบตรงกับข้อใด?',
    choices: ['(255, 0, 128)', '(255, 0, 80)', '(256, 0, 128)', '(240, 0, 120)'],
    correctIndex: 0,
    explanation:
      '$\\text{FF}_{16} = 15 \\times 16 + 15 = 255$, $00_{16} = 0$, $80_{16} = 8 \\times 16 + 0 = 128$ จึงได้ $(255, 0, 128)$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-10',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'ลอจิกเกต (Logic Gate) ชนิดใดที่ให้ผลลัพธ์เอาต์พุตเป็น 1 เฉพาะเมื่ออินพุตทั้งสองมีค่าแตกต่างกันเท่านั้น?',
    choices: ['AND Gate', 'OR Gate', 'NAND Gate', 'XOR Gate'],
    correctIndex: 3,
    explanation: 'XOR (Exclusive OR) ให้ค่าเอาต์พุตเป็น 1 เมื่ออินพุตมีค่าต่างกัน (0,1 หรือ 1,0) และเป็น 0 เมื่อเหมือนกัน',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-11',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'พิจารณาอัลกอริทึม: กำหนด sum = 0, i = 1; ทำซ้ำขณะ i <= 10: ถ้า i หารด้วย 3 ลงตัว ให้ sum = sum + i; เพิ่ม i ขึ้นทีละ 1. ค่าของ sum สุดท้ายเป็นเท่าใด?',
    choices: ['9', '18', '21', '30'],
    correctIndex: 1,
    explanation: 'จำนวนในช่วง 1–10 ที่หาร 3 ลงตัวคือ 3, 6, 9 ดังนั้น sum = 3 + 6 + 9 = 18',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-12',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'การที่ระบบแนะนำสินค้าของแพลตฟอร์มอีคอมเมิร์ซสังเกตว่าลูกค้าที่ซื้อสมุดจดมักซื้อปากกาเจลร่วมด้วยเสมอ แล้วนำความสม่ำเสมอนั้นมาสร้างกฎแนะนำสินค้า สอดคล้องกับแนวคิดเชิงคำนวณข้อใดมากที่สุด?',
    choices: ['Pattern Recognition', 'Decomposition', 'Binary Abstraction', 'Linear Search'],
    correctIndex: 0,
    explanation: 'Pattern Recognition (การหารูปแบบ) คือการสังเกตความเหมือน ความสัมพันธ์ หรือแนวโน้มที่เกิดซ้ำในชุดข้อมูล',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-13',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'ขนาดไฟล์ภาพหนึ่งมีค่าเท่ากับ 2 เมกะไบต์ (2 MB โดยใช้เกณฑ์ 1 KB = 1,024 Bytes) อยากทราบว่าไฟล์นี้มีขนาดกี่กิโลไบต์ (KB)?',
    choices: ['1,024 KB', '2,000 KB', '2,048 KB', '16,384 KB'],
    correctIndex: 2,
    explanation: 'ตามมาตรฐานฐานสองของระบบคอมพิวเตอร์ 1 MB = 1,024 KB ดังนั้น 2 MB = 2 × 1,024 = 2,048 KB',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-ct-14',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'ข้อใดคือความแตกต่างสำคัญระหว่างโครงสร้างข้อมูลแบบ Stack และ Queue?',
    choices: [
      'Stack ใช้หลัก FIFO ส่วน Queue ใช้หลัก LIFO',
      'Stack ใช้หลัก LIFO ส่วน Queue ใช้หลัก FIFO',
      'Stack เก็บได้เฉพาะตัวเลข ส่วน Queue เก็บได้เฉพาะตัวอักษร',
      'Stack ค้นหาข้อมูลได้เร็วกว่า Queue เสมอ',
    ],
    correctIndex: 1,
    explanation: 'Stack (กองซ้อน) ทำงานแบบ Last-In, First-Out (LIFO) ส่วน Queue (แถวคอย) ทำงานแบบ First-In, First-Out (FIFO)',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-15',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'กำหนดให้ $X = (1011)_2$ และ $Y = (5\\text{A})_{16}$ ค่าของ $X + Y$ ในระบบเลขฐานสิบมีค่าเท่าใด?',
    choices: ['99', '101', '107', '111'],
    correctIndex: 1,
    explanation:
      '【หลักการ】แปลงเลขฐานสองและฐานสิบหกให้เป็นเลขฐานสิบด้วยค่าประจำหลักก่อนนำมาบวกกัน\n' +
      '【วิธีคิดทีละขั้น】\n' +
      '1) แปลง $X = (1011)_2$ เป็นฐานสิบ: $(1 \\times 2^3) + (0 \\times 2^2) + (1 \\times 2^1) + (1 \\times 2^0) = 8 + 0 + 2 + 1 = 11$\n' +
      '2) แปลง $Y = (5\\text{A})_{16}$ เป็นฐานสิบ ($\\text{A} = 10$): $(5 \\times 16^1) + (10 \\times 16^0) = 80 + 10 = 90$\n' +
      '3) ดังนั้น $X + Y = 11 + 90 = 101$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-16',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'ในการส่งข้อมูลผ่านเครือข่ายคอมพิวเตอร์ หากใช้ Parity Bit แบบคู่ (Even Parity) เพื่อตรวจสอบความผิดพลาด สำหรับข้อมูล 7 บิต คือ 1011010 จะต้องเติม Parity Bit เป็นเลขใด?',
    choices: ['0', '1', '01', '10'],
    correctIndex: 0,
    explanation: 'ในข้อมูล 1011010 มีเลข 1 อยู่แล้ว 4 ตัว (จำนวนคู่) เพื่อให้จำนวนเลข 1 ทั้งหมดยังคงเป็นเลขคู่ (Even Parity) จึงเติม 0',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-ct-17',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'หุ่นยนต์เดินตามเส้นถูกตั้งเงื่อนไขว่า: "เดินหน้าตลอดเวลา แต่ถ้าเซ็นเซอร์ซ้ายพบสิ่งกีดขวาง ให้หมุนขวา 90 องศา" โครงสร้างควบคุมหลักที่ใช้คือข้อใด?',
    choices: ['โครงสร้างแบบลำดับเท่านั้น', 'โครงสร้างแบบทางเลือกซ้อนกับการทำซ้ำ', 'โครงสร้างแบบเรียกซ้ำไม่สิ้นสุดโดยไม่มีเงื่อนไข', 'โครงสร้างแบบเลือกทำครั้งเดียวแล้วจบ'],
    correctIndex: 1,
    explanation: 'หุ่นยนต์ต้องตรวจจับเซ็นเซอร์อย่างต่อเนื่อง (Iteration/Loop) และตัดสินใจตามเงื่อนไขสิ่งกีดขวาง (Selection)',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-ct-18',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    prompt: 'โจทย์การหาเส้นทางเดินสายไฟในโรงเรียนให้น้อยที่สุดโดยเชื่อมครบทุกอาคารและไม่เกิดวงรอบ ปัญหานี้ตรงกับแนวคิดทางอัลกอริทึมใด?',
    choices: ['Minimum Spanning Tree', 'Binary Search Tree', 'Hash Collision', 'Bubble Sort'],
    correctIndex: 0,
    explanation: 'Minimum Spanning Tree (MST) คือการเชื่อมจุดยอดทั้งหมดเข้าด้วยกันโดยไม่มีวงรอบและให้ผลรวมน้ำหนักเส้นเชื่อมน้อยที่สุด',
    difficulty: 'ประยุกต์',
  },

  // ========== 2. การเขียนโปรแกรมและการวิเคราะห์โค้ด Python & Logic (18 ข้อ) ==========
  {
    id: 'idgt-tech-code-1',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `x = 17
y = 5
print(x // y, x % y)`,
    prompt: 'ผลลัพธ์ของโค้ด Python ข้างต้นคือข้อใด?',
    choices: ['3.4 2', '3 2', '3 3', '2 3'],
    correctIndex: 1,
    explanation: '// คือการหารปัดเศษทิ้ง (Floor division) 17 // 5 = 3 และ % คือหารเอาเศษ 17 % 5 = 2',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-2',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `score = 78
if score >= 80:
    grade = "A"
elif score >= 70:
    grade = "B"
elif score >= 60:
    grade = "C"
else:
    grade = "F"
print(grade)`,
    prompt: 'เมื่อรันโปรแกรมข้างต้น หน้าจอจะแสดงผลลัพธ์ใด?',
    choices: ['A', 'B', 'C', 'F'],
    correctIndex: 1,
    explanation: '78 >= 80 เป็นเท็จ จึงลงมาตรวจ elif score >= 70 ซึ่งเป็นจริง ได้ grade = "B" แล้วออกจากโครงสร้าง if-elif',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-3',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    codeSnippet: `total = 0
for i in range(1, 10, 2):
    total += i
print(total)`,
    prompt: 'ผลลัพธ์ที่พิมพ์ออกมาคือค่าใด?',
    choices: ['16', '25', '36', '45'],
    correctIndex: 1,
    explanation: 'range(1, 10, 2) สร้างลำดับ 1, 3, 5, 7, 9 ผลรวมคือ 1 + 3 + 5 + 7 + 9 = 25',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-4',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `nums = [10, 20, 30, 40, 50]
print(nums[1:4])`,
    prompt: 'ผลลัพธ์ของคำสั่ง List Slicing ข้างต้นคือข้อใด?',
    choices: ['[10, 20, 30, 40]', '[20, 30, 40]', '[20, 30, 40, 50]', '[10, 20, 30]'],
    correctIndex: 1,
    explanation: 'Slicing nums[1:4] ดึงสมาชิกตั้งแต่ดัชนี 1 ถึงก่อนดัชนี 4 (คือดัชนี 1, 2, 3) ได้ [20, 30, 40]',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-5',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `count = 0
for i in range(3):
    for j in range(4):
        if (i + j) % 2 == 0:
            count += 1
print(count)`,
    prompt: 'ค่าของ count หลังจบลูปซ้อนคือข้อใด?',
    choices: ['4', '5', '6', '8'],
    correctIndex: 2,
    explanation: 'i มี 3 ค่า (0,1,2) และ j มี 4 ค่า (0,1,2,3) รวม 12 คู่อันดับ ครึ่งหนึ่งมีผลบวกเป็นคู่: (0,0),(0,2),(1,1),(1,3),(2,0),(2,2) รวม 6 คู่',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-6',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    codeSnippet: `def mystery(n):
    if n <= 1:
        return 1
    return n * mystery(n - 2)

print(mystery(5))`,
    prompt: 'ค่าที่ฟังก์ชัน mystery(5) ส่งคืนคือข้อใด?',
    choices: ['15', '24', '60', '120'],
    correctIndex: 0,
    explanation: 'mystery(5) = 5 × mystery(3) = 5 × 3 × mystery(1) = 5 × 3 × 1 = 15',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-7',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1 (ประยุกต์)',
    codeSnippet: `text = "POSN-Computer"
res = ""
for i in range(len(text) - 1, -1, -2):
    res += text[i]
print(res)`,
    prompt: 'ข้อความที่แสดงออกทางหน้าจอเมื่อรันโปรแกรม Python ข้างต้นคือข้อใด?',
    choices: ['rtpo-SP', 'rem-NSP', 'P-oCmtr', 'retupmoC-NSOP'],
    correctIndex: 0,
    explanation:
      '【หลักการ】range(start, stop, step) เมื่อ step = -2 จะเดินถอยหลังจากดัชนีท้ายสุดทีละ 2 ตำแหน่งจนถึงดัชนี 0\n' +
      '【ตารางไล่ค่าดัชนี (Index Tracing)】\n' +
      'ความยาว len(text) = 13 (ดัชนี 0 ถึง 12: P=0, O=1, S=2, N=3, -=4, C=5, o=6, m=7, p=8, u=9, t=10, e=11, r=12)\n' +
      'ค่า i ที่เกิดขึ้น: 12("r") → 10("t") → 8("p") → 6("o") → 4("-") → 2("S") → 0("P")\n' +
      'ผลลัพธ์ res จึงเท่ากับ "rtpo-SP"',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-8',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `n = 1
while n < 20:
    n = n * 2
    if n == 8:
        continue
    print(n, end=" ")`,
    prompt: 'โปรแกรมจะพิมพ์ตัวเลขชุดใดออกมา?',
    choices: ['2 4 8 16', '2 4 16', '2 4 16 32', '1 2 4 16'],
    correctIndex: 2,
    explanation: 'n=1 -> *2=2 (พิมพ์); 2->4 (พิมพ์); 4->8 (continue ข้ามพิมพ์); 8->16 (พิมพ์); 16<20 จริง -> 16*2=32 (พิมพ์) แล้วหลุดลูป',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-code-9',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `a = "12"
b = "3"
print(a + b, int(a) + int(b))`,
    prompt: 'ผลลัพธ์ของการรันโค้ดข้างต้นคือข้อใด?',
    choices: ['15 15', '123 15', '123 123', 'Error'],
    correctIndex: 1,
    explanation: 'a + b เป็นการต่อสตริง "12" + "3" = "123" ส่วน int(a) + int(b) เป็นการบวกจำนวนเต็ม 12 + 3 = 15',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-10',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `data = {"id": "IDGT", "items": [40, 50]}
data["items"].append(60)
print(len(data["items"]), data["items"][-1])`,
    prompt: 'ผลลัพธ์ที่ได้คือข้อใด?',
    choices: ['2 50', '3 50', '3 60', '2 60'],
    correctIndex: 2,
    explanation: 'append(60) เพิ่ม 60 เข้าไปในลิสต์กลายเป็น [40, 50, 60] ดังนั้นความยาว len = 3 และสมาชิกตัวท้าย [-1] = 60',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-11',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `x = 10
def calc(x):
    x = x + 5
    return x

y = calc(x)
print(x, y)`,
    prompt: 'ผลลัพธ์ที่แสดงคือข้อใด?',
    choices: ['15 15', '10 15', '10 10', '15 10'],
    correctIndex: 1,
    explanation: 'พารามิเตอร์ x ภายในฟังก์ชันเป็น Local Variable ไม่กระทบค่า Global x ด้านนอก จึงพิมพ์ 10 15',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-12',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `nums = [3, 7, 2, 9, 4]
m = nums[0]
for x in nums:
    if x > m:
        m = x
print(m)`,
    prompt: 'โค้ดนี้ทำหน้าที่ค้นหาสิ่งใด?',
    choices: ['ผลรวมของสมาชิกในลิสต์', 'ค่าเฉลี่ยของสมาชิกในลิสต์', 'ค่ามากที่สุดในลิสต์', 'ค่าน้อยที่สุดในลิสต์'],
    correctIndex: 2,
    explanation: 'ตัวแปร m เริ่มที่ตัวแรกแล้วเปรียบเทียบทีละตัว ถ้าพบ x > m จะอัปเดตค่า m เสมอ จึงเป็นการหาค่ามากที่สุด (9)',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-13',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `for i in range(5):
    if i == 3:
        break
    print(i, end="")`,
    prompt: 'ผลลัพธ์จากลูปข้างต้นคือข้อใด?',
    choices: ['012', '0123', '0124', '01234'],
    correctIndex: 0,
    explanation: 'เมื่อ i = 3 จะพบคำสั่ง break ทำให้หยุดลูปทันทีก่อนถึงคำสั่ง print(i) จึงพิมพ์เพียง 012',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-14',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `def is_valid(age, has_card):
    return (age >= 15) and has_card

print(is_valid(15, True), is_valid(14, True))`,
    prompt: 'ผลลัพธ์ของคำสั่งข้างต้นคือข้อใด?',
    choices: ['True True', 'True False', 'False True', 'False False'],
    correctIndex: 1,
    explanation: 'is_valid(15, True) -> True and True = True; is_valid(14, True) -> False and True = False',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-15',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    codeSnippet: `s = 0
i = 1
while i <= 5:
    if i % 2 != 0:
        s += i
    else:
        s -= i
    i += 1
print(s)`,
    prompt: 'ค่าของตัวแปร s ที่แสดงผลออกมาหลังจบการทำงานของลูป while คือเท่าใด?',
    choices: ['1', '3', '5', '15'],
    correctIndex: 1,
    explanation:
      '【หลักการ】ไล่ค่าตัวแปร (Trace Table) ทีละรอบของลูป while จนเงื่อนไข i <= 5 เป็นเท็จ\n' +
      '• รอบ 1 (i=1, คี่): s = 0 + 1 = 1\n' +
      '• รอบ 2 (i=2, คู่): s = 1 - 2 = -1\n' +
      '• รอบ 3 (i=3, คี่): s = -1 + 3 = 2\n' +
      '• รอบ 4 (i=4, คู่): s = 2 - 4 = -2\n' +
      '• รอบ 5 (i=5, คี่): s = -2 + 5 = 3 → i กลายเป็น 6 ออกจากลูป\n' +
      'ดังนั้นค่าที่พิมพ์ออกมาคือ 3',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-code-16',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `arr = [2, 4, 6, 8]
for i in range(len(arr)):
    arr[i] = arr[i] // 2
print(sum(arr))`,
    prompt: 'ค่าที่พิมพ์ออกมาคือข้อใด?',
    choices: ['5', '10', '20', '40'],
    correctIndex: 1,
    explanation: 'สมาชิกแต่ละตัวถูกหาร 2 กลายเป็น [1, 2, 3, 4] และผลรวม 1 + 2 + 3 + 4 = 10',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-code-17',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `a, b = 1, 1
for _ in range(4):
    a, b = b, a + b
print(b)`,
    prompt: 'ผลลัพธ์ของโค้ดชุดนี้คือข้อใด?',
    choices: ['5', '8', '13', '21'],
    correctIndex: 1,
    explanation: 'รอบ1: a=1,b=2; รอบ2: a=2,b=3; รอบ3: a=3,b=5; รอบ4: a=5,b=8 จึงพิมพ์ 8 (ลำดับฟีโบนัชชี)',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-code-18',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    codeSnippet: `words = ["ai", "code", "data", "tech"]
res = [w.upper() for w in words if len(w) == 4]
print(res)`,
    prompt: 'ผลลัพธ์ของ List Comprehension ข้างต้นคือข้อใด?',
    choices: ["['AI']", "['CODE', 'DATA', 'TECH']", "['AI', 'CODE', 'DATA', 'TECH']", "['code', 'data', 'tech']"],
    correctIndex: 1,
    explanation: 'เงื่อนไข len(w) == 4 คัดคำที่ยาว 4 ตัวอักษร ("code", "data", "tech") แล้วแปลงเป็นตัวพิมพ์ใหญ่ด้วย .upper()',
    difficulty: 'วิเคราะห์',
  },

  // ========== 3. เครือข่ายข้อมูล ความปลอดภัยไซเบอร์ และจริยธรรมดิจิทัล (14 ข้อ) ==========
  {
    id: 'idgt-tech-cyb-1',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'การโจมตีทางไซเบอร์ที่ผู้ไม่หวังดีส่งอีเมลหรือ SMS ปลอมแอบอ้างเป็นธนาคาร เพื่อหลอกให้ผู้ใช้คลิกลิงก์ไปกรอกรหัสผ่านและเลขบัตรเครดิต เรียกว่าอะไร?',
    choices: ['DDoS Attack', 'Phishing', 'Ransomware', 'SQL Injection'],
    correctIndex: 1,
    explanation: 'Phishing คือการหลอกลวงทางวิศวกรรมสังคมเพื่อขโมยข้อมูลสำคัญ เช่น รหัสผ่านหรือข้อมูลทางการเงิน ผ่านหน้าเว็บหรือข้อความปลอม',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-2',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ความแตกต่างสำคัญระหว่างโปรโตคอล HTTP และ HTTPS คือข้อใด?',
    choices: [
      'HTTPS ใช้เฉพาะบนสมาร์ตโฟนเท่านั้น',
      'HTTPS มีการเข้ารหัสข้อมูลระหว่างเบราว์เซอร์และเซิร์ฟเวอร์ด้วย TLS/SSL',
      'HTTP ส่งไฟล์วิดีโอไม่ได้ ส่วน HTTPS ส่งได้',
      'HTTPS ไม่ต้องใช้ IP Address ในการเชื่อมต่อ',
    ],
    correctIndex: 1,
    explanation: 'HTTPS (Hypertext Transfer Protocol Secure) เข้ารหัสข้อมูลด้วย TLS/SSL เพื่อป้องกันการดักฟังและปลอมแปลงข้อมูลระหว่างทาง',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-3',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'รหัสผ่านใดต่อไปนี้มีความปลอดภัยมากที่สุดตามหลัก Cyber Hygiene?',
    choices: ['1234567890', 'Somchai2010', 'Korat@Tns#2569!x9', 'password123'],
    correctIndex: 2,
    explanation: 'รหัสผ่านที่ปลอดภัยควรยาวเพียงพอ (12 ตัวขึ้นไป) ผสมตัวพิมพ์ใหญ่ พิมพ์เล็ก ตัวเลข และอักขระพิเศษ ไม่ใช้คำเดาง่ายหรือวันเกิดตรง ๆ',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-4',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'หลักการยืนยันตัวตนแบบสองชั้น (2FA / Multi-Factor Authentication) ที่ปลอดภัยและแนะนำให้ใช้มากที่สุดสำหรับบัญชีสำคัญคือข้อใด?',
    choices: [
      'ตั้งคำถามกันลืมเป็นชื่อสัตว์เลี้ยง',
      'ใช้รหัสผ่านร่วมกับรหัส OTP จากแอป Authenticator หรือ Hardware Security Key',
      'ใช้รหัสผ่านเดียวกันทุกเว็บไซต์เพื่อให้จำง่าย',
      'บันทึกรหัสผ่านไว้ในไฟล์ Text บนหน้าจอคอมพิวเตอร์สาธารณะ',
    ],
    correctIndex: 1,
    explanation: '2FA รวมสิ่งที่รู้ (รหัสผ่าน) กับสิ่งที่มี (รหัส OTP จากแอป Authenticator หรือ Security Key) ช่วยลดโอกาสถูกแฮ็กแม้รหัสผ่านรั่วไหล',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-5',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'มัลแวร์ที่เข้ารหัสไฟล์ทั้งหมดในเครื่องคอมพิวเตอร์ของเหยื่อ แล้วเรียกร้องให้จ่ายเงินดิจิทัลเพื่อแลกกับกุญแจถอดรหัส คือข้อใด?',
    choices: ['Spyware', 'Adware', 'Ransomware', 'Keylogger'],
    correctIndex: 2,
    explanation: 'Ransomware (มัลแวร์เรียกค่าไถ่) จะล็อกหรือเข้ารหัสข้อมูลสำคัญแล้วเรียกเงินเพื่อปลดล็อก การสำรองข้อมูลแบบออฟไลน์เป็นวิธีรับมือสำคัญ',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-6',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'อุปกรณ์เครือข่ายหรือระบบใดทำหน้าที่แปลงชื่อโดเมน เช่น www.tns.ac.th ให้เป็นหมายเลข IP Address เพื่อให้เครื่องคอมพิวเตอร์เชื่อมต่อได้?',
    choices: ['DHCP Server', 'DNS Server', 'Firewall', 'Switch'],
    correctIndex: 1,
    explanation: 'DNS (Domain Name System) ทำหน้าที่คล้ายสมุดโทรศัพท์ แปลชื่อโดเมนที่มนุษย์จำง่ายให้เป็น IP Address',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-7',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ตามสัญญาอนุญาตแบบ Creative Commons (CC) สัญลักษณ์ "CC BY-NC-SA" อนุญาตให้นำผลงานไปใช้ได้ภายใต้เงื่อนไขใด?',
    choices: [
      'นำไปใช้เพื่อการค้าได้และไม่ต้องอ้างอิงชื่อผู้สร้าง',
      'ต้องอ้างอิงชื่อผู้สร้าง ห้ามใช้เพื่อการค้า และหากดัดแปลงต้องเผยแพร่ด้วยสัญญาอนุญาตเดียวกัน',
      'อนุญาตให้ใช้เพื่อการศึกษาแต่ห้ามดัดแปลงแก้ไขเด็ดขาด',
      'ห้ามดาวน์โหลดหรือทำซ้ำทุกกรณี',
    ],
    correctIndex: 1,
    explanation: 'BY = ต้องอ้างอิงแหล่งที่มา, NC (Non-Commercial) = ห้ามใช้เชิงพาณิชย์, SA (Share Alike) = ดัดแปลงแล้วต้องแชร์ด้วยสัญญาเดียวกัน',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-cyb-8',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'ข้อใดเข้าข่ายความผิดตาม พ.ร.บ. ว่าด้วยการกระทำความผิดเกี่ยวกับคอมพิวเตอร์ของไทย?',
    choices: [
      'ตั้งรหัสผ่าน Wi-Fi บ้านด้วยตนเอง',
      'เจาะระบบอีเมลของผู้อื่นโดยไม่ได้รับอนุญาตเพื่อนำข้อมูลส่วนตัวมาเผยแพร่',
      'อัปโหลดรายงานกลุ่มส่งอาจารย์ในระบบ Google Classroom',
      'เขียนโปรแกรมภาษา Python คำนวณเกรดเฉลี่ยในเครื่องตนเอง',
    ],
    correctIndex: 1,
    explanation: 'การเข้าถึงระบบหรือข้อมูลคอมพิวเตอร์ที่มีมาตรการป้องกันโดยมิชอบ และนำข้อมูลส่วนบุคคลไปเผยแพร่ให้เกิดความเสียหาย มีความผิดตาม พ.ร.บ. คอมพิวเตอร์ฯ',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-cyb-9',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ในการประเมินความน่าเชื่อถือของข้อมูลสารสนเทศด้วยหลัก CRAAP หรือ PROMPT ข้อใดสำคัญที่สุดเมื่อพบบทความสุขภาพที่แชร์ต่อกันทางโซเชียลมีเดีย?',
    choices: [
      'ดูจำนวนยอดไลก์และยอดแชร์ว่ามีมากเพียงพอหรือไม่',
      'ตรวจสอบผู้เขียน หลักฐานงานวิจัยอ้างอิง ความเป็นปัจจุบัน และวัตถุประสงค์ของแหล่งเผยแพร่',
      'ดูว่าใช้ภาพกราฟิกสวยงามและตัวอักษรขนาดใหญ่หรือไม่',
      'เชื่อถือทันทีหากเพื่อนสนิทเป็นผู้ส่งต่อมาให้',
    ],
    correctIndex: 1,
    explanation: 'การตรวจสอบผู้เขียน (Authority), หลักฐานอ้างอิง (Accuracy), เวลาเผยแพร่ (Currency) และเจตนา (Purpose) เป็นแกนหลักของการรู้เท่าทันสื่อ',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-cyb-10',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'การโจมตีแบบ DDoS (Distributed Denial of Service) ส่งผลกระทบต่อคุณสมบัติข้อใดของหลักความปลอดภัยสารสนเทศ (CIA Triad) โดยตรงที่สุด?',
    choices: ['Confidentiality (การรักษาความลับ)', 'Integrity (ความถูกต้องครบถ้วน)', 'Availability (ความพร้อมใช้งาน)', 'Non-repudiation (การห้ามปฏิเสธความรับผิดชอบ)'],
    correctIndex: 2,
    explanation: 'DDoS ยิงคำขอจำนวนมหาศาลจากหลายเครื่องพร้อมกันจนเซิร์ฟเวอร์ล่ม ทำให้ผู้ใช้ปกติไม่สามารถเข้าใช้งานระบบได้ กระทบต่อ Availability',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-cyb-11',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'หากต้องการเชื่อมต่อเครือข่าย Wi-Fi สาธารณะเพื่อตรวจสอบข้อมูลสำคัญ ข้อปฏิบัติใดช่วยลดความเสี่ยงจากการถูกดักจับข้อมูลได้มากที่สุด?',
    choices: [
      'ปิดโปรแกรมป้องกันไวรัสเพื่อเพิ่มความเร็วอินเทอร์เน็ต',
      'หลีกเลี่ยงธุรกรรมสำคัญ หรือใช้ VPN ร่วมกับการเข้าเว็บไซต์ที่เป็น HTTPS เท่านั้น',
      'บันทึกชื่อผู้ใช้และรหัสผ่านไว้ในเบราว์เซอร์อัตโนมัติ',
      'เปิดการแชร์ไฟล์ในเครือข่ายท้องถิ่นทิ้งไว้',
    ],
    correctIndex: 1,
    explanation: 'Wi-Fi สาธารณะเสี่ยงต่อการดักจับแพ็กเก็ต (Man-in-the-Middle) จึงควรหลีกเลี่ยงธุรกรรมสำคัญหรือเข้ารหัสผ่าน VPN และ HTTPS',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-cyb-12',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ข้อมูลส่วนบุคคลที่มีความอ่อนไหวสูง (Sensitive Personal Data) ตามกฎหมาย PDPA คือข้อมูลประเภทใด?',
    choices: [
      'รหัสไปรษณีย์และจังหวัดที่อยู่อาศัย',
      'ข้อมูลชีวมิติ (ลายนิ้วมือ/ใบหน้า) ประวัติสุขภาพ ศาสนา และประวัติอาชญากรรม',
      'ชื่อวิชาที่ชอบเรียนในระดับมัธยมศึกษาตอนต้น',
      'ยี่ห้อโทรศัพท์มือถือที่ใช้งานอยู่',
    ],
    correctIndex: 1,
    explanation: 'ข้อมูลชีวมิติ สุขภาพ เชื้อชาติ ศาสนา และประวัติอาชญากรรม จัดเป็นข้อมูลอ่อนไหวภายใต้ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA) ซึ่งต้องขอความยินยอมโดยชัดแจ้ง',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-cyb-13',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ในการใช้ Generative AI ช่วยค้นคว้าข้อมูลเพื่อทำรายงานวิชาการ แนวปฏิบัติใดถูกต้องตามจริยธรรมดิจิทัลมากที่สุด?',
    choices: [
      'คัดลอกข้อความทั้งหมดจาก AI มาส่งโดยไม่อ่านและไม่อ้างอิง',
      'ตรวจสอบข้อเท็จจริงจากแหล่งปฐมภูมิ แก้ไขเรียบเรียงด้วยตนเอง และระบุการใช้เครื่องมือ AI ตามกติกาของสถาบัน',
      'ใส่ข้อความปลอมเพื่อหลอกระบบตรวจจับการคัดลอกผลงาน',
      'ป้อนข้อมูลบัตรประชาชนของเพื่อนลงในแชตบอตเพื่อทดสอบความฉลาดของ AI',
    ],
    correctIndex: 1,
    explanation: 'การใช้ AI อย่างมีจริยธรรมต้องตรวจสอบความถูกต้องของข้อมูล (Fact-check) ไม่นำข้อมูลส่วนตัวผู้อื่นเข้าสู่ระบบสาธารณะ และมีความโปร่งใสทางวิชาการ',
    difficulty: 'ประยุกต์',
  },
  {
    id: 'idgt-tech-cyb-14',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    prompt: 'ร่องรอยข้อมูลที่เกิดขึ้นจากการกดถูกใจ แสดงความคิดเห็น การค้นหา หรือการโพสต์ภาพบนอินเทอร์เน็ต ซึ่งคงอยู่ถาวรและสืบค้นย้อนหลังได้ เรียกว่าอะไร?',
    choices: ['Digital Divide', 'Digital Footprint', 'Cloud Cache', 'System Log'],
    correctIndex: 1,
    explanation: 'Digital Footprint (รอยเท้าดิจิทัล) คือร่องรอยกิจกรรมออนไลน์ทั้งหมดของบุคคล ทั้งแบบตั้งใจโพสต์ (Active) และถูกเก็บอัตโนมัติ (Passive)',
    difficulty: 'พื้นฐาน',
  },

  // ========== คลังข้อสอบเก่าเพิ่มเติม (สอวน. คอมพิวเตอร์ / O-NET วิทยาการคำนวณ) (12 ข้อ) ==========
  {
    id: 'idgt-tech-extra-1',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'กำหนดประพจน์บูลีน $p = \\text{True}, q = \\text{False}, r = \\text{True}$ นิพจน์ $(p \\land \\neg q) \\lor (q \\land r)$ มีค่าความจริงเป็นข้อใด?',
    choices: ['True', 'False', 'Error', 'ขึ้นอยู่กับลำดับการคำนวณ'],
    correctIndex: 0,
    explanation: '$\\neg q = \\text{True}$ ดังนั้น $p \\land \\neg q = \\text{True} \\land \\text{True} = \\text{True}$ เมื่อนำไป $\\lor$ กับค่าใด ๆ ย่อมได้ True',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-2',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'ในอัลกอริทึมแบบเรียกซ้ำ (Recursion) สำหรับคำนวณ $F(n) = F(n-1) + F(n-2)$ โดย $F(0)=0, F(1)=1$ ค่าของ $F(6)$ เท่ากับเท่าใด?',
    choices: ['5', '8', '13', '21'],
    correctIndex: 1,
    explanation: '$F(0)=0, F(1)=1, F(2)=1, F(3)=2, F(4)=3, F(5)=5, F(6)=8$',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-extra-3',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    prompt: 'เลขฐานแปด $(37)_8$ เมื่อแปลงเป็นเลขฐานสองจะมีค่าตรงกับข้อใด?',
    choices: ['$(11111)_2$', '$(10111)_2$', '$(11011)_2$', '$(100111)_2$'],
    correctIndex: 0,
    explanation: '$3_8 = 011_2$ และ $7_8 = 111_2$ รวมได้ $(011111)_2 = (11111)_2 = 31_{10}$',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-4',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-ct',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'ในการค้นหาข้อมูลชื่อนักเรียนจากรายชื่อที่เรียงตามตัวอักษร 256 คน วิธี Binary Search เปรียบเทียบสูงสุดไม่เกินกี่ครั้ง ขณะที่ Linear Search อาจต้องเปรียบเทียบสูงสุดกี่ครั้ง?',
    choices: ['Binary 9 ครั้ง, Linear 256 ครั้ง', 'Binary 16 ครั้ง, Linear 128 ครั้ง', 'Binary 8 ครั้ง, Linear 64 ครั้ง', 'เท่ากันที่ 256 ครั้ง'],
    correctIndex: 0,
    explanation: 'Binary Search ใช้ $\\lfloor \\log_2(256) \\rfloor + 1 = 8 + 1 = 9$ ครั้ง ส่วน Linear Search ในกรณีแย่สุดต้องตรวจครบทั้ง 256 คน',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-5',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    codeSnippet: `ans = 0
for i in range(1, 5):
    for j in range(i):
        ans += 1
print(ans)`,
    prompt: 'ค่าของ ans ที่แสดงผลออกมาคือข้อใด?',
    choices: ['6', '10', '15', '20'],
    correctIndex: 1,
    explanation: 'เมื่อ i=1 j วิ่ง 1 รอบ; i=2 วิ่ง 2 รอบ; i=3 วิ่ง 3 รอบ; i=4 วิ่ง 4 รอบ รวม 1+2+3+4 = 10',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-6',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    codeSnippet: `def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

print(gcd(48, 18))`,
    prompt: 'อัลกอริทึมแบบยูคลิดข้างต้นพิมพ์ผลลัพธ์ใด?',
    choices: ['3', '6', '9', '12'],
    correctIndex: 1,
    explanation: 'gcd(48, 18) -> gcd(18, 12) -> gcd(12, 6) -> gcd(6, 0) = 6 (ห.ร.ม. ของ 48 และ 18)',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-7',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    codeSnippet: `s = "TRIAMUDOM"
print(s[0] + s[-4:])`,
    prompt: 'ผลลัพธ์ของโค้ด Python ข้างต้นคือข้อใด?',
    choices: ['TUDOM', 'TRIAM', 'TDOM', 'TUDM'],
    correctIndex: 0,
    explanation: 's[0] คือ "T" และ s[-4:] ดึง 4 ตัวอักษรสุดท้ายคือ "UDOM" เมื่อต่อกันจึงได้ "TUDOM"',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-extra-8',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-coding',
    sourceTag: 'ข้อสอบเก่า สอวน. คอมพิวเตอร์ ค่าย 1',
    codeSnippet: `cnt = 0
for x in range(1, 21):
    if x % 2 == 0 or x % 5 == 0:
        cnt += 1
print(cnt)`,
    prompt: 'ค่าของ cnt ที่พิมพ์ออกมาเท่ากับข้อใด?',
    choices: ['10', '12', '14', '16'],
    correctIndex: 1,
    explanation: 'หาร 2 ลงตัวมี 10 ตัว, หาร 5 ลงตัวมี 4 ตัว, หารทั้ง 2 และ 5 ลงตัว (หาร 10 ลงตัว) มี 2 ตัว ดังนั้น 10 + 4 - 2 = 12 ตัว',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-9',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'พฤติกรรมใดถือเป็นการละเมิดลิขสิทธิ์โดยตรงในการจัดทำโครงงานดิจิทัลเผยแพร่สู่สาธารณะ?',
    choices: [
      'นำภาพภายใต้สัญญาอนุญาต CC0 มาประกอบงานนำเสนอ',
      'คัดลอกภาพประกอบที่มีลิขสิทธิ์จากเว็บไซต์อื่นมาใช้เชิงพาณิชย์โดยไม่ได้รับอนุญาตและไม่อ้างอิง',
      'แต่งเพลงประกอบคลิปด้วยตนเอง',
      'อ้างอิงบทความวิชาการตามรูปแบบบรรณานุกรม',
    ],
    correctIndex: 1,
    explanation: 'การนำผลงานมีลิขสิทธิ์ของผู้อื่นไปใช้โดยไม่ได้รับอนุญาต โดยเฉพาะเพื่อแสวงหาประโยชน์หรือเผยแพร่ซ้ำ ถือเป็นการละเมิดลิขสิทธิ์',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-extra-10',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'หากต้องการตรวจสอบว่าไฟล์โปรแกรมที่ดาวน์โหลดจากอินเทอร์เน็ตถูกดัดแปลงแก้ไขระหว่างทางหรือไม่ เทคโนโลยีใดนิยมใช้ตรวจสอบความถูกต้อง (Integrity)?',
    choices: [
      'ค่าแฮช (Cryptographic Hash เช่น SHA-256 Checksum)',
      'ความละเอียดหน้าจอ (Screen Resolution)',
      'ความเร็วในการอัปโหลด',
      'ประวัติการเข้าชมเว็บ (Browser History)',
    ],
    correctIndex: 0,
    explanation: 'Checksum / SHA-256 Hash สร้างค่าเฉพาะของไฟล์ หากไฟล์เปลี่ยนแม้เพียง 1 บิต ค่าแฮชจะเปลี่ยนไปทั้งหมด',
    difficulty: 'วิเคราะห์',
  },
  {
    id: 'idgt-tech-extra-11',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'ข้อใดอธิบายความหมายของ "Social Engineering" ในความมั่นคงปลอดภัยไซเบอร์ได้ถูกต้อง?',
    choices: [
      'การออกแบบโครงสร้างสะพานด้วยคอมพิวเตอร์',
      'กลอุบายทางจิตวิทยาเพื่อหลอกล่อให้เหยื่อเปิดเผยข้อมูลลับหรือรหัสผ่านด้วยตนเอง',
      'การอัปเดตซอฟต์แวร์ระบบปฏิบัติการอัตโนมัติ',
      'การเพิ่มความเร็วเราเตอร์ในบ้าน',
    ],
    correctIndex: 1,
    explanation: 'วิศวกรรมสังคม (Social Engineering) อาศัยการโน้มน้าวหรือสร้างสถานการณ์เร่งด่วนให้เหยื่อหลงเชื่อและมอบข้อมูลให้เอง',
    difficulty: 'พื้นฐาน',
  },
  {
    id: 'idgt-tech-extra-12',
    programId: 'IDGT',
    subjectId: 'idgt-tech',
    topicId: 'idgt-tech-cyber',
    sourceTag: 'ข้อสอบเก่า O-NET วิทยาการคำนวณ ม.3 (สทศ.)',
    prompt: 'เมื่อพบการกลั่นแกล้งทางไซเบอร์ (Cyberbullying) บนสื่อสังคมออนไลน์ แนวทางรับมือที่เหมาะสมที่สุดสำหรับนักเรียนคือข้อใด?',
    choices: [
      'โต้ตอบด้วยถ้อยคำรุนแรงกว่าเดิมทันที',
      'บันทึกหลักฐาน (แคปหน้าจอ) บล็อกผู้กระทำ รายงานแพลตฟอร์ม และแจ้งผู้ปกครองหรือครู',
      'ลบบัญชีของเพื่อนที่ช่วยเตือน',
      'แชร์โพสต์นั้นต่อไปยังกลุ่มอื่น ๆ',
    ],
    correctIndex: 1,
    explanation: 'การเก็บหลักฐาน ปิดกั้นช่องทาง รายงานระบบ และขอความช่วยเหลือจากผู้ใหญ่ที่ไว้ใจได้เป็นแนวทางปลอดภัยและถูกต้องตามหลักพลเมืองดิจิทัล',
    difficulty: 'พื้นฐาน',
  },
];
