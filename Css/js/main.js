// كلاس الطالب
class Student {
  #name;
  #grade1;
  #grade2;
  #grade3;
  #attendance;

  constructor(name, grade1, grade2, grade3, attendance) {
    this.name = name;
    this.grade1 = grade1;
    this.grade2 = grade2;
    this.grade3 = grade3;
    this.attendance = attendance;
  }

  // دالة بتتأكد إن القيمة رقم من 0 لـ 100
  #check(value, label) {
    if (value === "" || value === null || value === undefined || isNaN(value)) {
      throw new Error("من فضلك أدخل " + label);
    }
    const num = Number(value);
    if (num < 0 || num > 100) {
      throw new Error(label + " لازم تكون بين 0 و 100");
    }
    return num;
  }

  get name() { return this.#name; }
  set name(value) {
    if (value === null || value === undefined || value.trim() === "") {
      throw new Error("من فضلك أدخل اسم الطالب");
    }
    this.#name = value.trim();
  }

  get grade1() { return this.#grade1; }
  set grade1(value) { this.#grade1 = this.#check(value, "درجة المادة الأولى"); }

  get grade2() { return this.#grade2; }
  set grade2(value) { this.#grade2 = this.#check(value, "درجة المادة الثانية"); }

  get grade3() { return this.#grade3; }
  set grade3(value) { this.#grade3 = this.#check(value, "درجة المادة الثالثة"); }

  get attendance() { return this.#attendance; }
  set attendance(value) { this.#attendance = this.#check(value, "نسبة الحضور"); }

  getAverage() {
    return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
  }
}

// سلة الطلاب
const studentsList = [];

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");
const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");
const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.onclick = function () {
  try {
    const student = new Student(
      nameInput.value,
      grade1Input.value,
      grade2Input.value,
      grade3Input.value,
      attendanceInput.value
    );

    studentsList.push(student);
    errorBox.innerHTML = "";

    studentsBox.innerHTML += `<div class="student-item">${student.name}</div>`;

    nameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
  } catch (error) {
    errorBox.innerHTML = error.message;
  }
};

mercyBtn.onclick = function () {
  // الطلاب اللي متوسطهم من 40 لـ 49
  const weak = studentsList.filter(function (s) {
    const avg = s.getAverage();
    return avg >= 40 && avg <= 49;
  });

  // إضافة 5 درجات رأفة
  const afterMercy = weak.map(function (s) {
    return { name: s.name, avg: s.getAverage() + 5 };
  });

  // المتوسط العام بعد الرأفة
  let overall = 0;
  if (afterMercy.length > 0) {
    const total = afterMercy.reduce(function (sum, s) {
      return sum + s.avg;
    }, 0);
    overall = total / afterMercy.length;
  }

  if (afterMercy.length === 0) {
    reportBox.innerHTML = `<p>لا يوجد طلاب متعثرون.</p>`;
    return;
  }

  const names = afterMercy.map(function (s) {
    return `<li>${s.name} (${s.avg.toFixed(2)})</li>`;
  }).join("");

  reportBox.innerHTML = `
    <p>عدد الطلاب المتعثرين: <strong>${afterMercy.length}</strong></p>
    <ul>${names}</ul>
    <p>المتوسط العام بعد الرأفة: <strong>${overall.toFixed(2)}</strong></p>
  `;
};
