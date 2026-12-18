
/* =====================================
   ISLAMIC CALENDAR — BY GURU
   COMPLETE JAVASCRIPT
===================================== */

// 1. DATE FORMATTERS

const today = new Date();

const hijriFormatter = new Intl.DateTimeFormat(
    "en-US-u-ca-islamic-umalqura",
    {
        day: "numeric",
        month: "long",
        year: "numeric"
    }
);

const hijriPartsFormatter = new Intl.DateTimeFormat(
    "en-US-u-ca-islamic-umalqura",
    {
        day: "numeric",
        month: "numeric",
        year: "numeric"
    }
);

function getHijriParts(date) {
    const parts = hijriPartsFormatter.formatToParts(date);

    return {
        day: Number(parts.find(part => part.type === "day").value),
        month: Number(parts.find(part => part.type === "month").value),
        year: Number(parts.find(part => part.type === "year").value)
    };
}

function getHijriDate(date) {
    return hijriFormatter.format(date);
}

function getGregorianDate(date) {
    return new Intl.DateTimeFormat("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(date);
}

// 2. ISLAMIC EVENTS DATABASE

const islamicEvents = [
    {
        name: "Islamic New Year",
        month: 1,
        day: 1,
        description: "Beginning of the new Hijri year.",
        importance: "The beginning of a new year in the Islamic calendar.",
        goodDeeds: "Reflect on your goals and renew your good intentions."
    },
    {
        name: "Ashura",
        month: 1,
        day: 10,
        description: "The tenth day of Muharram.",
        importance: "An important day associated with Prophet Musa (AS).",
        goodDeeds: "Fasting on this day is recommended."
    },
    {
        name: "Mawlid an-Nabi",
        month: 3,
        day: 12,
        description: "Commemorated by many Muslims.",
        importance: "Associated with the birth of Prophet Muhammad ﷺ.",
        goodDeeds: "Learn about the Prophet's character and teachings."
    },
    {
        name: "Ramadan Begins",
        month: 9,
        day: 1,
        description: "Beginning of the blessed month of Ramadan.",
        importance: "A month of fasting, worship and spiritual reflection.",
        goodDeeds: "Fast, pray, read Quran and give charity."
    },
    {
        name: "Laylat al-Qadr",
        month: 9,
        day: 27,
        description: "A night of great significance.",
        importance: "The Quran describes it as better than a thousand months.",
        goodDeeds: "Increase prayer, Quran recitation and supplication."
    },
    {
        name: "Eid al-Fitr",
        month: 10,
        day: 1,
        description: "Festival marking the end of Ramadan.",
        importance: "A celebration after the month of fasting.",
        goodDeeds: "Give Zakat al-Fitr and share happiness."
    },
    {
        name: "Day of Arafah",
        month: 12,
        day: 9,
        description: "An important day during Hajj.",
        importance: "A significant day of Hajj.",
        goodDeeds: "Increase supplication and worship."
    },
    {
        name: "Eid al-Adha",
        month: 12,
        day: 10,
        description: "Festival of sacrifice.",
        importance: "Commemorates Prophet Ibrahim's devotion to Allah.",
        goodDeeds: "Pray Eid Salah, share food and help others."
    }
];

// 3. HTML ELEMENTS

const pageTitle = document.getElementById("page-title");
const pageSubtitle = document.getElementById("page-subtitle");
const pageContent = document.getElementById("page-content");
const dashboardPage = document.getElementById("dashboard-page");
const dashboardEvents = document.getElementById("dashboard-events");
const themeButton = document.getElementById("theme-toggle");

// 4. DISPLAY TODAY'S DATE

function updateTodayDate() {
    const gregorianDate = document.getElementById("gregorian-date");
    const gregorianDay = document.getElementById("gregorian-day");
    const hijriDate = document.getElementById("hijri-date");
    const hijriDay = document.getElementById("hijri-day");

    if (gregorianDate) {
        gregorianDate.textContent = getGregorianDate(today);
    }

    if (gregorianDay) {
        gregorianDay.textContent = new Intl.DateTimeFormat("en-US", {
            weekday: "long"
        }).format(today);
    }

    try {
        const parts = getHijriParts(today);

        if (hijriDate) {
            hijriDate.textContent = getHijriDate(today);
        }

        if (hijriDay) {
            hijriDay.textContent = `Hijri Year ${parts.year}`;
        }
    } catch (error) {
        if (hijriDate) hijriDate.textContent = "Unavailable";
        if (hijriDay) hijriDay.textContent = "Hijri date not supported";
    }
}

updateTodayDate();

// 5. FAVOURITES

let favourites = JSON.parse(
    localStorage.getItem("guru-favourites") || "[]"
);

function saveFavourites() {
    localStorage.setItem(
        "guru-favourites",
        JSON.stringify(favourites)
    );
}

function isFavourite(name) {
    return favourites.includes(name);
}

function toggleFavourite(name) {
    if (isFavourite(name)) {
        favourites = favourites.filter(item => item !== name);
    } else {
        favourites.push(name);
    }

    saveFavourites();

    renderDashboardEvents();

    if (!pageContent.hidden) {
        const currentPage = document.querySelector(".menu-item.active");
        const pageName = currentPage?.dataset.page;

        if (pageName === "events") renderAllEvents();
        if (pageName === "favourites") renderFavourites();
    }
}

// 6. EVENT CARD

function createEventCard(event, showDetails = false) {
    const card = document.createElement("div");
    card.className = "event-card";

    const icon = document.createElement("div");
    icon.className = "event-icon";
    icon.textContent = "☪";

    const title = document.createElement("h3");
    title.textContent = event.name;

    const description = document.createElement("p");
    description.textContent = event.description;

    const hijriDate = document.createElement("p");
    hijriDate.textContent = `Hijri Date: ${event.day}/${event.month}`;

    const actions = document.createElement("div");
    actions.className = "event-actions";

    const favouriteButton = document.createElement("button");
    favouriteButton.className = "favourite-button";
    favouriteButton.textContent = isFavourite(event.name)
        ? "★ Favourite"
        : "☆ Favourite";

    if (isFavourite(event.name)) {
        favouriteButton.classList.add("is-favourite");
    }

    favouriteButton.addEventListener("click", () => {
        toggleFavourite(event.name);
    });

    actions.appendChild(favouriteButton);

    if (showDetails) {
        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";

        detailsButton.addEventListener("click", () => {
            showEventDetails(event);
        });

        actions.appendChild(detailsButton);
    }

    card.append(icon, title, description, hijriDate, actions);

    return card;
}

// 7. DASHBOARD EVENTS

function renderDashboardEvents() {
    if (!dashboardEvents) return;

    dashboardEvents.innerHTML = "";

    islamicEvents.slice(0, 3).forEach(event => {
        dashboardEvents.appendChild(
            createEventCard(event)
        );
    });
}

renderDashboardEvents();

// 8. PAGE INFORMATION


const pageInformation = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Your daily Islamic companion"
    },
    calendar: {
        title: "Islamic Calendar",
        subtitle: "Explore Gregorian and Hijri dates"
    },
    events: {
        title: "Islamic Events",
        subtitle: "Important events in the Islamic calendar"
    },
    reminders: {
        title: "Reminders",
        subtitle: "Manage your personal reminders"
    },
    namazguide: {
    title: "Namaz Guide",
    subtitle: "Learn Namaz and Islamic practices"
},
    birthdays: {
        title: "Birthday Reminder",
        subtitle: "Manage birthdays of family and friends"
    },
    datecalculator: {
        title: "Date Calculator",
        subtitle: "Calculate days between today and any date"
    },
    favourites: {
        title: "Favourites",
        subtitle: "Your saved Islamic events"
    },
    language: {
        title: "Language",
        subtitle: "Choose your preferred language"
    },
    appearance: {
        title: "Appearance",
        subtitle: "Customize your calendar theme"
    },
    settings: {
        title: "Settings",
        subtitle: "Application information and preferences"
    }
};


// 9. PAGE NAVIGATION

function showPage(pageName) {
    const info = pageInformation[pageName];

    if (!info) return;

    pageTitle.textContent = info.title;
    pageSubtitle.textContent = info.subtitle;

    document.querySelectorAll(".menu-item").forEach(item => {
        item.classList.toggle(
            "active",
            item.dataset.page === pageName
        );
    });

   if (pageName === "dashboard") {
    dashboardPage.hidden = false;
    pageContent.hidden = true;
    renderBirthdayDashboard();
    return;
}

    dashboardPage.hidden = true;
    pageContent.hidden = false;

    switch (pageName) {
        case "calendar":
            renderCalendar();
            break;

        case "events":
            renderAllEvents();
            break;

        case "reminders":
            renderReminders();
            break;

        case "namazguide":
            renderNamazGuide();
            break;

        case "favourites":
            renderFavourites();
            break;

        case "language":
            renderLanguage();
            break;

        case "appearance":
            renderAppearance();
            break;

        case "settings":
            renderSettings();
            break;
                    case "birthdays":
            setupBirthdayTools("birthdays");
            break;

        case "datecalculator":
            setupBirthdayTools("datecalculator");
            break;
    }
}

document.querySelectorAll("[data-page]").forEach(item => {
    item.addEventListener("click", event => {
        event.preventDefault();
        showPage(item.dataset.page);
    });
});

// 10. ALL EVENTS PAGE

function renderAllEvents() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "All Islamic Events";

    const description = document.createElement("p");
    description.textContent =
        "Explore important dates and occasions in the Hijri calendar.";

    const grid = document.createElement("div");
    grid.className = "events-grid";

    islamicEvents.forEach(event => {
        grid.appendChild(createEventCard(event, true));
    });

    pageContent.append(heading, description, grid);
}

// 11. EVENT DETAILS

function showEventDetails(event) {
    pageContent.innerHTML = "";

    const backButton = document.createElement("button");
    backButton.className = "action-button";
    backButton.textContent = "← Back to Events";
    backButton.addEventListener("click", renderAllEvents);

    const heading = document.createElement("h2");
    heading.textContent = event.name;

    const description = document.createElement("p");
    description.textContent = event.description;

    const dateBox = document.createElement("div");
    dateBox.className = "page-box";
    dateBox.innerHTML = `<h3>Hijri Date</h3><p>${event.day}/${event.month}</p>`;

    const importanceBox = document.createElement("div");
    importanceBox.className = "page-box";

    const importanceHeading = document.createElement("h3");
    importanceHeading.textContent = "Importance";

    const importanceText = document.createElement("p");
    importanceText.textContent = event.importance;

    importanceBox.append(importanceHeading, importanceText);

    const deedsBox = document.createElement("div");
    deedsBox.className = "page-box";

    const deedsHeading = document.createElement("h3");
    deedsHeading.textContent = "Good Deeds";

    const deedsText = document.createElement("p");
    deedsText.textContent = event.goodDeeds;

    deedsBox.append(deedsHeading, deedsText);

    const favouriteButton = document.createElement("button");
    favouriteButton.className = "action-button";
    favouriteButton.textContent = isFavourite(event.name)
        ? "★ Remove from Favourites"
        : "☆ Add to Favourites";

    favouriteButton.addEventListener("click", () => {
        toggleFavourite(event.name);
        showEventDetails(event);
    });

    pageContent.append(
        backButton,
        heading,
        description,
        dateBox,
        importanceBox,
        deedsBox,
        favouriteButton
    );
}

// 12. FAVOURITES PAGE

function renderFavourites() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Your Favourite Events";

    const grid = document.createElement("div");
    grid.className = "events-grid";

    const savedEvents = islamicEvents.filter(event =>
        favourites.includes(event.name)
    );

    if (savedEvents.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "You have not added any favourite events yet.";
        pageContent.append(heading, message);
        return;
    }

    savedEvents.forEach(event => {
        grid.appendChild(createEventCard(event, true));
    });

    pageContent.append(heading, grid);
}

// 13. HIJRI EVENT MATCHING

function findIslamicEvent(date) {
    try {
        const parts = getHijriParts(date);

        return islamicEvents.find(event =>
            event.month === parts.month &&
            event.day === parts.day
        );
    } catch (error) {
        return null;
    }
}

// 14. CALENDAR PAGE

let calendarYear = today.getFullYear();
let calendarMonth = today.getMonth();

function renderCalendar() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Monthly Calendar";

    const header = document.createElement("div");
    header.className = "calendar-header";

    const previousButton = document.createElement("button");
    previousButton.textContent = "← Previous";

    const nextButton = document.createElement("button");
    nextButton.textContent = "Next →";

    const todayButton = document.createElement("button");
    todayButton.className = "today-button";
    todayButton.textContent = "Today";

    const monthName = document.createElement("h3");

    const grid = document.createElement("div");
    grid.className = "calendar-grid";

    const selectedDateInfo = document.createElement("div");
    selectedDateInfo.id = "selected-date-info";
    selectedDateInfo.className = "page-box selected-date-info";
    selectedDateInfo.innerHTML =
        "<h3>Date Information</h3><p>Select a date to see its information.</p>";

    function updateCalendar() {
        monthName.textContent = new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric"
        }).format(new Date(calendarYear, calendarMonth, 1));

        grid.innerHTML = "";

        const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        weekdays.forEach(day => {
            const dayElement = document.createElement("div");
            dayElement.className = "calendar-day";
            dayElement.textContent = day;
            grid.appendChild(dayElement);
        });

        const firstDay = new Date(
            calendarYear,
            calendarMonth,
            1
        ).getDay();

        const daysInMonth = new Date(
            calendarYear,
            calendarMonth + 1,
            0
        ).getDate();

        for (let i = 0; i < firstDay; i++) {
            const emptyCell = document.createElement("div");
            emptyCell.className = "calendar-empty";
            grid.appendChild(emptyCell);
        }

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(
                calendarYear,
                calendarMonth,
                day
            );

            const cell = document.createElement("button");
            cell.type = "button";
            cell.className = "calendar-date";
            cell.textContent = day;

            const isToday =
                day === today.getDate() &&
                calendarMonth === today.getMonth() &&
                calendarYear === today.getFullYear();

            if (isToday) {
                cell.classList.add("today");
            }

            const matchedEvent = findIslamicEvent(date);

            if (matchedEvent) {
                cell.classList.add("has-islamic-event");
                cell.title = matchedEvent.name;
            } else {
                cell.title = getHijriDate(date);
            }

            cell.addEventListener("click", () => {
                document.querySelectorAll(".calendar-date.selected")
                    .forEach(selected => {
                        selected.classList.remove("selected");
                    });

                cell.classList.add("selected");

                const hijriDate = getHijriDate(date);
                const gregorianDate = getGregorianDate(date);

                const weekday = new Intl.DateTimeFormat("en-US", {
                    weekday: "long"
                }).format(date);

                selectedDateInfo.innerHTML = "";

                const infoHeading = document.createElement("h3");
                infoHeading.textContent = "Selected Date Information";

                const gregorianText = document.createElement("p");
                gregorianText.innerHTML =
                    `<strong>Gregorian Date:</strong> ${gregorianDate}`;

                const weekdayText = document.createElement("p");
                weekdayText.innerHTML =
                    `<strong>Day:</strong> ${weekday}`;

                const hijriText = document.createElement("p");
                hijriText.innerHTML =
                    `<strong>Hijri Date:</strong> ${hijriDate}`;

                selectedDateInfo.append(
                    infoHeading,
                    gregorianText,
                    weekdayText,
                    hijriText
                );

                if (matchedEvent) {
                    const divider = document.createElement("hr");

                    const eventHeading = document.createElement("h3");
                    eventHeading.textContent = "☪ Islamic Event";

                    const eventName = document.createElement("p");
                    eventName.innerHTML =
                        `<strong>${matchedEvent.name}</strong>`;

                    const eventDescription = document.createElement("p");
                    eventDescription.textContent =
                        matchedEvent.description;

                    selectedDateInfo.append(
                        divider,
                        eventHeading,
                        eventName,
                        eventDescription
                    );
                } else {
                    const note = document.createElement("small");
                    note.textContent =
                        "No event from the current event list matches this date.";
                    selectedDateInfo.appendChild(note);
                }

                console.log(
                    `Selected Date: ${day}/${calendarMonth + 1}/${calendarYear}`
                );
            });

            grid.appendChild(cell);
        }
    }

    previousButton.addEventListener("click", () => {
        calendarMonth--;

        if (calendarMonth < 0) {
            calendarMonth = 11;
            calendarYear--;
        }

        updateCalendar();
    });

    nextButton.addEventListener("click", () => {
        calendarMonth++;

        if (calendarMonth > 11) {
            calendarMonth = 0;
            calendarYear++;
        }

        updateCalendar();
    });

    todayButton.addEventListener("click", () => {
        calendarYear = today.getFullYear();
        calendarMonth = today.getMonth();
        updateCalendar();

        selectedDateInfo.innerHTML =
            "<h3>Date Information</h3><p>Select a date to see its information.</p>";
    });

    header.append(
        previousButton,
        monthName,
        nextButton,
        todayButton
    );

    pageContent.append(
        heading,
        header,
        grid,
        selectedDateInfo
    );

    updateCalendar();
}

// 15. REMINDERS

let reminders = JSON.parse(
    localStorage.getItem("guru-reminders") || "[]"
);

function saveReminders() {
    localStorage.setItem(
        "guru-reminders",
        JSON.stringify(reminders)
    );
}

function renderReminders() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "My Reminders";

    const description = document.createElement("p");
    description.textContent =
        "Add and manage your personal reminders.";

    const form = document.createElement("div");
    form.className = "page-box";

    const titleLabel = document.createElement("label");
    titleLabel.textContent = "Reminder Title";

    const titleInput = document.createElement("input");
    titleInput.className = "form-input";
    titleInput.type = "text";
    titleInput.placeholder = "Enter reminder title";

    const dateLabel = document.createElement("label");
    dateLabel.textContent = "Reminder Date";

    const dateInput = document.createElement("input");
    dateInput.className = "form-input";
    dateInput.type = "date";

    const addButton = document.createElement("button");
    addButton.textContent = "Add Reminder";

    const list = document.createElement("div");
    list.className = "reminder-list";

    function updateReminderList() {
        list.innerHTML = "";

        if (reminders.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No reminders added yet.";
            list.appendChild(emptyMessage);
            return;
        }

        reminders.forEach((reminder, index) => {
            const item = document.createElement("div");
            item.className = "page-box";

            const reminderTitle = document.createElement("h3");
            reminderTitle.textContent = reminder.title;

            const reminderDate = document.createElement("p");
            reminderDate.textContent = `Date: ${reminder.date}`;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                reminders.splice(index, 1);
                saveReminders();
                updateReminderList();
            });

            item.append(
                reminderTitle,
                reminderDate,
                deleteButton
            );

            list.appendChild(item);
        });
    }

    addButton.addEventListener("click", () => {
        const title = titleInput.value.trim();
        const date = dateInput.value;

        if (!title || !date) {
            alert("Please enter both reminder title and date.");
            return;
        }

        reminders.push({ title, date });

        saveReminders();

        titleInput.value = "";
        dateInput.value = "";

        updateReminderList();
    });

    form.append(
        titleLabel,
        titleInput,
        dateLabel,
        dateInput,
        addButton
    );

    pageContent.append(
        heading,
        description,
        form,
        list
    );

    updateReminderList();
}

// 16. LANGUAGE PAGE

function renderLanguage() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Language Settings";

    const description = document.createElement("p");
    description.textContent =
        "Choose your preferred application language.";

    const box = document.createElement("div");
    box.className = "page-box";

    const select = document.createElement("select");
    select.className = "form-select";

    const languages = [
        { value: "en", label: "English" },
        { value: "hi", label: "Hindi" },
        { value: "ar", label: "Arabic" }
    ];

    languages.forEach(language => {
        const option = document.createElement("option");
        option.value = language.value;
        option.textContent = language.label;
        select.appendChild(option);
    });

    select.value = localStorage.getItem("guru-language") || "en";

    const saveButton = document.createElement("button");
    saveButton.className = "action-button";
    saveButton.textContent = "Save Language";

    saveButton.addEventListener("click", () => {
    localStorage.setItem("guru-language", select.value);
    applyLanguage();

    alert(
        select.value === "hi"
            ? "Roman Hindi language save ho gayi!"
            : select.value === "ar"
                ? "Language preference saved."
                : "Language preference saved."
    );
});

    box.append(select, saveButton);
    pageContent.append(heading, description, box);
}

// 17. APPEARANCE PAGE

function renderAppearance() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Appearance Settings";

    const description = document.createElement("p");
    description.textContent =
        "Choose how your Islamic Calendar looks.";

    const box = document.createElement("div");
    box.className = "page-box";

    const lightButton = document.createElement("button");
    lightButton.textContent = "☀ Light Mode";

    const darkButton = document.createElement("button");
    darkButton.textContent = "☾ Dark Mode";

    lightButton.addEventListener("click", () => {
        setTheme("light");
    });

    darkButton.addEventListener("click", () => {
        setTheme("dark");
    });

    box.append(lightButton, darkButton);
    pageContent.append(heading, description, box);
}

// 18. SETTINGS PAGE

function renderSettings() {
    pageContent.innerHTML = `
        <h2>Application Settings</h2>
        <button onclick="showPrayerRecitations()">
    📖 Learn Namaz Recitations
      </button>

        <div class="page-box">
            <h3>Islamic Calendar — By GURU</h3>
            <p>Version 1.0</p>
            <p>A personal calendar for Hijri dates, Islamic events and reminders.</p>
        </div>

        <div class="page-box">
            <h3>Calendar Information</h3>
            <p>This application uses the Umm al-Qura Hijri calendar provided by your browser.</p>
            <p>Hijri dates may differ according to local moon sighting.</p>
        </div>

        <div class="page-box">
            <h3>Technology</h3>
            <p>HTML, CSS, JavaScript and Local Storage.</p>
        </div>

        <div class="page-box">
            <h3>Created By</h3>
            <p>GURU</p>
        </div>
    `;
    
}

// 19. DARK AND LIGHT MODE

function setTheme(theme) {
    const isDark = theme === "dark";

    document.body.classList.toggle("dark-mode", isDark);

    if (themeButton) {
        themeButton.textContent = isDark ? "☀" : "☾";
    }

    localStorage.setItem("guru-theme", theme);
}

const savedTheme = localStorage.getItem("guru-theme") || "light";

setTheme(savedTheme);

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const isDark = document.body.classList.contains("dark-mode");

        setTheme(isDark ? "light" : "dark");
    });
}

// 20. START APPLICATION


// =====================================
// BIRTHDAY REMINDER + DATE CALCULATOR
// BY GURU
// =====================================

const BIRTHDAY_STORAGE_KEY = "guru-birthdays";

let birthdays = [];

try {
    birthdays = JSON.parse(
        localStorage.getItem(BIRTHDAY_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(birthdays)) birthdays = [];
} catch (error) {
    birthdays = [];
}

// 1. NEPAL TIME

function getNepalToday() {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kathmandu",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const get = type =>
        parts.find(part => part.type === type).value;

    return {
        year: Number(get("year")),
        month: Number(get("month")),
        day: Number(get("day"))
    };
}

// 2. DATE HELPERS

function dateToNumber(year, month, day) {
    return Math.floor(
        Date.UTC(year, month - 1, day) / 86400000
    );
}

function getDateFromInput(value) {
    const parts = value.split("-").map(Number);

    return {
        year: parts[0],
        month: parts[1],
        day: parts[2]
    };
}

function formatBirthdayDate(value) {
    const date = getDateFromInput(value);

    return new Intl.DateTimeFormat("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    }).format(
        new Date(Date.UTC(
            date.year,
            date.month - 1,
            date.day
        ))
    );
}

// 3. SAVE BIRTHDAYS

function saveBirthdays() {
    localStorage.setItem(
        BIRTHDAY_STORAGE_KEY,
        JSON.stringify(birthdays)
    );
}

// 4. GET NEXT BIRTHDAY

function getNextBirthday(birthday) {
    const todayDate = getNepalToday();

    const birthDate = getDateFromInput(birthday.date);

    let year = todayDate.year;

    // February 29 birthday becomes March 1
    // in years that do not have February 29.
    let month = birthDate.month;
    let day = birthDate.day;

    if (
        month === 2 &&
        day === 29 &&
        !(
            year % 4 === 0 &&
            (year % 100 !== 0 || year % 400 === 0)
        )
    ) {
        month = 3;
        day = 1;
    }

    let nextDate = dateToNumber(year, month, day);
    const todayNumber = dateToNumber(
        todayDate.year,
        todayDate.month,
        todayDate.day
    );

    if (nextDate < todayNumber) {
        year++;

        if (
            birthDate.month === 2 &&
            birthDate.day === 29 &&
            !(
                year % 4 === 0 &&
                (year % 100 !== 0 || year % 400 === 0)
            )
        ) {
            month = 3;
            day = 1;
        } else {
            month = birthDate.month;
            day = birthDate.day;
        }

        nextDate = dateToNumber(year, month, day);
    }

    return {
        daysLeft: nextDate - todayNumber,
        isToday: nextDate === todayNumber
    };
}

// 5. DASHBOARD BIRTHDAY SECTION

function renderBirthdayDashboard() {
    if (!dashboardPage) return;

    let section = document.getElementById(
        "birthday-dashboard-section"
    );

    if (!section) {
        section = document.createElement("section");
        section.id = "birthday-dashboard-section";
        section.className = "birthday-section";

        const welcome = dashboardPage.querySelector(
            ".welcome-section"
        );

        if (welcome) {
            welcome.after(section);
        } else {
            dashboardPage.prepend(section);
        }
    }

    section.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "🎂 Birthday Reminders";

    section.appendChild(heading);

    if (birthdays.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "No birthdays added yet. Open Settings to add birthdays.";

        section.appendChild(message);
        return;
    }

    const todayBirthdays = birthdays.filter(person =>
        getNextBirthday(person).isToday
    );

    if (todayBirthdays.length > 0) {
        todayBirthdays.forEach(person => {
            const wish = document.createElement("div");
            wish.className = "birthday-wish";

            const title = document.createElement("h2");
            title.textContent = `🎉 Happy Birthday, ${person.name}!`;

            const message = document.createElement("p");
            message.textContent =
                "May Allah bless you with happiness, success and barakah.";

            const signature = document.createElement("p");
            signature.className = "guru-signature";
            signature.textContent = "— BY GURU";

            wish.append(title, message, signature);
            section.appendChild(wish);
        });

        return;
    }

    const sortedBirthdays = [...birthdays].sort((a, b) =>
        getNextBirthday(a).daysLeft -
        getNextBirthday(b).daysLeft
    );

    sortedBirthdays.forEach(person => {
        const result = getNextBirthday(person);

        const card = document.createElement("div");
        card.className = "birthday-person";

        const name = document.createElement("h3");
        name.textContent = person.name;

        const date = document.createElement("p");
        date.textContent =
            `Birthday: ${formatBirthdayDate(person.date)}`;

        const countdown = document.createElement("p");
        countdown.textContent =
            result.daysLeft === 0
                ? "Birthday is today!"
                : `${result.daysLeft} days remaining 🎂`;

        card.append(name, date, countdown);
        section.appendChild(card);
    });
}

// 6. BIRTHDAY MANAGEMENT PAGE

function setupBirthdayTools(toolPage) {
    pageContent.innerHTML = "";

    if (toolPage === "birthdays") {
        const container = document.createElement("section");
        container.id = "birthday-tools";

        container.innerHTML = `
            <div class="page-box">
                <h2>🎂 Birthday Manager</h2>
                <p>Add birthdays of your family and friends.</p>

                <div class="birthday-form">
                    <label for="birthday-name">Person's Name</label>
                    <input type="text" id="birthday-name"
                        placeholder="Enter person's name" maxlength="50">

                    <label for="birthday-date">Date of Birth</label>
                    <input type="date" id="birthday-date">

                    <button type="button" id="add-birthday">
                        + Add Birthday
                    </button>
                </div>

                <div id="birthday-list" class="birthday-list"></div>
            </div>
        `;

        pageContent.appendChild(container);

        renderBirthdayList();

        document.getElementById("add-birthday")
            .addEventListener("click", addBirthday);
    }

    if (toolPage === "datecalculator") {
        const container = document.createElement("section");

        container.innerHTML = `
            <div class="page-box">
                <h2>📅 Date Calculator</h2>
                <p>Select any date to calculate days passed or remaining.</p>

                <div class="birthday-form">
                    <label for="calculator-date">Select a Date</label>
                    <input type="date" id="calculator-date">

                    <button type="button" id="calculate-date">
                        Calculate Days
                    </button>

                    <h3 id="calculator-result">
                        Your result will appear here.
                    </h3>
                </div>
            </div>
        `;

        pageContent.appendChild(container);

        document.getElementById("calculate-date")
            .addEventListener("click", calculateSelectedDate);
    }
}


// 7. ADD BIRTHDAY

function addBirthday() {
    const nameInput = document.getElementById("birthday-name");
    const dateInput = document.getElementById("birthday-date");

    const name = nameInput.value.trim();
    const date = dateInput.value;

    if (!name || !date) {
        alert("Please enter the name and date of birth.");
        return;
    }

    const selectedDate = getDateFromInput(date);

    const validDate = new Date(Date.UTC(
        selectedDate.year,
        selectedDate.month - 1,
        selectedDate.day
    ));

    if (
        validDate.getUTCFullYear() !== selectedDate.year ||
        validDate.getUTCMonth() + 1 !== selectedDate.month ||
        validDate.getUTCDate() !== selectedDate.day
    ) {
        alert("Please select a valid date.");
        return;
    }

    birthdays.push({
        id: Date.now().toString() +
            Math.random().toString(16).slice(2),
        name,
        date
    });

    saveBirthdays();

    nameInput.value = "";
    dateInput.value = "";

    renderBirthdayList();
    renderBirthdayDashboard();

    alert("Birthday added successfully!");
}

// 8. SHOW BIRTHDAY LIST

function renderBirthdayList() {
    const list = document.getElementById("birthday-list");

    if (!list) return;

    list.innerHTML = "";

    if (birthdays.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No birthdays added yet.";
        list.appendChild(message);
        return;
    }

    birthdays.forEach(person => {
        const card = document.createElement("div");
        card.className = "birthday-person";

        const name = document.createElement("h3");
        name.textContent = person.name;

        const date = document.createElement("p");
        date.textContent =
            `Date of Birth: ${formatBirthdayDate(person.date)}`;

        const countdown = document.createElement("p");
        const result = getNextBirthday(person);

        countdown.textContent = result.isToday
            ? "🎉 Birthday is today!"
            : `${result.daysLeft} days remaining`;

        const actions = document.createElement("div");
        actions.className = "birthday-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {
            editBirthday(person.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteBirthday(person.id);
        });

        actions.append(editButton, deleteButton);

        card.append(name, date, countdown, actions);
        list.appendChild(card);
    });
}

// 9. EDIT BIRTHDAY

function editBirthday(id) {
    const person = birthdays.find(item => item.id === id);

    if (!person) return;

    const newName = prompt(
        "Enter the person's name:",
        person.name
    );

    if (newName === null) return;

    const newDate = prompt(
        "Enter date of birth (YYYY-MM-DD):",
        person.date
    );

    if (newDate === null) return;

    const datePattern = /^\d{4}-\d{2}-\d{2}$/;

    if (!datePattern.test(newDate)) {
        alert("Please enter the date in YYYY-MM-DD format.");
        return;
    }

    const parsed = getDateFromInput(newDate);

    const check = new Date(Date.UTC(
        parsed.year,
        parsed.month - 1,
        parsed.day
    ));

    if (
        check.getUTCFullYear() !== parsed.year ||
        check.getUTCMonth() + 1 !== parsed.month ||
        check.getUTCDate() !== parsed.day ||
        !newName.trim()
    ) {
        alert("Please enter valid details.");
        return;
    }

    person.name = newName.trim();
    person.date = newDate;

    saveBirthdays();
    renderBirthdayList();
    renderBirthdayDashboard();
}

// 10. DELETE BIRTHDAY

function deleteBirthday(id) {
    const confirmed = confirm(
        "Are you sure you want to delete this birthday?"
    );

    if (!confirmed) return;

    birthdays = birthdays.filter(
        person => person.id !== id
    );

    saveBirthdays();
    renderBirthdayList();
    renderBirthdayDashboard();
}

// 11. DATE CALCULATOR

function calculateSelectedDate() {
    const input = document.getElementById("calculator-date");
    const result = document.getElementById("calculator-result");

    if (!input.value) {
        result.textContent = "Please select a date first.";
        return;
    }

    const selected = getDateFromInput(input.value);
    const todayDate = getNepalToday();

    const selectedNumber = dateToNumber(
        selected.year,
        selected.month,
        selected.day
    );

    const todayNumber = dateToNumber(
        todayDate.year,
        todayDate.month,
        todayDate.day
    );

    const difference = selectedNumber - todayNumber;

    if (difference > 0) {
        result.textContent =
            `${difference} days remaining until this date.`;
    } else if (difference < 0) {
        result.textContent =
            `${Math.abs(difference)} days have passed since this date.`;
    } else {
        result.textContent = "Aaj hi! Today is the selected date. 🎉";
    }
}

// 12. INITIAL DASHBOARD UPDATE

renderBirthdayDashboard();
showPage("dashboard");
// =====================================
// ROMAN HINDI TRANSLATION SYSTEM
// BY GURU
// =====================================

const romanHindiTranslations = {
    "Dashboard": "Dashboard",
    "Your daily Islamic companion": "Aapka rozana Islamic saathi",
    "Islamic Calendar": "Islami Calendar",
    "Explore Gregorian and Hijri dates": "Gregorian aur Hijri tareekhein dekhein",
    "Islamic Events": "Islami Events",
    "Important events in the Islamic calendar": "Islamic calendar ke aham events",
    "Reminders": "Reminders",
    "Manage your personal reminders": "Apni personal reminders manage karein",
    "Birthday Reminder": "Janamdin Reminder",
    "Manage birthdays of family and friends": "Family aur doston ke janamdin manage karein",
    "Date Calculator": "Tareekh Calculator",
    "Calculate days between today and any date": "Aaj aur kisi bhi tareekh ke beech din ginein",
    "Favourites": "Pasandeeda",
    "Your saved Islamic events": "Aapke save kiye hue Islamic events",
    "Language": "Bhasa",
    "Choose your preferred language": "Apni pasand ki Bhasa chunein",
    "Appearance": "Dikhawat",
    "Customize your calendar theme": "Calendar ki theme badlein",
    "Settings": "Settings",
    "Application information and preferences": "Application ki jaankari aur preferences",

    "All Islamic Events": "Tamam Islamic Events",
    "Explore important dates and occasions in the Hijri calendar.": "Hijri calendar ki aham tareekhein aur mauke dekhein.",
    "View Details": "Details Dekhein",
    "Hijri Date:": "Hijri Tareekh:",
    "Favourite": "Pasandeeda",
    "★ Favourite": "★ Pasandeeda",
    "☆ Favourite": "☆ Pasandeeda",
    "← Back to Events": "← Events par Wapas",
    "Importance": "Ahmiyat",
    "Good Deeds": "Nek Kaam",
    "★ Remove from Favourites": "★ Pasandeeda se Hatayein",
    "☆ Add to Favourites": "☆ Pasandeeda mein Jodein",
    "Your Favourite Events": "Aapke Pasandeeda Events",
    "You have not added any favourite events yet.": "Aapne abhi tak koi event pasandeeda mein nahi joda hai.",

    "Monthly Calendar": "Mahine ka Calendar",
    "← Previous": "← Pichhla",
    "Next →": "Agla →",
    "Today": "Aaj",
    "Date Information": "Tareekh ki Jaankari",
    "Select a date to see its information.": "Jaankari dekhne ke liye tareekh chunein.",
    "Selected Date Information": "Chuni Hui Tareekh ki Jaankari",
    "Gregorian Date:": "Gregorian Tareekh:",
    "Day:": "Din:",
    "Hijri Date:": "Hijri Tareekh:",
    "☪ Islamic Event": "☪ Islamic Event",
    "No event from the current event list matches this date.": "Is tareekh par event list mein koi event nahi hai.",
    "Sun": "Ravi",
    "Mon": "Som",
    "Tue": "Mangal",
    "Wed": "Budh",
    "Thu": "Guru",
    "Fri": "Shukr",
    "Sat": "Shani",

    "My Reminders": "Meri Reminders",
    "Add and manage your personal reminders.": "Apni personal reminders jodein aur manage karein.",
    "Reminder Title": "Reminder ka Naam",
    "Enter reminder title": "Reminder ka naam likhein",
    "Reminder Date": "Reminder ki Tareekh",
    "Add Reminder": "Reminder Jodein",
    "No reminders added yet.": "Abhi tak koi reminder nahi joda gaya.",
    "Date:": "Tareekh:",
    "Delete": "Delete Karein",
    "Please enter both reminder title and date.": "Reminder ka naam aur tareekh dono likhein.",

    "Language Settings": "Zubaan ki Settings",
    "Choose your preferred application language.": "Application ke liye apni pasand ki zubaan chunein.",
    "English": "English",
    "Hindi": "Roman Hindi",
    "Arabic": "Arabic",
    "Save Language": "Bhasa Save Karein",
    "Language preference saved.": "Bhasa ki setting save ho gayi.",
    "Roman Hindi language save ho gayi!": "Roman Hindi bhasa save ho gayi!",

    "Appearance Settings": "Dikhawat ki Settings",
    "Choose how your Islamic Calendar looks.": "Apne Islamic Calendar ki dikhawat chunein.",
    "☀ Light Mode": "☀ Light Mode",
    "☾ Dark Mode": "☾ Dark Mode",

    "Application Settings": "Application ki Settings",
    "Version 1.0": "Version 1.0",
    "A personal calendar for Hijri dates, Islamic events and reminders.": "Hijri tareekhon, Islamic events aur reminders ke liye personal calendar.",
    "Calendar Information": "Calendar ki Jaankari",
    "This application uses the Umm al-Qura Hijri calendar provided by your browser.": "Yeh application browser ke Umm al-Qura Hijri calendar ka istemal karti hai.",
    "Hijri dates may differ according to local moon sighting.": "Hijri tareekhein local chand dekhne ke mutabiq alag ho sakti hain.",
    "Technology": "Technology",
    "HTML, CSS, JavaScript and Local Storage.": "HTML, CSS, JavaScript aur Local Storage.",
    "Created By": "Banaya Gaya",

    "🎂 Birthday Reminders": "🎂 Janamdin ki Yaad-dihani",
    "No birthdays added yet. Open Settings to add birthdays.": "Abhi koi janamdin nahi joda gaya. Janamdin jodne ke liye Birthday Reminder kholein.",
    "Birthday Manager": "Janamdin Manager",
    "Add birthdays of your family and friends.": "Apne family aur doston ke janamdin jodein.",
    "Person's Name": "Naam",
    "Enter person's name": "Naam likhein",
    "Date of Birth": "Paidaish ki Tareekh",
    "+ Add Birthday": "+ Janamdin Jodein",
    "No birthdays added yet.": "Abhi tak koi janamdin nahi joda gaya.",
    "Edit": "Badlein",
    "Please enter the name and date of birth.": "Naam aur paidaish ki tareekh likhein.",
    "Please select a valid date.": "Sahi tareekh chunein.",
    "Birthday added successfully!": "Janamdin kamyabi se jod diya gaya!",
    "Enter the person's name:": "Is shakhs ka naam likhein:",
    "Enter date of birth (YYYY-MM-DD):": "Paidaish ki tareekh likhein (YYYY-MM-DD):",
    "Please enter the date in YYYY-MM-DD format.": "Tareekh YYYY-MM-DD format mein likhein.",
    "Please enter valid details.": "Sahi jaankari likhein.",
    "Are you sure you want to delete this birthday?": "Kya aap waqai yeh janamdin delete karna chahte hain?",
    "🎉 Birthday is today!": "🎉 Aaj janamdin hai!",
    "Your result will appear here.": "Aapka result yahan dikhega.",

    "Select any date to calculate days passed or remaining.": "Guzre hue ya baaki din jaanne ke liye koi bhi tareekh chunein.",
    "Select a Date": "Tareekh Chunein",
    "Calculate Days": "Din Ginein",
    "Please select a date first.": "Pehle koi tareekh chunein.",
    "Aaj hi! Today is the selected date. 🎉": "Aaj hi! Chuni hui tareekh aaj ki hai. 🎉",

    "May Allah bless you with happiness, success and barakah.": "Allah aapko khushiyan, kamyabi aur barkat ata farmaye.",
    "— BY GURU": "— GURU KI TARAF SE",
    "Unavailable": "Maujood Nahi",
    "Hijri date not supported": "Hijri tareekh support nahi karti"
};

const englishToRomanHindi = Object.fromEntries(
    Object.entries(romanHindiTranslations).map(
        ([english, hindi]) => [hindi, english]
    )
);

function translateText(value, language) {
    const trimmed = value.trim();

    if (!trimmed) return value;

    let translated = trimmed;

    if (language === "hi") {
        translated = romanHindiTranslations[trimmed] || trimmed;

        // Dynamic birthday greetings
        translated = translated.replace(
            /^🎉 Happy Birthday, (.+)!$/,
            "🎉 Janamdin Mubarak, $1!"
        );

        // Dynamic birthday countdown
        translated = translated.replace(
            /^(\d+) days remaining 🎂$/,
            "$1 din baaki hain 🎂"
        );

        translated = translated.replace(
            /^(\d+) days remaining$/,
            "$1 din baaki hain"
        );

        translated = translated.replace(
            /^(\d+) days have passed since this date\\.$/,
            "Is tareekh ko guzre $1 din ho gaye."
        );

        translated = translated.replace(
            /^(\d+) days remaining until this date\\.$/,
            "Is tareekh tak $1 din baaki hain."
        );

        translated = translated.replace(
            /^Birthday: (.+)$/,
            "Janamdin: $1"
        );

        translated = translated.replace(
            /^Date of Birth: (.+)$/,
            "Paidaish ki Tareekh: $1"
        );

        translated = translated.replace(
            /^Hijri Year (.+)$/,
            "Hijri Saal $1"
        );
    }

    if (language === "en") {
        translated = englishToRomanHindi[trimmed] || trimmed;

        translated = translated.replace(
            /^🎉 Janamdin Mubarak, (.+)!$/,
            "🎉 Happy Birthday, $1!"
        );

        translated = translated.replace(
            /^(\d+) din baaki hain 🎂$/,
            "$1 days remaining 🎂"
        );

        translated = translated.replace(
            /^(\d+) din baaki hain$/,
            "$1 days remaining"
        );

        translated = translated.replace(
            /^Is tareekh ko guzre (\d+) din ho gaye\\.$/,
            "$1 days have passed since this date."
        );

        translated = translated.replace(
            /^Is tareekh tak (\d+) din baaki hain\\.$/,
            "$1 days remaining until this date."
        );

        translated = translated.replace(
            /^Janamdin: (.+)$/,
            "Birthday: $1"
        );

        translated = translated.replace(
            /^Paidaish ki Tareekh: (.+)$/,
            "Date of Birth: $1"
        );

        translated = translated.replace(
            /^Hijri Saal (.+)$/,
            "Hijri Year $1"
        );
    }

    return value.replace(trimmed, translated);
}

function applyLanguage() {
    const language = localStorage.getItem("guru-language") || "en";

    // Arabic translation abhi add nahi ki gayi hai.
    // Arabic select karne par English text hi rahega.
    const activeLanguage = language === "hi" ? "hi" : "en";

    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT
    );

    let node;

    while (node = walker.nextNode()) {
        const parent = node.parentElement;

        if (!parent) continue;

        if (
            ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)
        ) {
            continue;
        }

       const originalText = node.textContent;

const translatedText = translateText(
    originalText,
    activeLanguage
);

if (translatedText !== originalText) {
    node.textContent = translatedText;
}
    }

    // Input placeholders aur tooltips translate karein
    document.querySelectorAll(
        "input, button, select, textarea, [title]"
    ).forEach(element => {
        ["placeholder", "title"].forEach(attribute => {
            if (element.hasAttribute(attribute)) {
                element.setAttribute(
                    attribute,
                    translateText(
                        element.getAttribute(attribute),
                        activeLanguage
                    )
                );
            }
        });
    });
}

// Page load hone par saved language apply karein
applyLanguage();

// Naye dynamically created content ko bhi translate karein
const languageObserver = new MutationObserver(() => {
    applyLanguage();
});

languageObserver.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
});

/* =====================================
   NAMAZ GUIDE — BY GURU
   Hanafi learning guide
===================================== */

// 1. NAMAZ GUIDE MAIN PAGE

function renderNamazGuide() {
    const content = document.getElementById("page-content");

    content.innerHTML = `
        <div class="namaz-guide">
            <div class="namaz-hero">
                <h2>🕌 Namaz Guide</h2>
                <p>Learn how to perform Namaz step by step with easy-to-follow guidance.</p>
            </div>

            <div class="namaz-categories">

                <div class="namaz-category">
                    <h3>🕋 Five Daily Namaz</h3>
                    <p>Fajr, Zuhr, Asar, Maghrib and Isha.</p>
                    <button onclick="showNamazCategory('daily')">Explore Namaz</button>
                </div>

                <div class="namaz-category">
                    <h3>🤲 Wuzu & Ghusl</h3>
                    <p>Learn the steps of purification.</p>
                    <button onclick="showNamazCategory('purification')">Learn More</button>
                </div>

                <div class="namaz-category">
                    <h3>📿 Duas & Azkar</h3>
                    <p>Daily duas and Islamic remembrance.</p>
                    <button onclick="showNamazCategory('duas')">Explore Duas</button>
                </div>

                <div class="namaz-category">
                    <h3>💚 Durood Sharif</h3>
                    <p>Different forms of Durood.</p>
                    <button onclick="showNamazCategory('durood')">Read Durood</button>
                </div>

                <div class="namaz-category">
                    <h3>🌙 Istighfar & Tauba</h3>
                    <p>Learn about seeking forgiveness.</p>
                    <button onclick="showNamazCategory('istighfar')">Explore</button>
                </div>

                <div class="namaz-category">
                    <h3>📖 Quranic Duas</h3>
                    <p>Important supplications from the Quran.</p>
                    <button onclick="showNamazCategory('quran')">Read Duas</button>
                </div>

                <div class="namaz-category">
                    <h3>✨ Tasbeeh & Zikr</h3>
                    <p>Learn daily Tasbeeh and Zikr.</p>
                    <button onclick="showNamazCategory('zikr')">Explore</button>
                </div>

                <div class="namaz-category">
                    <h3>99 Names of Allah</h3>
                    <p>Learn the beautiful names of Allah.</p>
                    <button onclick="showNamazCategory('names')">Explore Names</button>
                </div>

                <div class="namaz-category">
                    <h3>☀️ Islamic Daily Routine</h3>
                    <p>Build a daily routine with Islamic practices.</p>
                    <button onclick="showNamazCategory('routine')">View Routine</button>
                </div>

                <div class="namaz-category">
                    <h3>📖 Namaz Recitations</h3>
                    <p>Learn Sana, Taawwudh, Tasmiyah and Surah Fatiha.</p>
                    <button onclick="showPrayerRecitations()">Learn Recitations</button>
                </div>

            </div>
        </div>
    `;
}


// 2. FIVE DAILY NAMAZ DATA

const prayerDetails = {
    fajr: {
        name: "Fajr",
        rakats: "2 Sunnah Muakkadah + 2 Farz"
    },

    zuhr: {
        name: "Zuhr",
        rakats: "4 Sunnah Muakkadah + 4 Farz + 2 Sunnah Muakkadah + 2 Nafl"
    },

    asr: {
        name: "Asr",
        rakats: "4 Sunnah Ghair Muakkadah + 4 Farz"
    },

    maghrib: {
        name: "Maghrib",
        rakats: "3 Farz + 2 Sunnah Muakkadah"
    },

    isha: {
        name: "Isha",
        rakats: "4 Sunnah Ghair Muakkadah + 4 Farz + 2 Sunnah Muakkadah + 2 Nafl + 3 Witr Wajib + 2 Nafl"
    }
};

let selectedPrayer = "fajr";
let selectedPrayerLanguage = "en";


// 3. NAMAZ LANGUAGE DATA

const prayerLanguages = {
    en: {
        title: "How to Perform Namaz",
        niyat: "Intention (Niyyah)",
        niyatText: "Make the intention in your heart for the prayer you are performing.",
        takbeer: "Takbeer-e-Tahrima",
        takbeerText: "Say Allahu Akbar to begin the prayer.",
        qiyam: "Qiyam",
        qiyamText: "Stand and recite Sana, Taawwudh, Tasmiyah, Surah Fatiha and another Surah.",
        ruku: "Ruku",
        rukuText: "Bow and recite Subhana Rabbiyal Azeem.",
        qaumah: "Qaumah",
        qaumahText: "Stand straight after Ruku.",
        sajdah: "Sajdah",
        sajdahText: "Perform two prostrations and recite Subhana Rabbiyal A'la.",
        qaadah: "Qa'dah and Salam",
        qaadahText: "In the final sitting, recite Attahiyyat, Durood and Dua, then perform Salam."
    },

    hi: {
        title: "Namaz Padhne Ka Tarika",
        niyat: "Niyat",
        niyatText: "Dil mein jis namaz ko padhna hai uski niyat karein.",
        takbeer: "Takbeer-e-Tahrima",
        takbeerText: "Allahu Akbar kehkar namaz shuru karein.",
        qiyam: "Qiyam",
        qiyamText: "Khade hokar Sana, Taawwudh, Tasmiyah, Surah Fatiha aur ek doosri Surah padhein.",
        ruku: "Ruku",
        rukuText: "Ruku karein aur Subhana Rabbiyal Azeem padhein.",
        qaumah: "Qaumah",
        qaumahText: "Ruku se seedhe khade ho jayein.",
        sajdah: "Sajdah",
        sajdahText: "Do Sajdah karein aur Subhana Rabbiyal A'la padhein.",
        qaadah: "Qa'dah aur Salam",
        qaadahText: "Aakhri baithak mein Attahiyyat, Durood aur Dua padhein, phir Salam pherein."
    },

    ur: {
        title: "نماز پڑھنے کا طریقہ",
        niyat: "نیت",
        niyatText: "دل میں نماز ادا کرنے کی نیت کریں۔",
        takbeer: "تکبیر تحریمہ",
        takbeerText: "اللہ اکبر کہہ کر نماز شروع کریں۔",
        qiyam: "قیام",
        qiyamText: "کھڑے ہو کر ثنا، تعوذ، تسمیہ، سورۃ فاتحہ اور دوسری سورت پڑھیں۔",
        ruku: "رکوع",
        rukuText: "رکوع کریں اور سبحان ربی العظیم پڑھیں۔",
        qaumah: "قومہ",
        qaumahText: "رکوع سے سیدھے کھڑے ہو جائیں۔",
        sajdah: "سجدہ",
        sajdahText: "دو سجدے کریں اور سبحان ربی الاعلیٰ پڑھیں۔",
        qaadah: "قعدہ اور سلام",
        qaadahText: "آخری قعدے میں التحیات، درود اور دعا پڑھیں، پھر سلام پھیریں۔"
    },

    ar: {
        title: "كيفية أداء الصلاة",
        niyat: "النية",
        niyatText: "انوِ الصلاة بقلبك.",
        takbeer: "تكبيرة الإحرام",
        takbeerText: "ابدأ الصلاة بقول الله أكبر.",
        qiyam: "القيام",
        qiyamText: "اقرأ الثناء والتعوذ والتسمية وسورة الفاتحة وسورة أخرى.",
        ruku: "الركوع",
        rukuText: "اركع وقل سبحان ربي العظيم.",
        qaumah: "القومة",
        qaumahText: "اعتدل قائماً بعد الركوع.",
        sajdah: "السجود",
        sajdahText: "اسجد سجدتين وقل سبحان ربي الأعلى.",
        qaadah: "القعدة والسلام",
        qaadahText: "اقرأ التحيات والصلاة الإبراهيمية والدعاء ثم سلّم."
    }
};


// 4. NIYAT AND TAKBEER DETAILS

const prayerBasics = {
    niyat: {
        title: {
            en: "Intention (Niyyah)",
            hi: "Niyat",
            ur: "نیت",
            ar: "النية"
        },

        arabic: "النِّيَّةُ مَحَلُّهَا الْقَلْبُ",
        roman: "Niyat dil ka irada hai.",

        meaning: {
            en: "Intention is in the heart.",
            hi: "Niyat dil ka irada hota hai.",
            ur: "نیت دل کا ارادہ ہے۔"
        },

        note: {
            en: "No fixed Arabic sentence is obligatory for Niyyah. Make the intention in your heart.",
            hi: "Niyat ke liye koi khaas Arabic jumla zaroori nahi. Dil mein namaz ka irada karein.",
            ur: "نیت کے لیے کوئی خاص عربی جملہ ضروری نہیں۔ دل میں نماز کا ارادہ کریں۔",
            ar: "النية تكون في القلب ولا يلزم لها لفظ معين."
        }
    },

    takbeer: {
        title: {
            en: "Takbeer-e-Tahrima",
            hi: "Takbeer-e-Tahrima",
            ur: "تکبیر تحریمہ",
            ar: "تكبيرة الإحرام"
        },

        arabic: "اللَّهُ أَكْبَرُ",
        roman: "Allahu Akbar",

        meaning: {
            en: "Allah is the Greatest.",
            hi: "Allah sabse bada hai.",
            ur: "اللہ سب سے بڑا ہے۔"
        },

        note: {
            en: "Say Allahu Akbar to begin the prayer.",
            hi: "Allahu Akbar kehkar namaz shuru karein.",
            ur: "اللہ اکبر کہہ کر نماز شروع کریں۔",
            ar: "ابدأ الصلاة بقول الله أكبر."
        }
    }
};


// 5. NAMAZ GUIDE — ALL OTHER CATEGORIES

const islamicGuideData = {

    purification: {
        title: "🤲 Wuzu & Ghusl",
        intro: "Paaki aur taharat ke zaroori tareeqe.",
        sections: [
            {
                title: "Wuzu ka Tarika",
                items: [
                    "Dil mein wuzu ki niyat karein.",
                    "Bismillah padhein.",
                    "Dono haath kalai tak teen baar dhoyein.",
                    "Teen baar kulli karein.",
                    "Naak mein paani daal kar saaf karein.",
                    "Chehra teen baar dhoyein.",
                    "Dono haath kohniyon samet teen baar dhoyein.",
                    "Geelay haath se sar ka masah karein.",
                    "Kaanon ka masah karein.",
                    "Dono paon takhnon samet teen baar dhoyein."
                ]
            },
            {
                title: "Wuzu ke Farz (Hanafi)",
                items: [
                    "Poora chehra ek baar dhona.",
                    "Dono haath kohniyon samet ek baar dhona.",
                    "Sar ke chauthai hisse ka masah karna.",
                    "Dono paon takhnon samet ek baar dhona."
                ]
            },
            {
                title: "Wuzu ke Baad ki Dua",
                arabic: "أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ",
                roman: "Ash-hadu alla ilaha illallahu wahdahu la shareeka lahu wa ash-hadu anna Muhammadan abduhu wa rasooluhu.",
                meaning: "Main gawahi deta hoon ke Allah ke siwa koi mabood nahi, Woh akela hai, uska koi shareek nahi. Aur Muhammad ﷺ Allah ke bande aur Rasool hain."
            },
            {
                title: "Ghusl ka Tarika (Hanafi)",
                items: [
                    "Dil mein paaki hasil karne ki niyat karein.",
                    "Dono haath dhoyein.",
                    "Jism par lagi hui napaaki saaf karein.",
                    "Namaz ke wuzu ki tarah wuzu karein.",
                    "Poore badan par paani bahayein.",
                    "Sar aur baalon ki jaron tak paani pahunchayein.",
                    "Pehle daayein aur phir baayein taraf paani bahayein.",
                    "Yaqeen karein ke badan ka koi hissa sookha na rahe."
                ]
            },
            {
                title: "Ghusl ke 3 Farz (Hanafi)",
                items: [
                    "Munh mein paani pahunchana aur kulli karna.",
                    "Naak ke andar naram hissa tak paani pahunchana.",
                    "Poore badan par paani bahana."
                ]
            }
        ]
    },

    duas: {
        title: "📿 Duas & Azkar",
        intro: "Rozmarra zindagi ki kuch zaroori Duas.",
        sections: [
            {
                title: "Subah Uthne ki Dua",
                arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
                roman: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushoor.",
                meaning: "Tamam tareef Allah ke liye hai jisne humein maut jaisi neend ke baad zindagi di aur usi ki taraf lautna hai.",
                reference: "Sahih al-Bukhari 6312"
            },
            {
                title: "Sone ki Dua",
                arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
                roman: "Bismika Allahumma amootu wa ahya.",
                meaning: "Aye Allah! Tere naam ke saath main sota hoon aur jaagta hoon.",
                reference: "Sahih al-Bukhari 6324"
            },
            {
                title: "Khana Shuru Karne ki Dua",
                arabic: "بِسْمِ اللَّهِ",
                roman: "Bismillah.",
                meaning: "Allah ke naam se.",
                reference: "Sahih al-Bukhari 5376"
            },
            {
                title: "Khana Khatam Karne ki Dua",
                arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
                roman: "Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",
                meaning: "Tamam tareef Allah ke liye hai jisne mujhe ye khana diya aur meri kisi taqat ke baghair mujhe rizq ata kiya.",
                reference: "Jami at-Tirmidhi 3458"
            },
            {
                title: "Ghar se Nikalne ki Dua",
                arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
                roman: "Bismillahi tawakkaltu alallah wa la hawla wa la quwwata illa billah.",
                meaning: "Allah ke naam se, maine Allah par bharosa kiya. Allah ke siwa na koi taqat hai aur na quwwat.",
                reference: "Sunan Abi Dawud 5095"
            },
            {
                title: "Masjid Mein Dakhil Hone ki Dua",
                arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
                roman: "Allahummaftah li abwaba rahmatik.",
                meaning: "Aye Allah! Mere liye apni rehmat ke darwaze khol de.",
                reference: "Sahih Muslim 713"
            },
            {
                title: "Masjid se Nikalne ki Dua",
                arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
                roman: "Allahumma inni as'aluka min fadlik.",
                meaning: "Aye Allah! Main Tujhse Tera fazl maangta hoon.",
                reference: "Sahih Muslim 713"
            },
            {
                title: "Chheenk Aane par",
                arabic: "الْحَمْدُ لِلَّهِ",
                roman: "Alhamdulillah.",
                meaning: "Sab tareef Allah ke liye hai.",
                reference: "Sahih al-Bukhari 6224"
            }
        ]
    },

    durood: {
        title: "💚 Durood Sharif",
        intro: "Nabi Muhammad ﷺ par durood bhejne ke mashhoor alfaaz.",
        sections: [
            {
                title: "Durood-e-Ibrahimi",
                arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ اللَّهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
                roman: "Allahumma salli ala Muhammadin wa ala aali Muhammad, kama sallayta ala Ibrahima wa ala aali Ibrahim, innaka Hameedum Majeed. Allahumma barik ala Muhammadin wa ala aali Muhammad, kama barakta ala Ibrahima wa ala aali Ibrahim, innaka Hameedum Majeed.",
                meaning: "Aye Allah! Muhammad ﷺ aur unki aal par rehmat nazil farma, jaise Tune Ibrahim aur unki aal par rehmat nazil farmayi. Beshak Tu tareef ke laiq aur buzurgi wala hai.",
                reference: "Sahih al-Bukhari 3370"
            },
            {
                title: "Mukhtasar Durood",
                arabic: "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
                roman: "Sallallahu alayhi wa sallam.",
                meaning: "Allah un par rehmat aur salam nazil farmaye."
            }
        ]
    },

    istighfar: {
        title: "🌙 Istighfar & Tauba",
        intro: "Allah se maghfirat maangne aur tauba karne ki Duas.",
        sections: [
            {
                title: "Astaghfirullah",
                arabic: "أَسْتَغْفِرُ اللَّهَ",
                roman: "Astaghfirullah.",
                meaning: "Main Allah se maghfirat maangta hoon."
            },
            {
                title: "Sayyidul Istighfar",
                arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
                roman: "Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana abduka, wa ana ala ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bini'matika alayya wa abu'u bidhanbi, faghfir li fa innahu la yaghfirudh-dhunuba illa anta.",
                meaning: "Aye Allah! Tu mera Rab hai. Tere siwa koi mabood nahi. Tune mujhe paida kiya aur main Tera banda hoon. Main apni taqat ke mutabiq Tere ahd par qayam hoon. Apne kiye ke shar se Teri panah maangta hoon. Apne gunah ka iqraar karta hoon, mujhe maaf farma. Tere siwa koi gunah maaf nahi kar sakta.",
                reference: "Sahih al-Bukhari 6306"
            },
            {
                title: "Tauba ki Bunyadi Baatein",
                items: [
                    "Gunah ko chhod dena.",
                    "Apne gunah par dil se nadamat karna.",
                    "Dobara gunah na karne ka pakka irada karna.",
                    "Agar kisi insaan ka haq maara ho to uska haq wapas karna ya maafi maangna."
                ]
            }
        ]
    },

    quran: {
        title: "📖 Quranic Duas",
        intro: "Quran Majeed mein aane wali kuch khoobsurat Duas.",
        sections: [
            {
                title: "Duniya aur Aakhirat ki Bhalai",
                arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
                roman: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.",
                meaning: "Aye hamare Rab! Humein duniya mein bhalai de, aakhirat mein bhi bhalai de aur humein aag ke azaab se bacha.",
                reference: "Surah Al-Baqarah 2:201"
            },
            {
                title: "Ilm mein Izafa ki Dua",
                arabic: "رَبِّ زِدْنِي عِلْمًا",
                roman: "Rabbi zidni ilma.",
                meaning: "Aye mere Rab! Mere ilm mein izafa farma.",
                reference: "Surah Taha 20:114"
            },
            {
                title: "Mushkil Aasaan Hone ki Dua",
                arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
                roman: "Rabbishrah li sadri wa yassir li amri.",
                meaning: "Aye mere Rab! Mera seena khol de aur mera kaam aasaan farma.",
                reference: "Surah Taha 20:25-26"
            },
            {
                title: "Walidain ke Liye Dua",
                arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
                roman: "Rabbirhamhuma kama rabbayani sagheera.",
                meaning: "Aye mere Rab! Mere walidain par reham farma, jaise unhone bachpan mein mujhe paala.",
                reference: "Surah Al-Isra 17:24"
            },
            {
                title: "Hidayat ke Liye Dua",
                arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
                roman: "Ihdinas-siratal-mustaqeem.",
                meaning: "Humein seedha raasta dikha.",
                reference: "Surah Al-Fatiha 1:6"
            }
        ]
    },

    zikr: {
        title: "✨ Tasbeeh & Zikr",
        intro: "Allah ko yaad karne ke kuch masnoon alfaaz.",
        sections: [
            {
                title: "SubhanAllah",
                arabic: "سُبْحَانَ اللَّهِ",
                roman: "SubhanAllah.",
                meaning: "Allah har kami aur aib se paak hai."
            },
            {
                title: "Alhamdulillah",
                arabic: "الْحَمْدُ لِلَّهِ",
                roman: "Alhamdulillah.",
                meaning: "Tamam tareef Allah ke liye hai."
            },
            {
                title: "Allahu Akbar",
                arabic: "اللَّهُ أَكْبَرُ",
                roman: "Allahu Akbar.",
                meaning: "Allah sabse bada hai."
            },
            {
                title: "La ilaha illallah",
                arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
                roman: "La ilaha illallah.",
                meaning: "Allah ke siwa koi ibadat ke laiq nahi."
            },
            {
                title: "Tasbeeh after Farz Salah",
                items: [
                    "SubhanAllah — 33 baar.",
                    "Alhamdulillah — 33 baar.",
                    "Allahu Akbar — 34 baar."
                ],
                note: "Ye 33, 33 aur 34 wala zikr Sahih Muslim 597 mein aaya hai. Dusre sahih tareeqe bhi riwayat mein milte hain."
            },
            {
                title: "La hawla wa la quwwata illa billah",
                arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
                roman: "La hawla wa la quwwata illa billah.",
                meaning: "Allah ki madad ke baghair na koi taqat hai aur na quwwat."
            }
        ]
    },

    names: {
        title: "99 Names of Allah",
        intro: "Allah Ta'ala ke Asma-ul-Husna aur unke meanings.",
        sections: [
            {
                title: "Asma-ul-Husna",
                names: [
                    ["الرَّحْمَٰنُ", "Ar-Rahman", "Nihayat Meherban"],
                    ["الرَّحِيمُ", "Ar-Raheem", "Baar Baar Reham Karne Wala"],
                    ["الْمَلِكُ", "Al-Malik", "Asal Badshah"],
                    ["الْقُدُّوسُ", "Al-Quddus", "Nihayat Paak"],
                    ["السَّلَامُ", "As-Salam", "Salamati Dene Wala"],
                    ["الْمُؤْمِنُ", "Al-Mumin", "Aman Dene Wala"],
                    ["الْمُهَيْمِنُ", "Al-Muhaymin", "Nigrani Karne Wala"],
                    ["الْعَزِيزُ", "Al-Aziz", "Zabardast Ghalib"],
                    ["الْجَبَّارُ", "Al-Jabbar", "Sab Par Ghalib"],
                    ["الْمُتَكَبِّرُ", "Al-Mutakabbir", "Buzurgi Wala"],
                    ["الْخَالِقُ", "Al-Khaliq", "Paida Karne Wala"],
                    ["الْبَارِئُ", "Al-Bari", "Wujood Dene Wala"],
                    ["الْمُصَوِّرُ", "Al-Musawwir", "Soorat Banane Wala"],
                    ["الْغَفَّارُ", "Al-Ghaffar", "Bahut Maaf Karne Wala"],
                    ["الْقَهَّارُ", "Al-Qahhar", "Sab Par Ghalib"],
                    ["الْوَهَّابُ", "Al-Wahhab", "Bahut Ata Karne Wala"],
                    ["الرَّزَّاقُ", "Ar-Razzaq", "Rizq Dene Wala"],
                    ["الْفَتَّاحُ", "Al-Fattah", "Darwaze Kholne Wala"],
                    ["الْعَلِيمُ", "Al-Alim", "Sab Kuch Jaanne Wala"],
                    ["الْقَابِضُ", "Al-Qabid", "Tang Karne Wala"],
                    ["الْبَاسِطُ", "Al-Basit", "Kushadgi Dene Wala"],
                    ["الْخَافِضُ", "Al-Khafid", "Past Karne Wala"],
                    ["الرَّافِعُ", "Ar-Rafi", "Buland Karne Wala"],
                    ["الْمُعِزُّ", "Al-Muizz", "Izzat Dene Wala"],
                    ["الْمُذِلُّ", "Al-Mudhill", "Zillat Dene Wala"],
                    ["السَّمِيعُ", "As-Sami", "Sab Sunne Wala"],
                    ["الْبَصِيرُ", "Al-Basir", "Sab Dekhne Wala"],
                    ["الْحَكَمُ", "Al-Hakam", "Faisla Karne Wala"],
                    ["الْعَدْلُ", "Al-Adl", "Insaf Karne Wala"],
                    ["اللَّطِيفُ", "Al-Latif", "Bareek Been aur Meherban"],
                    ["الْخَبِيرُ", "Al-Khabir", "Har Baat se Khabardar"],
                    ["الْحَلِيمُ", "Al-Halim", "Bardasht Karne Wala"],
                    ["الْعَظِيمُ", "Al-Azim", "Azmat Wala"],
                    ["الْغَفُورُ", "Al-Ghafur", "Bakhshne Wala"],
                    ["الشَّكُورُ", "Ash-Shakur", "Qadr Karne Wala"],
                    ["الْعَلِيُّ", "Al-Ali", "Buland Martabe Wala"],
                    ["الْكَبِيرُ", "Al-Kabir", "Sabse Bada"],
                    ["الْحَفِيظُ", "Al-Hafiz", "Hifazat Karne Wala"],
                    ["الْمُقِيتُ", "Al-Muqit", "Rizq aur Quwwat Dene Wala"],
                    ["الْحَسِيبُ", "Al-Hasib", "Hisab Lene Wala"],
                    ["الْجَلِيلُ", "Al-Jalil", "Jalal Wala"],
                    ["الْكَرِيمُ", "Al-Karim", "Karam Karne Wala"],
                    ["الرَّقِيبُ", "Ar-Raqib", "Nigran"],
                    ["الْمُجِيبُ", "Al-Mujib", "Dua Qubool Karne Wala"],
                    ["الْوَاسِعُ", "Al-Wasi", "Wus'at Wala"],
                    ["الْحَكِيمُ", "Al-Hakim", "Hikmat Wala"],
                    ["الْوَدُودُ", "Al-Wadud", "Mohabbat Karne Wala"],
                    ["الْمَجِيدُ", "Al-Majid", "Buzurgi Wala"],
                    ["الْبَاعِثُ", "Al-Baith", "Dobara Uthane Wala"],
                    ["الشَّهِيدُ", "Ash-Shahid", "Gawah"],
                    ["الْحَقُّ", "Al-Haqq", "Haqeeqi Haq"],
                    ["الْوَكِيلُ", "Al-Wakil", "Kaarsaaz"],
                    ["الْقَوِيُّ", "Al-Qawiyy", "Bahut Taqatwar"],
                    ["الْمَتِينُ", "Al-Matin", "Mazboot"],
                    ["الْوَلِيُّ", "Al-Waliyy", "Hami aur Dost"],
                    ["الْحَمِيدُ", "Al-Hamid", "Tareef ke Laaiq"],
                    ["الْمُحْصِي", "Al-Muhsi", "Shumar Karne Wala"],
                    ["الْمُبْدِئُ", "Al-Mubdi", "Pehli Baar Paida Karne Wala"],
                    ["الْمُعِيدُ", "Al-Muid", "Dobara Paida Karne Wala"],
                    ["الْمُحْيِي", "Al-Muhyi", "Zindagi Dene Wala"],
                    ["الْمُمِيتُ", "Al-Mumit", "Maut Dene Wala"],
                    ["الْحَيُّ", "Al-Hayy", "Hamesha Zinda"],
                    ["الْقَيُّومُ", "Al-Qayyum", "Sabko Qayam Rakhne Wala"],
                    ["الْوَاجِدُ", "Al-Wajid", "Paane Wala"],
                    ["الْمَاجِدُ", "Al-Majid", "Buzurgi Wala"],
                    ["الْوَاحِدُ", "Al-Wahid", "Ek"],
                    ["الصَّمَدُ", "As-Samad", "Be-Niyaz"],
                    ["الْقَادِرُ", "Al-Qadir", "Qudrat Wala"],
                    ["الْمُقْتَدِرُ", "Al-Muqtadir", "Poori Qudrat Wala"],
                    ["الْمُقَدِّمُ", "Al-Muqaddim", "Aage Karne Wala"],
                    ["الْمُؤَخِّرُ", "Al-Muakhkhir", "Peeche Karne Wala"],
                    ["الْأَوَّلُ", "Al-Awwal", "Sabse Pehla"],
                    ["الْآخِرُ", "Al-Akhir", "Sabse Aakhri"],
                    ["الظَّاهِرُ", "Az-Zahir", "Zaahir"],
                    ["الْبَاطِنُ", "Al-Batin", "Posheeda"],
                    ["الْوَالِي", "Al-Wali", "Hukm Chalane Wala"],
                    ["الْمُتَعَالِي", "Al-Mutaali", "Bahut Buland"],
                    ["الْبَرُّ", "Al-Barr", "Neki Karne Wala"],
                    ["التَّوَّابُ", "At-Tawwab", "Tauba Qubool Karne Wala"],
                    ["الْمُنْتَقِمُ", "Al-Muntaqim", "Insaf ke Saath Badla Lene Wala"],
                    ["الْعَفُوُّ", "Al-Afuww", "Maaf Karne Wala"],
                    ["الرَّؤُوفُ", "Ar-Rauf", "Nihayat Shafeeq"],
                    ["مَالِكُ الْمُلْكِ", "Malikul-Mulk", "Saari Badshahi ka Malik"],
                    ["ذُو الْجَلَالِ وَالْإِكْرَامِ", "Dhul-Jalali wal-Ikram", "Jalal aur Izzat Wala"],
                    ["الْمُقْسِطُ", "Al-Muqsit", "Insaf Karne Wala"],
                    ["الْجَامِعُ", "Al-Jami", "Jama Karne Wala"],
                    ["الْغَنِيُّ", "Al-Ghani", "Be-Niyaz"],
                    ["الْمُغْنِي", "Al-Mughni", "Ghani Karne Wala"],
                    ["الْمَانِعُ", "Al-Mani", "Rokne Wala"],
                    ["الضَّارُّ", "Ad-Darr", "Nuqsan Par Qudrat Rakhne Wala"],
                    ["النَّافِعُ", "An-Nafi", "Nafa Dene Wala"],
                    ["النُّورُ", "An-Nur", "Noor"],
                    ["الْهَادِي", "Al-Hadi", "Hidayat Dene Wala"],
                    ["الْبَدِيعُ", "Al-Badi", "Be-Misaal Paida Karne Wala"],
                    ["الْبَاقِي", "Al-Baqi", "Hamesha Baqi Rehne Wala"],
                    ["الْوَارِثُ", "Al-Warith", "Sabka Waris"],
                    ["الرَّشِيدُ", "Ar-Rashid", "Seedha Raasta Dikhane Wala"],
                    ["الصَّبُورُ", "As-Sabur", "Bahut Sabr Wala"]
                ]
            }
        ]
    },

    routine: {
        title: "☀️ Islamic Daily Routine",
        intro: "Rozana zindagi mein ibadat aur achhe aamaal ka routine.",
        sections: [
            {
                title: "Subah",
                items: [
                    "Fajr se pehle uthne ki koshish karein.",
                    "Wuzu karke Fajr ki namaz ada karein.",
                    "Subah ke masnoon Azkar padhein.",
                    "Quran Majeed ki tilawat karein.",
                    "Apne din ki shuruaat Allah ke naam se karein."
                ]
            },
            {
                title: "Din ke Waqt",
                items: [
                    "Zuhr aur Asr ki namaz waqt par padhein.",
                    "Padhai aur kaam imandari se karein.",
                    "Walidain aur doosron ke saath achha bartao karein.",
                    "Jhoot, gheebat aur bure akhlaq se bachein.",
                    "Halal rizq aur achhe aamaal ki koshish karein."
                ]
            },
            {
                title: "Shaam aur Raat",
                items: [
                    "Maghrib aur Isha ki namaz ada karein.",
                    "Shaam ke masnoon Azkar padhein.",
                    "Apne din ke aamaal par gaur karein.",
                    "Allah se maghfirat maangein.",
                    "Sone se pehle masnoon Duas padhein."
                ]
            }
        ]
    }
};


// 6. COMMON CONTENT DISPLAY FUNCTION

function showNamazCategory(category) {

    const content = document.getElementById("page-content");

    // Five daily Namaz page
    if (category === "daily") {

        content.innerHTML = `
            <button onclick="renderNamazGuide()">
                ← Back to Namaz Guide
            </button>

            <div class="namaz-hero">
                <h2>🕌 Five Daily Namaz</h2>
                <p>Learn the five daily prayers according to Hanafi Fiqh.</p>
            </div>

            <div class="namaz-categories">

                <div class="namaz-category">
                    <h3>🌅 Fajr</h3>
                    <p>2 Sunnah + 2 Farz</p>
                    <button onclick="showPrayerDetails('fajr')">Learn Fajr</button>
                </div>

                <div class="namaz-category">
                    <h3>☀️ Zuhr</h3>
                    <p>4 Sunnah + 4 Farz + 2 Sunnah</p>
                    <button onclick="showPrayerDetails('zuhr')">Learn Zuhr</button>
                </div>

                <div class="namaz-category">
                    <h3>🌤️ Asr</h3>
                    <p>4 Sunnah Ghair Muakkadah + 4 Farz</p>
                    <button onclick="showPrayerDetails('asr')">Learn Asr</button>
                </div>

                <div class="namaz-category">
                    <h3>🌇 Maghrib</h3>
                    <p>3 Farz + 2 Sunnah</p>
                    <button onclick="showPrayerDetails('maghrib')">Learn Maghrib</button>
                </div>

                <div class="namaz-category">
                    <h3>🌙 Isha</h3>
                    <p>4 Sunnah Ghair Muakkadah + 4 Farz + 2 Sunnah + 3 Witr</p>
                    <button onclick="showPrayerDetails('isha')">Learn Isha</button>
                </div>

            </div>
        `;

        return;
    }

    const data = islamicGuideData[category];

    if (!data) {
        console.error("Category not found:", category);
        return;
    }

    let html = `
        <button onclick="renderNamazGuide()">
            ← Back to Namaz Guide
        </button>

        <div class="namaz-hero">
            <h2>${data.title}</h2>
            <p>${data.intro}</p>
        </div>
    `;

    data.sections.forEach(section => {

        html += `
            <div class="page-box">
                <h3>${section.title}</h3>
        `;

        // Arabic text and Dua
        if (section.arabic) {
            html += `
                <h2 class="arabic-text"
                    dir="rtl"
                    style="line-height:2.2; white-space:pre-line;">
                    ${section.arabic}
                </h2>
            `;
        }

        if (section.roman) {
            html += `
                <div class="prayer-step">
                    <h4>Roman Pronunciation</h4>
                    <p>${section.roman}</p>
                </div>
            `;
        }

        if (section.meaning) {
            html += `
                <div class="prayer-step">
                    <h4>Meaning (Roman Hindi)</h4>
                    <p>${section.meaning}</p>
                </div>
            `;
        }

        if (section.reference) {
            html += `
                <p><strong>Reference:</strong> ${section.reference}</p>
            `;
        }

        // Normal step lists
        if (section.items) {
            html += `<ol>`;

            section.items.forEach(item => {
                html += `<li>${item}</li>`;
            });

            html += `</ol>`;
        }

        // 99 Names of Allah
        if (section.names) {
            html += `<div class="namaz-categories">`;

            section.names.forEach((name, index) => {
                html += `
                    <div class="namaz-category">
                        <h3>${index + 1}. ${name[0]}</h3>
                        <h4>${name[1]}</h4>
                        <p>${name[2]}</p>
                    </div>
                `;
            });

            html += `</div>`;
        }

        if (section.note) {
            html += `
                <p><strong>Note:</strong> ${section.note}</p>
            `;
        }

        html += `</div>`;
    });

    content.innerHTML = html;
}
// 6. OPEN A SELECTED PRAYER

function showPrayerDetails(prayer) {
    if (!prayerDetails[prayer]) {
        console.error("Prayer details not found:", prayer);
        return;
    }

    selectedPrayer = prayer;
    selectedPrayerLanguage = "en";

    renderPrayerDetails();
}


// 7. CHANGE PRAYER LANGUAGE

function setPrayerLanguage(language) {
    if (!prayerLanguages[language]) return;

    selectedPrayerLanguage = language;
    renderPrayerDetails();
}


// 8. DISPLAY PRAYER DETAILS

function renderPrayerDetails() {
    const content = document.getElementById("page-content");
    const prayer = prayerDetails[selectedPrayer];

    if (!prayer) {
        content.innerHTML = "<p>Prayer details not found.</p>";
        return;
    }

    const item = prayerLanguages[selectedPrayerLanguage] || prayerLanguages.en;

    const rtl = selectedPrayerLanguage === "ar" || selectedPrayerLanguage === "ur";

    const steps = [
        [item.niyat, item.niyatText],
        [item.takbeer, item.takbeerText],
        [item.qiyam, item.qiyamText],
        [item.ruku, item.rukuText],
        [item.qaumah, item.qaumahText],
        [item.sajdah, item.sajdahText],
        [item.qaadah, item.qaadahText]
    ];

    const basicsHTML = Object.keys(prayerBasics).map(key => {
        const data = prayerBasics[key];

        return `
            <div class="prayer-step">
                <h3>${data.title[selectedPrayerLanguage]}</h3>

                <h2 class="arabic-text" dir="rtl">${data.arabic}</h2>

                <p><strong>Pronunciation:</strong> ${data.roman}</p>

                <p><strong>English:</strong> ${data.meaning.en}</p>
                <p><strong>Hindi:</strong> ${data.meaning.hi}</p>
                <p><strong>Urdu:</strong> ${data.meaning.ur}</p>

                <p>${data.note[selectedPrayerLanguage]}</p>
            </div>
        `;
    }).join("");

    content.innerHTML = `
        <div class="namaz-hero">
            <h2>${prayer.name} Namaz</h2>

            <div class="namaz-language-buttons">
                <button onclick="setPrayerLanguage('en')">English</button>
                <button onclick="setPrayerLanguage('hi')">Hindi (Roman)</button>
                <button onclick="setPrayerLanguage('ur')">اردو</button>
                <button onclick="setPrayerLanguage('ar')">العربية</button>
            </div>

            <p>Rakats: ${prayer.rakats}</p>

            <button onclick="showNamazCategory('daily')">← Back</button>
        </div>

        <div class="page-box" dir="${rtl ? "rtl" : "ltr"}">
            <h3>${item.title}</h3>

            ${basicsHTML}

            <h3>📖 Namaz Steps</h3>

            ${steps.map((step, index) => `
                <div class="prayer-step">
                    <h4>${index + 1}. ${step[0]}</h4>
                    <p>${step[1]}</p>
                </div>
            `).join("")}

            <button onclick="showPrayerRecitations()">
                Learn Namaz Recitations
            </button>
        </div>
    `;
}


// 9. NAMAZ RECITATIONS DATA

const namazRecitations = {
    sana: {
        title: {
            en: "Sana – Opening Supplication",
            hi: "Sana – Shuruaati Dua",
            ur: "ثناء",
            ar: "دعاء الاستفتاح"
        },

        arabic: "سُبْحَانَكَ اللَّهُمَّ وَبِحَمْدِكَ وَتَبَارَكَ اسْمُكَ وَتَعَالَى جَدُّكَ وَلَا إِلَهَ غَيْرُكَ",

        roman: "Subhanaka Allahumma wa bihamdika, wa tabarakasmuka, wa ta'ala jadduka, wa la ilaha ghayruk.",

        meaning: {
            en: "Glory and praise belong to You, O Allah. Blessed is Your name, exalted is Your majesty, and there is no god besides You.",
            hi: "Aye Allah! Tu paak hai aur Teri hi tareef hai. Tera naam barkat wala hai, Teri shaan buland hai aur Tere siwa koi mabood nahi.",
            ur: "اے اللہ! تو پاک ہے اور تیری ہی تعریف ہے۔ تیرا نام بابرکت ہے، تیری شان بلند ہے اور تیرے سوا کوئی معبود نہیں۔"
        }
    },

    taawwudh: {
        title: {
            en: "Taawwudh",
            hi: "Taawwudh",
            ur: "تعوذ",
            ar: "التعوذ"
        },

        arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ",

        roman: "A'udhu billahi minash-shaytanir-rajeem.",

        meaning: {
            en: "I seek refuge in Allah from Satan, the rejected.",
            hi: "Main Allah ki panah maangta hoon shaitan mardood se.",
            ur: "میں اللہ کی پناہ مانگتا ہوں شیطان مردود سے۔"
        }
    },

    tasmiyah: {
        title: {
            en: "Tasmiyah",
            hi: "Tasmiyah",
            ur: "تسمیہ",
            ar: "التسمية"
        },

        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",

        roman: "Bismillahir-Rahmanir-Raheem.",

        meaning: {
            en: "In the name of Allah, the Most Compassionate, the Most Merciful.",
            hi: "Allah ke naam se shuru, jo bahut Meherban aur Nihayat Raham karne wala hai.",
            ur: "اللہ کے نام سے شروع جو نہایت مہربان، بے حد رحم کرنے والا ہے۔"
        }
    },

    fatiha: {
        title: {
            en: "Surah Al-Fatiha",
            hi: "Surah Al-Fatiha",
            ur: "سورۃ الفاتحہ",
            ar: "سورة الفاتحة"
        },

        arabic: `بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ
الرَّحْمَٰنِ الرَّحِيمِ
مَالِكِ يَوْمِ الدِّينِ
إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ
صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ
غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ`,

        roman: `Bismillahir-Rahmanir-Raheem.
Alhamdu lillahi Rabbil Aalameen.
Ar-Rahmanir-Raheem.
Maliki Yawmid-Deen.
Iyyaka na'budu wa iyyaka nasta'een.
Ihdinas-siratal-mustaqeem.
Siratal-lazeena an'amta alayhim,
ghayril-maghdoobi alayhim wa lad-daalleen.`,

        meaning: {
            en: "All praise belongs to Allah, Lord of all worlds. You alone we worship, and You alone we ask for help. Guide us to the straight path.",
            hi: "Sab tareef Allah ke liye hai, jo tamam jahano ka Rab hai. Hum sirf Teri ibadat karte hain aur Tujhse madad maangte hain. Humein seedha raasta dikha.",
            ur: "تمام تعریفیں اللہ کے لیے ہیں جو تمام جہانوں کا رب ہے۔ ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں۔ ہمیں سیدھا راستہ دکھا۔"
        }
    }
};


// 10. RECITATION PAGE

function showPrayerRecitations() {
    renderRecitation("sana", "en");
}

function renderRecitation(name, language) {
    const content = document.getElementById("page-content");
    const data = namazRecitations[name];

    if (!data) return;

    const labels = {
        en: "Meaning",
        hi: "Matlab",
        ur: "ترجمہ",
        ar: "المعنى"
    };

    const rtl = language === "ar" || language === "ur";

    const buttons = ["sana", "taawwudh", "tasmiyah", "fatiha"];

    const names = {
        sana: "Sana",
        taawwudh: "Taawwudh",
        tasmiyah: "Tasmiyah",
        fatiha: "Surah Fatiha"
    };

    content.innerHTML = `
        <button onclick="renderPrayerDetails()">← Back to Namaz</button>

        <div class="namaz-hero">
            <h2>📖 ${data.title[language]}</h2>
            <p>Learn Namaz recitations.</p>
        </div>

        <div class="page-box">

            <div class="namaz-language-buttons">
                <button onclick="renderRecitation('${name}','en')">English</button>
                <button onclick="renderRecitation('${name}','hi')">Hindi (Roman)</button>
                <button onclick="renderRecitation('${name}','ur')">اردو</button>
                <button onclick="renderRecitation('${name}','ar')">العربية</button>
            </div>

            <h2 class="arabic-text" dir="rtl"
                style="white-space:pre-line;line-height:2;">
                ${data.arabic}
            </h2>

            <div class="prayer-step">
                <h3>Roman Pronunciation</h3>
                <p>${data.roman}</p>
            </div>

            <div class="prayer-step" dir="${rtl ? "rtl" : "ltr"}">
                <h3>${labels[language]}</h3>
                <p>${data.meaning[language]}</p>
            </div>

            <h3>Other Recitations</h3>

            ${buttons.map(key => `
                <button onclick="renderRecitation('${key}','${language}')">
                    ${names[key]}
                </button>
            `).join("")}

        </div>
    `;
}


// 11. RECITATION SHORTCUT FUNCTIONS

function showSana(language = "en") {
    renderRecitation("sana", language);
}

function showTaawwudh(language = "ar") {
    renderRecitation("taawwudh", language);
}

function showTasmiyah(language = "ar") {
    renderRecitation("tasmiyah", language);
}

function showSurahFatiha(language = "ar") {
    renderRecitation("fatiha", language);
}
