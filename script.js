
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
        alert("Language preference saved.");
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

showPage("dashboard");
