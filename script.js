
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