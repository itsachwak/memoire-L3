

/* ===================== SHARED DATA & CONFIG ===================== */
const monthNames = ["جانفي","فيفري","مارس","أفريل","ماي","جوان","جويلية","أوت","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
let eventsData = {}; // Stores Health Vitals: { "2026-3-24": [{type:"ضغط", value:"120", time:"14:30"}] }
let appointments = { "2026-3-28": { title: "موعد طبيب", time: "10:00" } };

/* ===================== HEALTH VITALS CALENDAR (RIGHT) ===================== */
const daysGrid = document.querySelector('.days-grid');
const monthYearEl = document.querySelector('.current-month-year');

let today = new Date();
let currentMonth = today.getMonth();
let currentYear = today.getFullYear();

function renderCalendar(month, year) {
    daysGrid.innerHTML = "";
    monthYearEl.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells for start of month
    for (let i = 0; i < firstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.classList.add('day-cell');
        daysGrid.appendChild(emptyCell);
    }

    // Actual days
    for (let day = 1; day <= daysInMonth; day++) {
        const dateKey = `${year}-${month + 1}-${day}`;
        const dayCell = document.createElement('div');
        dayCell.classList.add('day-cell');
        
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayCell.classList.add('current-day');
        }

        dayCell.innerHTML = `<div class="day-number">${day}</div>`;

        // Display existing entries as small badges
        if (eventsData[dateKey]) {
            const list = document.createElement('ul');
            list.style.listStyle = "none";
            list.style.padding = "0";
            eventsData[dateKey].forEach(entry => {
                const li = document.createElement('li');
                li.style.fontSize = "10px";
                li.style.background = "#e0f2f1";
                li.style.margin = "2px 0";
                li.style.borderRadius = "4px";
                li.textContent = `${entry.type}: ${entry.value}`;
                list.appendChild(li);
            });
            dayCell.appendChild(list);
        }

        dayCell.onclick = () => openDayInterface(dateKey);
        daysGrid.appendChild(dayCell);
    }
}

/* THE INPUT INTERFACE (APPEARS AT TOP) */
function openDayInterface(dateKey) {
    // 1. Target the FIRST container (Health Vitals)
    const parent = document.querySelector('.calendar-container');
    
    // 2. Remove old interface if open
    const old = document.querySelector('.day-interface');
    if (old) old.remove();

    // 3. Create the "Cute" Input Box
    const div = document.createElement('div');
    div.classList.add('day-interface');
    div.innerHTML = `
        <div style="width:100%; display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <strong style="font-size:0.9rem;">إضافة قياس: ${dateKey}</strong>
            <span onclick="this.parentElement.parentElement.remove()" style="cursor:pointer; color:#b56363;">✕</span>
        </div>
        <select id="v-type">
            <option>ضغط</option>
            <option>سكر</option>
            <option>حرارة</option>
        </select>
        <input type="text" id="v-val" placeholder="القيمة">
        <input type="time" id="v-time">
        <button type="button" id="add-v-btn">حفظ</button>
    `;

    // 4. Insert BEFORE the calendar contents
    const wrapper = parent.querySelector('.calendar-wrapper');
    parent.insertBefore(div, wrapper);

    // 5. Handle Save
    document.getElementById('add-v-btn').onclick = () => {
        const val = document.getElementById('v-val').value;
        const time = document.getElementById('v-time').value;
        const type = document.getElementById('v-type').value;

        if (!val || !time) return alert("يرجى إدخال البيانات");

        if (!eventsData[dateKey]) eventsData[dateKey] = [];
        eventsData[dateKey].push({ type, value: val, time });

        div.remove(); 
        renderCalendar(currentMonth, currentYear);
    };
}

/* ===================== APPOINTMENTS CALENDAR (LEFT) ===================== */
const appDaysContainer = document.getElementById("appDays");
const appMonthYear = document.getElementById("appMonthYear");
let appMonth = today.getMonth();
let appYear = today.getFullYear();

function renderAppointmentsCalendar(month, year) {
    appDaysContainer.innerHTML = "";
    appMonthYear.textContent = monthNames[month] + " " + year;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) {
        appDaysContainer.appendChild(document.createElement("div"));
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const dayDiv = document.createElement("div");
        dayDiv.classList.add("app-day");
        dayDiv.innerHTML = `<div class="app-day-number">${day}</div>`;
        
        if (day === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            dayDiv.classList.add("current-day");
        }

        const key = `${year}-${month+1}-${day}`;
        if (appointments[key]) {
            const badge = document.createElement("div");
            badge.classList.add("appointment-badge");
            badge.textContent = appointments[key].title;
            dayDiv.appendChild(badge);
        }
        appDaysContainer.appendChild(dayDiv);
    }
}

/* ===================== NAVIGATION & INITIALIZATION ===================== */
document.querySelector('.prev-month').onclick = () => { currentMonth--; if(currentMonth<0){currentMonth=11; currentYear--;} renderCalendar(currentMonth, currentYear); };
document.querySelector('.next-month').onclick = () => { currentMonth++; if(currentMonth>11){currentMonth=0; currentYear++;} renderCalendar(currentMonth, currentYear); };

document.getElementById("prevAppMonth").onclick = () => { appMonth--; if(appMonth<0){appMonth=11; appYear--;} renderAppointmentsCalendar(appMonth, appYear); };
document.getElementById("nextAppMonth").onclick = () => { appMonth++; if(appMonth>11){appMonth=0; appYear++;} renderAppointmentsCalendar(appMonth, appYear); };

// Sidebar Active Link logic
document.querySelectorAll('aside a').forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
});

// Start both
renderCalendar(currentMonth, currentYear);
renderAppointmentsCalendar(appMonth, appYear);
