const loginForm = document.querySelector("#loginForm");
const loginScreen = document.querySelector("#loginScreen");
const appShell = document.querySelector("#appShell");
const pageContent = document.querySelector("#pageContent");
const toast = document.querySelector("#toast");
const pageTitles = {
  overview: "Umumiy ko‘rinish",
  grades: "Baholar",
  schedule: "Dars jadvali",
  rating: "Sinf reytingi",
  attendance: "Davomat",
  messages: "Xabarlar"
};

const grades = [
  { subject: "Matematika", icon: "∑", color: "math", grade: 5, date: "Bugun, 10:25", teacher: "D. Karimova", trend: "↗" },
  { subject: "Ona tili", icon: "✎", color: "lang", grade: 5, date: "Bugun, 09:10", teacher: "M. Ismoilova", trend: "↗" },
  { subject: "Ingliz tili", icon: "A", color: "english", grade: 4, date: "Kecha, 14:20", teacher: "N. Rahimov", trend: "→" },
  { subject: "O‘zbekiston tarixi", icon: "⌂", color: "history", grade: 4, date: "Kecha, 11:35", teacher: "S. Tursunova", trend: "↗" }
];

const scheduleByDay = {
  "Dushanba": [
    ["08:30–09:15", "Matematika", "D. Karimova", "201-xona"],
    ["09:25–10:10", "Ona tili", "M. Ismoilova", "105-xona"],
    ["10:25–11:10", "Ingliz tili", "N. Rahimov", "302-xona"],
    ["11:20–12:05", "Biologiya", "G. Aliyeva", "214-xona"],
    ["12:15–13:00", "Jismoniy tarbiya", "A. Usmonov", "Sport zal"]
  ],
  "Seshanba": [
    ["08:30–09:15", "O‘zbekiston tarixi", "S. Tursunova", "108-xona"],
    ["09:25–10:10", "Matematika", "D. Karimova", "201-xona"],
    ["10:25–11:10", "Fizika", "R. Qodirov", "209-xona"],
    ["11:20–12:05", "Ingliz tili", "N. Rahimov", "302-xona"],
    ["12:15–13:00", "Tasviriy san’at", "L. Ergasheva", "110-xona"]
  ],
  "Chorshanba": [
    ["08:30–09:15", "Ona tili", "M. Ismoilova", "105-xona"],
    ["09:25–10:10", "Kimyo", "Z. Sobirova", "207-xona"],
    ["10:25–11:10", "Matematika", "D. Karimova", "201-xona"],
    ["11:20–12:05", "Geografiya", "F. Yusupov", "112-xona"],
    ["12:15–13:00", "Informatika", "B. Xasanov", "Kompyuter xonasi"]
  ],
  "Payshanba": [
    ["08:30–09:15", "Ingliz tili", "N. Rahimov", "302-xona"],
    ["09:25–10:10", "Matematika", "D. Karimova", "201-xona"],
    ["10:25–11:10", "O‘zbekiston tarixi", "S. Tursunova", "108-xona"],
    ["11:20–12:05", "Ona tili", "M. Ismoilova", "105-xona"],
    ["12:15–13:00", "Biologiya", "G. Aliyeva", "214-xona"]
  ],
  "Juma": [
    ["08:30–09:15", "Fizika", "R. Qodirov", "209-xona"],
    ["09:25–10:10", "Matematika", "D. Karimova", "201-xona"],
    ["10:25–11:10", "Ingliz tili", "N. Rahimov", "302-xona"],
    ["11:20–12:05", "Geografiya", "F. Yusupov", "112-xona"],
    ["12:15–13:00", "Sinf soati", "M. Ismoilova", "105-xona"]
  ]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function renderGradeRows(rows = grades) {
  return rows.map((item) => `
    <tr>
      <td><span class="subject-cell"><span class="subject-icon ${item.color}">${item.icon}</span>${item.subject}</span></td>
      <td><span class="grade-pill ${item.grade === 5 ? "high" : "mid"}">${item.grade} baho</span></td>
      <td>${item.date}</td>
      <td>${item.teacher}</td>
      <td class="trend ${item.trend === "→" ? "down" : ""}">${item.trend}</td>
    </tr>`).join("");
}

function renderLessons(day) {
  return scheduleByDay[day].map(([time, subject, teacher, room]) => `
    <div class="schedule-row">
      <span class="time">${time}</span><span class="bar"></span>
      <span><b>${subject}</b><small>${teacher}</small></span><span class="room">${room}</span>
    </div>`).join("");
}

function renderOverview() {
  return `
    <div class="page-heading"><div><h1>Umumiy ko‘rinish</h1><p>O‘qishlaringiz qanday ketayotganini ko‘rib chiqing.</p></div><span class="date-label">◷ &nbsp; 26-noyabr, 2025</span></div>
    <div class="overview-grid">
      <section class="welcome-card"><div class="welcome-text"><span class="greeting">CHORSHANBA, 26-NOYABR</span><h2>Salom, Malika! 👋</h2><p>Bugun ham yangi bilimlar sari olg‘a!</p></div><div class="welcome-emoji"><span>📚</span></div></section>
      <section class="summary-card"><div class="summary-top"><span>O‘RTACHA BAHO</span><span>✦</span></div><div class="average-row"><strong>4.7</strong><span>↗ 0.3</span></div><div class="average-bottom"><span>O‘tgan oyga nisbatan</span><b>Juda yaxshi!</b></div></section>
      <div class="stats-row">
        <div class="mini-stat"><span class="mini-icon purple">▤</span><span><small>Jami baholar</small><strong>24 ta</strong></span></div>
        <div class="mini-stat"><span class="mini-icon green">◷</span><span><small>Davomat</small><strong>96%</strong></span></div>
        <div class="mini-stat"><span class="mini-icon orange">♧</span><span><small>Sinfdagi o‘rningiz</small><strong>3-o‘rin</strong></span></div>
        <div class="mini-stat"><span class="mini-icon blue">▣</span><span><small>Bugungi darslar</small><strong>5 ta</strong></span></div>
      </div>
      <div class="dashboard-columns">
        <section class="panel">
          <div class="panel-heading"><h3>So‘nggi baholar</h3><button class="text-link" data-page="grades">Barchasini ko‘rish →</button></div>
          <table class="grade-table"><thead><tr><th>FAN</th><th>BAHO</th><th>SANA</th><th>O‘QITUVCHI</th><th></th></tr></thead><tbody>${renderGradeRows()}</tbody></table>
        </section>
        <section class="panel schedule-panel">
          <div class="panel-heading"><h3>Bugungi darslar</h3><span class="today-tag">Bugun</span></div>
          <div class="lesson-list">
            <div class="lesson"><span class="lesson-time">08:30</span><span class="lesson-bar"></span><span class="lesson-info"><b>Matematika</b><small>D. Karimova</small></span><span class="room">201-xona</span></div>
            <div class="lesson"><span class="lesson-time">09:25</span><span class="lesson-bar"></span><span class="lesson-info"><b>Ona tili</b><small>M. Ismoilova</small></span><span class="room">105-xona</span></div>
            <div class="lesson"><span class="lesson-time">10:25</span><span class="lesson-bar"></span><span class="lesson-info"><b>Ingliz tili</b><small>N. Rahimov</small></span><span class="room">302-xona</span></div>
            <div class="lesson"><span class="lesson-time">11:20</span><span class="lesson-bar"></span><span class="lesson-info"><b>Biologiya</b><small>G. Aliyeva</small></span><span class="room">214-xona</span></div>
          </div>
          <div class="panel-heading" style="margin:15px 0 10px"><h3>Sinf reytingi</h3><button class="text-link" data-page="rating">Batafsil →</button></div>
          <div class="ranking-card"><span class="rank-number">#3</span><span class="ranking-copy"><b>Zo‘r natija, Malika!</b><small>Sinfingizdagi 28 o‘quvchi orasida</small></span></div>
          <div class="ranking-progress"><span></span></div><div class="progress-label"><span>Keyingi o‘rin uchun yana 0.2 ball</span><b>78%</b></div>
        </section>
      </div>
    </div>`;
}

function renderGrades() {
  return `<div class="page-heading"><div><h1>Baholar</h1><p>Barcha fanlardan olgan baholaringiz va natijalaringiz.</p></div><span class="date-label">2024–2025 o‘quv yili ⌄</span></div>
    <div class="stats-row" style="margin-bottom:16px">
      <div class="mini-stat"><span class="mini-icon purple">▤</span><span><small>Jami baholar</small><strong>24 ta</strong></span></div>
      <div class="mini-stat"><span class="mini-icon green">★</span><span><small>A’lo baholar</small><strong>17 ta</strong></span></div>
      <div class="mini-stat"><span class="mini-icon orange">∑</span><span><small>O‘rtacha natija</small><strong>4.7 / 5</strong></span></div>
      <div class="mini-stat"><span class="mini-icon blue">▣</span><span><small>Fanlar soni</small><strong>8 ta</strong></span></div>
    </div>
    <section class="section-panel"><div class="section-toolbar"><h3>Baholar tarixi</h3><select class="filter-select" id="gradeFilter" aria-label="Baholarni fan bo‘yicha filtrlash"><option value="all">Barcha fanlar</option><option>Matematika</option><option>Ona tili</option><option>Ingliz tili</option><option>O‘zbekiston tarixi</option></select></div>
    <table class="full-table"><thead><tr><th>FAN</th><th>BAHO</th><th>SANA VA VAQT</th><th>O‘QITUVCHI</th><th>NATIJA</th></tr></thead><tbody id="gradesBody">${renderGradeRows()}</tbody></table><p class="table-note">Ko‘rsatilgan baholar joriy chorak natijalaridir.</p></section>`;
}

function renderSchedule() {
  return `<div class="page-heading"><div><h1>Dars jadvali</h1><p>Haftalik darslaringiz va sinf xonalari.</p></div><span class="date-label">II chorak · 2024–2025</span></div>
    <div class="day-tabs">${Object.keys(scheduleByDay).map((day, index) => `<button class="day-tab ${index === 2 ? "active" : ""}" data-day="${day}">${day}</button>`).join("")}</div>
    <section class="section-panel"><div class="section-toolbar"><h3 id="scheduleDayTitle">Chorshanba kungi darslar</h3><span class="today-tag">8-«A» sinf</span></div><div id="scheduleRows">${renderLessons("Chorshanba")}</div></section>`;
}

function renderRating() {
  const students = [
    ["1", "AS", "Azizbek Salimov", "4.9", "18 ta"],
    ["2", "DS", "Diyorbek Sobirov", "4.8", "17 ta"],
    ["3", "MA", "Malika Axmedova", "4.7", "17 ta"],
    ["4", "NZ", "Nilufar Zokirova", "4.6", "16 ta"],
    ["5", "KM", "Kamron Murodov", "4.5", "15 ta"],
    ["6", "FO", "Fotima Olimova", "4.4", "14 ta"]
  ];
  return `<div class="page-heading"><div><h1>Sinf reytingi</h1><p>8-«A» sinfidagi o‘quvchilarning o‘rtacha natijalari.</p></div><span class="date-label">II chorak ⌄</span></div>
    <div class="ranking-card" style="margin-bottom:16px;background:#f2f0ff"><span class="rank-number">#3</span><span class="ranking-copy"><b>Juda yaxshi natija, Malika!</b><small>Siz 28 nafar o‘quvchi orasida kuchli uchlikdasiz.</small></span></div>
    <section class="section-panel"><div class="section-toolbar"><h3>O‘quvchilar reytingi</h3><span class="today-tag">8-«A» · 28 o‘quvchi</span></div><table class="full-table rating-table"><thead><tr><th>O‘RIN</th><th>O‘QUVCHI</th><th>O‘RTACHA BAHO</th><th>A’LO BAHOLAR</th><th>HOLAT</th></tr></thead><tbody>${students.map(([rank, initials, name, avg, fives]) => `<tr class="${name === "Malika Axmedova" ? "rating-you" : ""}"><td class="place">${rank}</td><td><span class="student-name"><span class="leader-avatar">${initials}</span><b>${name}${name === "Malika Axmedova" ? " (siz)" : ""}</b></span></td><td><span class="grade-pill ${Number(avg) > 4.6 ? "high" : "mid"}">${avg}</span></td><td>${fives}</td><td class="trend">↗ Faol</td></tr>`).join("")}</tbody></table><p class="table-note">Reyting chorak davomida olingan baholar asosida hisoblanadi.</p></section>`;
}

function renderAttendance() {
  return `<div class="page-heading"><div><h1>Davomat</h1><p>Darslardagi qatnashuvingiz statistikasi.</p></div><span class="date-label">II chorak ⌄</span></div>
    <div class="attendance-summary"><div class="attendance-box"><small>UMUMIY DAVOMAT</small><strong>96%</strong><span>↗ A’lo natija</span></div><div class="attendance-box"><small>QATNASHILGAN</small><strong>48 kun</strong><span>Jami 50 o‘quv kunidan</span></div><div class="attendance-box"><small>QOLDIRILGAN</small><strong>2 kun</strong><span style="color:#e29a38">Sababli</span></div></div>
    <section class="section-panel"><div class="section-toolbar"><h3>Davomat qaydlari</h3><span class="today-tag">Noyabr, 2025</span></div><table class="full-table"><thead><tr><th>SANA</th><th>HAFTA KUNI</th><th>HOLAT</th><th>IZOH</th></tr></thead><tbody>
      <tr><td>26-noyabr, 2025</td><td>Chorshanba</td><td><span class="grade-pill high">Qatnashdi</span></td><td>—</td></tr>
      <tr><td>25-noyabr, 2025</td><td>Seshanba</td><td><span class="grade-pill high">Qatnashdi</span></td><td>—</td></tr>
      <tr><td>24-noyabr, 2025</td><td>Dushanba</td><td><span class="grade-pill high">Qatnashdi</span></td><td>—</td></tr>
      <tr><td>21-noyabr, 2025</td><td>Juma</td><td><span class="grade-pill mid">Sababli</span></td><td>Shifokor ma’lumotnomasi</td></tr>
      <tr><td>20-noyabr, 2025</td><td>Payshanba</td><td><span class="grade-pill high">Qatnashdi</span></td><td>—</td></tr>
    </tbody></table></section>`;
}

function renderMessages() {
  return `<div class="page-heading"><div><h1>Xabarlar</h1><p>Maktabingizdan kelgan so‘nggi xabarlar.</p></div><button class="date-label" id="messageButton">+ Xabar yozish</button></div>
    <section class="section-panel message-empty"><div class="empty-icon">▱</div><h3>Hozircha yangi xabar yo‘q</h3><p>Maktab ma’muriyati yoki o‘qituvchilardan xabar kelganda shu yerda ko‘rinadi.</p></section>`;
}

const renderers = { overview: renderOverview, grades: renderGrades, schedule: renderSchedule, rating: renderRating, attendance: renderAttendance, messages: renderMessages };

function renderPage(page) {
  const selectedPage = renderers[page] ? page : "overview";
  pageContent.innerHTML = renderers[selectedPage]();
  document.querySelector("#breadcrumbCurrent").textContent = pageTitles[selectedPage];
  document.querySelectorAll(".nav-item").forEach((item) => item.classList.toggle("active", item.dataset.page === selectedPage));
  document.querySelectorAll("[data-page]").forEach((item) => {
    if (item.classList.contains("nav-item")) return;
    item.addEventListener("click", () => renderPage(item.dataset.page));
  });
  const filter = document.querySelector("#gradeFilter");
  if (filter) {
    filter.addEventListener("change", () => {
      const selected = filter.value;
      const filtered = selected === "all" ? grades : grades.filter((grade) => grade.subject === selected);
      document.querySelector("#gradesBody").innerHTML = renderGradeRows(filtered);
    });
  }
  document.querySelectorAll(".day-tab").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".day-tab").forEach((tab) => tab.classList.toggle("active", tab === button));
      document.querySelector("#scheduleDayTitle").textContent = `${button.dataset.day} kungi darslar`;
      document.querySelector("#scheduleRows").innerHTML = renderLessons(button.dataset.day);
    });
  });
  const messageButton = document.querySelector("#messageButton");
  if (messageButton) messageButton.addEventListener("click", () => showToast("Xabar yuborish uchun sinf rahbaringizga murojaat qiling."));
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value;
  const error = document.querySelector("#formError");
  if (!username || !password) {
    error.textContent = "Iltimos, login va parolingizni kiriting.";
    return;
  }
  error.textContent = "";
  loginScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  renderPage("overview");
});

document.querySelector("#togglePassword").addEventListener("click", () => {
  const password = document.querySelector("#password");
  password.type = password.type === "password" ? "text" : "password";
});

document.querySelector("#forgotLink").addEventListener("click", (event) => {
  event.preventDefault();
  showToast("Parolni tiklash uchun maktab administratoriga murojaat qiling.");
});

document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", () => {
    renderPage(item.dataset.page);
    closeSidebar();
  });
});

document.querySelectorAll("[data-page='overview'].brand").forEach((item) => {
  item.addEventListener("click", (event) => {
    event.preventDefault();
    renderPage("overview");
  });
});

const sidebar = document.querySelector("#sidebar");
const overlay = document.createElement("div");
overlay.className = "sidebar-overlay";
document.body.append(overlay);

function closeSidebar() {
  sidebar.classList.remove("open");
  overlay.classList.remove("show");
}

document.querySelector("#mobileMenu").addEventListener("click", () => {
  sidebar.classList.toggle("open");
  overlay.classList.toggle("show", sidebar.classList.contains("open"));
});
overlay.addEventListener("click", closeSidebar);
document.querySelector("#supportButton").addEventListener("click", () => showToast("Yordam uchun maktab ma’muriyatiga murojaat qiling."));
document.querySelector("#profileButton").addEventListener("click", () => showToast("O‘quvchi profili: Malika Axmedova, 8-«A» sinf."));