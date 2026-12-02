class Student {
    #id;
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(id, name, g1, g2, g3, att) {
        this.id = id;
        this.name = name;
        this.grade1 = g1;
        this.grade2 = g2;
        this.grade3 = g3;
        this.attendance = att;
    }

    get id() { return this.#id; }
    set id(val) {
        if (val === "" || val === null) {
            throw new Error("رقم الجلوس مينفعش يكون فاضي");
        }
        this.#id = val;
    }

    get name() { return this.#name; }
    set name(val) {
        if (val === "" || val === null) {
            throw new Error("اسم الطالب مينفعش يكون فاضي");
        }
        this.#name = val;
    }

    get grade1() { return this.#grade1; }
    set grade1(val) {
        if (val === "" || val === null || val < 0 || val > 100) {
            throw new Error("الدرجة الأولى لازم تكون بين 0 و 100");
        }
        this.#grade1 = Number(val);
    }

    get grade2() { return this.#grade2; }
    set grade2(val) {
        if (val === "" || val === null || val < 0 || val > 100) {
            throw new Error("الدرجة الثانية لازم تكون بين 0 و 100");
        }
        this.#grade2 = Number(val);
    }

    get grade3() { return this.#grade3; }
    set grade3(val) {
        if (val === "" || val === null || val < 0 || val > 100) {
            throw new Error("الدرجة الثالثة لازم تكون بين 0 و 100");
        }
        this.#grade3 = Number(val);
    }

    get attendance() { return this.#attendance; }
    set attendance(val) {
        if (val === "" || val === null || val < 0 || val > 100) {
            throw new Error("نسبة الحضور لازم تكون بين 0 و 100");
        }
        this.#attendance = Number(val);
    }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

    getGrade(avg) {
        if (avg >= 90) return "A";
        if (avg >= 80) return "B";
        if (avg >= 70) return "C";
        if (avg >= 60) return "D+";
        if (avg >= 50) return "D";
        return "F";
    }
}

let studentsList = [];

const idInput = document.getElementById('id');
const nameInput = document.getElementById('name');
const grade1Input = document.getElementById('grade1');
const grade2Input = document.getElementById('grade2');
const grade3Input = document.getElementById('grade3');
const attendanceInput = document.getElementById('attendance');

const addBtn = document.getElementById('addBtn');
const mercyBtn = document.getElementById('mercyBtn');

const errorBox = document.getElementById('errorBox');
const studentsListBox = document.getElementById('studentsListBox');
const reportBox = document.getElementById('reportBox');

addBtn.addEventListener('click', function() {
    errorBox.classList.add('d-none');

    try {
        let s = new Student(
            idInput.value,
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        for (let i = 0; i < studentsList.length; i++) {
            if (studentsList[i].id === s.id) {
                throw new Error("رقم الجلوس ده مسجل بالفعل");
            }
        }

        studentsList.push(s);

        studentsListBox.innerHTML += `
            <div class="student-row">
                <div>
                    <div class="name">${s.name}</div>
                    <div class="info">رقم الجلوس: ${s.id}</div>
                </div>
                <div class="avg-badge">المتوسط: ${s.getAverage().toFixed(2)}</div>
            </div>
        `;

        if (studentsList.length === 1) {
            studentsListBox.innerHTML = studentsListBox.innerHTML.replace('<p class="empty-msg">لا يوجد طلاب مسجلين. أضف طالباً جديداً.</p>', '');
        }

        idInput.value = "";
        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.innerText = error.message;
        errorBox.classList.remove('d-none');
    }
});

mercyBtn.addEventListener('click', function() {
    errorBox.classList.add('d-none');

    let struggling = studentsList.filter(function(s) {
        let avg = s.getAverage();
        return avg >= 40 && avg < 50;
    });

    let afterMercy = struggling.map(function(s) {
        return {
            student: s,
            oldAvg: s.getAverage(),
            newAvg: s.getAverage() + 5
        };
    });

    let total = 0;
    if (afterMercy.length > 0) {
        total = afterMercy.reduce(function(sum, item) {
            return sum + item.newAvg;
        }, 0);
    }

    let finalAvg = afterMercy.length > 0 ? total / afterMercy.length : 0;

    let reportHtml = "";

    if (afterMercy.length === 0) {
        reportHtml = `<p class="empty-msg">لا يوجد طلاب متعثرين حالياً</p>`;
    } else {
        reportHtml += `<div class="mercy-summary">`;
        reportHtml += `<h3>عدد الطلاب المتعثرين: ${afterMercy.length}</h3>`;
        reportHtml += `<p>المتوسط العام بعد الرأفة: ${finalAvg.toFixed(2)}</p>`;
        
        let cardsHtml = afterMercy.map(function(item) {
            return `
                <div class="student-card">
                    <div class="student-info">
                        <h3>${item.student.name}</h3>
                        <p>رقم الجلوس: ${item.student.id} - بعد إضافة 5 درجات</p>
                        <div class="stats">
                            <span class="stat-badge">المتوسط القديم: ${item.oldAvg.toFixed(2)}</span>
                            <span class="stat-badge">المتوسط الجديد: ${item.newAvg.toFixed(2)}</span>
                            <span class="stat-badge">التقدير: ${item.student.getGrade(item.newAvg)}</span>
                        </div>
                    </div>
                    <div class="result-pass">تمت الرأفة</div>
                </div>
            `;
        }).join("");

        reportHtml += cardsHtml;
        reportHtml += `</div>`;
    }

    reportBox.innerHTML = reportHtml;
});