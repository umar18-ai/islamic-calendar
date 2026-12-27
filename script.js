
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
        name: "Isra and Mi'raj",
        month: 7,
        day: 27,
        description: "The blessed night journey and ascension of Prophet Muhammad ﷺ.",
        importance: "Associated with Al-Isra wal-Mi'raj and the gift of Salah.",
        goodDeeds: "Learn about the event and maintain the five daily prayers."
    },
    
    {
        name: "Shab-e-Barat",
        month: 8,
        day: 15,
        description: "The 15th night of Sha'ban, observed by many Muslims.",
        importance: "A night given special importance by many Muslim communities.",
        goodDeeds: "Make Dua, seek forgiveness and perform voluntary worship."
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
const profileButton = document.querySelector(".profile-button");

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

        // PERMANENT DASHBOARD DECORATION
        const currentEvent = islamicEvents.find(event =>
            event.month === parts.month &&
            event.day === parts.day
        );

        const welcomeSection = document.querySelector(".welcome-section");

        if (welcomeSection) {
            welcomeSection.classList.add("event-day-active");

            const oldBanner = welcomeSection.querySelector(
                ".event-day-banner"
            );

            if (oldBanner) oldBanner.remove();

            // Show banner only on Islamic event days
            if (currentEvent) {
                const eventBanner = document.createElement("div");
                eventBanner.className = "event-day-banner";
                eventBanner.textContent =
                    `✦ Today is ${currentEvent.name} ✦`;

                welcomeSection.appendChild(eventBanner);
            }
        }

        let nextEvent = null;
        let daysLeft = 0;

        // Find the next Islamic event
        const todayDate = new Date(today);
        todayDate.setHours(12, 0, 0, 0);

        for (let i = 0; i <= 370; i++) {
            const checkDate = new Date(todayDate);
            checkDate.setDate(checkDate.getDate() + i);

            const hijriParts = getHijriParts(checkDate);

            const matchedEvent = islamicEvents.find(event =>
                event.month === hijriParts.month &&
                event.day === hijriParts.day
            );

            if (matchedEvent) {
                nextEvent = matchedEvent;
                daysLeft = i;
                break;
            }
        }

        // Show countdown only when event is within 10 days
        if (nextEvent && daysLeft <= 10) {
            if (hijriDate) {
                hijriDate.textContent =
                    daysLeft === 0
                        ? "Today!"
                        : `${daysLeft} Days Left`;
            }

            if (hijriDay) {
                hijriDay.textContent = nextEvent.name;
            }
        } else {
            if (hijriDate) {
                hijriDate.textContent = getHijriDate(today);
            }

            if (hijriDay) {
                hijriDay.textContent = `Hijri Year ${parts.year}`;
            }
        }

    } catch (error) {
        console.error("Hijri Date Error:", error);

        if (hijriDate) hijriDate.textContent = "Unavailable";
        if (hijriDay) hijriDay.textContent = "Hijri date not supported";
    }
}

updateTodayDate();


// 5. FAVOURITES - FIREBASE CLOUD SYNC

let favourites = JSON.parse(
    localStorage.getItem("guru-favourites") || "[]"
);

let favouritesCloudReady = false;

// Save favourites locally and to Firebase
async function saveFavourites() {

    localStorage.setItem(
        "guru-favourites",
        JSON.stringify(favourites)
    );

    const user = auth.currentUser;

    if (!user || !favouritesCloudReady) return;

    try {
        await db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("favourites")
            .set({
                items: favourites,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

        console.log("Favourites synced to Firebase!");

    } catch (error) {
        console.error("Favourites Cloud Sync Error:", error);
    }
}

// Load favourites from Firebase
async function loadFavouritesFromCloud(user) {

    favouritesCloudReady = false;

    try {
        const docRef = db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("favourites");

        const snapshot = await docRef.get();

        if (snapshot.exists) {

            const cloudData = snapshot.data();

            favourites = Array.isArray(cloudData.items)
                ? cloudData.items
                : [];

            console.log("Favourites loaded from Firebase!");

        } else {

            // Migrate existing local favourites
            favourites = JSON.parse(
                localStorage.getItem("guru-favourites") || "[]"
            );

            await docRef.set({
                items: favourites,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            console.log("Old favourites migrated to Firebase!");
        }

        localStorage.setItem(
            "guru-favourites",
            JSON.stringify(favourites)
        );

        favouritesCloudReady = true;

        renderDashboardEvents();

        if (typeof renderFavourites === "function") {
            const activePage = document.querySelector(".menu-item.active");

            if (activePage?.dataset.page === "favourites") {
                renderFavourites();
            }
        }

    } catch (error) {
        console.error("Favourites Load Error:", error);
    }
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



// 7. DASHBOARD EVENTS


function renderDashboardEvents() {
    if (!dashboardEvents) return;

    dashboardEvents.innerHTML = "";

    // Add event decoration styles only once
    if (!document.getElementById("guru-event-decoration-style")) {
        const style = document.createElement("style");
        style.id = "guru-event-decoration-style";

        style.textContent = `
            .guru-event-banner {
                position: relative;
                overflow: hidden;
                padding: 32px 20px;
                margin: 20px 0;
                text-align: center;
                border-radius: 20px;
                color: #F8EAC5;
                background:
                    radial-gradient(circle at 15% 20%, rgba(214,173,96,.20), transparent 30%),
                    linear-gradient(135deg, #071F19, #14513A, #071F19);
                border: 1px solid #D6AD60;
                box-shadow: 0 12px 30px rgba(0,0,0,.18);
            }

            .guru-event-banner::before {
                content: "☾  ✦  ✧  ☪  ✧  ✦  ☾";
                display: block;
                color: #F5D995;
                font-size: 22px;
                letter-spacing: 8px;
                margin-bottom: 18px;
            }

            .guru-event-label {
                color: #F5D995;
                font-size: 12px;
                font-weight: 800;
                letter-spacing: 2px;
                text-transform: uppercase;
            }

            .guru-event-title {
                color: #FFF4D6;
                font-family: Georgia, serif;
                font-size: clamp(24px, 4vw, 36px);
                margin: 14px 0;
            }

            .guru-event-count {
                display: inline-block;
                padding: 12px 25px;
                margin: 8px 0 14px;
                border-radius: 50px;
                color: #10251B;
                background: linear-gradient(135deg, #F5D995, #D6AD60);
                font-size: 21px;
                font-weight: 800;
                box-shadow: 0 4px 15px rgba(214,173,96,.25);
            }

            .guru-event-description {
                color: #F8EAC5;
                font-size: 14px;
                line-height: 1.7;
                max-width: 600px;
                margin: 12px auto;
            }

            .guru-event-mosque {
                font-size: 48px;
                margin-top: 12px;
            }

            .guru-event-blessing {
                color: #F5D995;
                font-size: 14px;
                margin-top: 12px;
            }

            .guru-event-banner.celebration {
                border: 2px solid #E5BD68;
                background:
                    radial-gradient(circle at 50% 0%, rgba(245,217,149,.22), transparent 45%),
                    linear-gradient(135deg, #08251B, #176044, #08251B);
                box-shadow: 0 12px 35px rgba(214,173,96,.22);
            }

            @media (max-width: 600px) {
                .guru-event-banner {
                    padding: 26px 14px;
                    border-radius: 16px;
                }

                .guru-event-banner::before {
                    font-size: 17px;
                    letter-spacing: 5px;
                }

                .guru-event-count {
                    font-size: 18px;
                }
            }
        `;

        document.head.appendChild(style);
    }

    // Find the next Islamic event
    const todayDate = new Date();
    todayDate.setHours(12, 0, 0, 0);

    let upcomingEvent = null;
    let daysLeft = 0;

    for (let i = 0; i <= 370; i++) {
        const checkDate = new Date(todayDate);
        checkDate.setDate(checkDate.getDate() + i);

        const parts = getHijriParts(checkDate);

        const matchedEvent = islamicEvents.find(event =>
            Number(event.month) === Number(parts.month) &&
            Number(event.day) === Number(parts.day)
        );

        if (matchedEvent) {
            upcomingEvent = matchedEvent;
            daysLeft = i;
            break;
        }
    }

    // Show decoration only within 10 days of an event
    if (!upcomingEvent || daysLeft > 10) return;

    const banner = document.createElement("div");
    banner.className = "guru-event-banner";

    if (daysLeft === 0) {
        // B: Celebration Style on event day
        banner.classList.add("celebration");

        banner.innerHTML = `
            <div class="guru-event-label">
                ✨ Today is the special day ✨
            </div>

            <h2 class="guru-event-title">
                ${upcomingEvent.name}
            </h2>

            <div class="guru-event-count">
                ☪ Event Today!
            </div>

            <p class="guru-event-description">
                ${upcomingEvent.description}
            </p>

            <div class="guru-event-mosque">
                🕌 🏮 ☪ 🏮
            </div>

            <p class="guru-event-blessing">
                May Allah bless this day with peace and Barakah.
            </p>
        `;
    } else {
        // A: Countdown Style before event day
        banner.innerHTML = `
            <div class="guru-event-label">
                ☪ Upcoming Islamic Event
            </div>

            <h2 class="guru-event-title">
                ${upcomingEvent.name}
            </h2>

            <div class="guru-event-count">
                ◷ ${daysLeft} ${daysLeft === 1 ? "Day" : "Days"} Left
            </div>

            <p class="guru-event-description">
                ${upcomingEvent.description}
            </p>

            <div class="guru-event-mosque">
                🕌 🌙 🏮
            </div>
        `;
    }

    dashboardEvents.appendChild(banner);
}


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
qiblafinder: {
    title: "Qibla Finder",
    subtitle: "Find the direction of the Holy Kaaba"
},

tasbeeh: {
    title: "Digital Tasbeeh",
    subtitle: "Count your daily Dhikr and Tasbeeh"
},

dailyduas: {
    title: "Daily Duas",
    subtitle: "Daily Islamic supplications and remembrance"
},
islamicquiz: {
    title: "Islamic Knowledge & Quiz",
    subtitle: "Learn Islamic knowledge through interactive quizzes"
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

    renderDashboardEvents();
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

        case "qiblafinder":
            renderQiblaFinder();
            break;

        case "tasbeeh":
            renderTasbeeh();
             break;

        case "dailyduas":
          renderDailyDuas();
             break;

        case "islamicquiz":
          renderIslamicQuiz();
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

    // Islamic Hero Section
    const hero = document.createElement("section");
    hero.className = "events-hero";

    hero.innerHTML = `
        <div class="events-hero-decoration">
            <span class="hero-moon">☾</span>
            <span class="hero-lantern lantern-one">🏮</span>
            <span class="hero-lantern lantern-two">🏮</span>
            <span class="hero-star star-one">✦</span>
            <span class="hero-star star-two">✧</span>
        </div>

        <div class="events-hero-content">
            <span class="events-hero-label">
                ✦ THE BEAUTY OF ISLAM ✦
            </span>

            <h1>Islamic Events</h1>

            <div class="hero-gold-line"></div>

            <p>
                Celebrate the blessed occasions of the Islamic calendar.
                Discover the beauty, history and blessings of every event.
            </p>

            <div class="hero-islamic-quote">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>

            <span class="hero-quote-translation">
                In the name of Allah, the Most Merciful.
            </span>
        </div>

        <div class="hero-mosque">🕌</div>
    `;

    // Section Heading
    const sectionHeading = document.createElement("div");
    sectionHeading.className = "events-main-heading";

    sectionHeading.innerHTML = `
        <span>✦ IMPORTANT OCCASIONS ✦</span>
        <h2>Discover Islamic Events</h2>
        <p>Explore blessed days throughout the Hijri year</p>
    `;

    // Events Grid
    const grid = document.createElement("div");
    grid.className = "events-grid";

    islamicEvents.forEach(event => {
        grid.appendChild(createEventCard(event, true));
    });

    // Dua Banner
    const duaBanner = document.createElement("div");
    duaBanner.className = "events-dua-banner";

    duaBanner.innerHTML = `
        <span class="dua-banner-moon">☪</span>
        <h2>May Allah Bless Every Moment</h2>
        <p>
            May Allah fill our lives with Imaan, Barakah,
            peace and endless blessings.
        </p>
        <span class="dua-banner-arabic">
            آمِين يَا رَبَّ الْعَالَمِينَ
        </span>
    `;

    pageContent.append(
        hero,
        sectionHeading,
        grid,
        duaBanner
    );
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
       
const currentMonthDate = new Date(
    calendarYear,
    calendarMonth,
    1
);

const gregorianMonth = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric"
}).format(currentMonthDate);

const hijriMonth = new Intl.DateTimeFormat(
    "ar-SA-u-ca-islamic-umalqura",
    {
        month: "long",
        year: "numeric"
    }
).format(currentMonthDate);

monthName.innerHTML = `
    <span class="gregorian-month">${gregorianMonth}</span>
    <span class="hijri-month">${hijriMonth}</span>
`;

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

const gregorianNumber = document.createElement("span");
gregorianNumber.className = "gregorian-number";
gregorianNumber.textContent = day;

const hijriNumber = document.createElement("small");
hijriNumber.className = "hijri-number";

const hijriParts = new Intl.DateTimeFormat(
    "en-US-u-ca-islamic-umalqura",
    { day: "numeric" }
).format(date);

hijriNumber.textContent = hijriParts;

cell.append(gregorianNumber, hijriNumber);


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


// 15. REMINDERS - FIREBASE CLOUD SYNC

let reminders = JSON.parse(
    localStorage.getItem("guru-reminders") || "[]"
);

let remindersCloudReady = false;

// Save reminders locally and to Firebase
async function saveReminders() {
    localStorage.setItem(
        "guru-reminders",
        JSON.stringify(reminders)
    );

    const user = auth.currentUser;

    if (!user || !remindersCloudReady) return;

    try {
        await db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("reminders")
            .set({
                items: reminders,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

        console.log("Reminders synced to Firebase!");

    } catch (error) {
        console.error("Reminders Cloud Sync Error:", error);
    }
}

// Load reminders from Firebase
async function loadRemindersFromCloud(user) {
    remindersCloudReady = false;

    try {
        const docRef = db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("reminders");

        const snapshot = await docRef.get();

        if (snapshot.exists) {
            const cloudData = snapshot.data();

            reminders = Array.isArray(cloudData.items)
                ? cloudData.items
                : [];

            console.log("Reminders loaded from Firebase!");

        } else {
            // Migrate existing local reminders
            reminders = JSON.parse(
                localStorage.getItem("guru-reminders") || "[]"
            );

            await docRef.set({
                items: reminders,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            console.log("Old reminders migrated to Firebase!");
        }

        localStorage.setItem(
            "guru-reminders",
            JSON.stringify(reminders)
        );

        remindersCloudReady = true;

        const activePage = document.querySelector(".menu-item.active");

        if (activePage?.dataset.page === "reminders") {
            renderReminders();
        }

    } catch (error) {
        console.error("Reminders Load Error:", error);
    }
}

// Render reminders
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
        "Choose your favourite theme for Islamic Calendar.";

    const box = document.createElement("div");
    box.className = "page-box";

    const themes = [
        { name: "☀ Light Mode", value: "light" },
        { name: "☾ Dark Mode", value: "dark" },
        { name: "💛 Royal Yellow", value: "yellow" },
        { name: "🌙 Midnight Navy", value: "midnight" }
    ];

    themes.forEach(theme => {
        const button = document.createElement("button");

        button.textContent = theme.name;
        button.addEventListener("click", () => {
            setTheme(theme.value);
        });

        box.appendChild(button);
    });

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

    // Remove all previous theme classes
    document.body.classList.remove(
        "dark-mode",
        "theme-ocean",
        "theme-yellow",
        "theme-midnight"
    );

    // Apply selected theme
    switch (theme) {

        case "dark":
            document.body.classList.add("dark-mode");
            break;

        case "yellow":
            document.body.classList.add("theme-yellow");
            break;

        case "midnight":
            document.body.classList.add("theme-midnight");
            break;

        case "light":
        default:
            theme = "light";
            break;
    }

    // Update theme button
    if (themeButton) {
        themeButton.textContent =
            (theme === "dark" || theme === "midnight") ? "☀" : "☾";
    }

    // Save selected theme
    localStorage.setItem("guru-theme", theme);
}
// LOAD SAVED THEME
const savedTheme = localStorage.getItem("guru-theme") || "light";
setTheme(savedTheme);

// DARK / LIGHT MODE BUTTON
if (themeButton) {
    themeButton.addEventListener("click", function () {
        const currentTheme = localStorage.getItem("guru-theme") || "light";

        const newTheme =
            (currentTheme === "dark") ? "light" : "dark";

        setTheme(newTheme);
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


// 3. SAVE BIRTHDAYS - FIREBASE CLOUD SYNC

let birthdaysCloudReady = false;

async function saveBirthdays() {
    localStorage.setItem(
        BIRTHDAY_STORAGE_KEY,
        JSON.stringify(birthdays)
    );

    const user = auth.currentUser;

    if (!user || !birthdaysCloudReady) return;

    try {
        await db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("birthdays")
            .set({
                items: birthdays,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

        console.log("Birthdays synced to Firebase!");

    } catch (error) {
        console.error("Birthdays Cloud Sync Error:", error);
    }
}

// Load birthdays from Firebase
async function loadBirthdaysFromCloud(user) {
    birthdaysCloudReady = false;

    try {
        const docRef = db.collection("users")
            .doc(user.uid)
            .collection("data")
            .doc("birthdays");

        const snapshot = await docRef.get();

        if (snapshot.exists) {
            const cloudData = snapshot.data();

            birthdays = Array.isArray(cloudData.items)
                ? cloudData.items
                : [];

            console.log("Birthdays loaded from Firebase!");

        } else {
            // Migrate existing local birthdays
            birthdays = JSON.parse(
                localStorage.getItem(BIRTHDAY_STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(birthdays)) {
                birthdays = [];
            }

            await docRef.set({
                items: birthdays,
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            console.log("Old birthdays migrated to Firebase!");
        }

        localStorage.setItem(
            BIRTHDAY_STORAGE_KEY,
            JSON.stringify(birthdays)
        );

        birthdaysCloudReady = true;

        renderBirthdayDashboard();

        const activePage = document.querySelector(".menu-item.active");

        if (activePage?.dataset.page === "birthdays") {
            renderBirthdayList();
        }

    } catch (error) {
        console.error("Birthdays Load Error:", error);
    }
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

    // No birthdays: completely hide the section
    if (!birthdays || birthdays.length === 0) {
        if (section) {
            section.remove();
        }
        return;
    }

    // Create section only when birthdays exist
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
    "Favourites": "Favourites",
    "Your saved Islamic events": "Aapke save kiye hue Islamic events",
    "Language": "Bhasa",
    "Choose your preferred language": "Apni pasand ki Bhasa chunein",
    "Appearance": "Appearance",
    "Customize your calendar theme": "Calendar ki theme badlein",
    "Settings": "Settings",
    "Application information and preferences": "Application ki jaankari aur preferences",

    "All Islamic Events": "Tamam Islamic Events",
    "Explore important dates and occasions in the Hijri calendar.": "Hijri calendar ki aham tareekhein aur mauke dekhein.",
    "View Details": "Details Dekhein",
    "Hijri Date:": "Hijri Tareekh:",
    "Favourite": "Favourite",
    "★ Favourite": "★ Favourite",
    "☆ Favourite": "☆ Favourite",
    "← Back to Events": "← Events par Wapas",
    "Importance": "Ahmiyat",
    "Good Deeds": "Nek Kaam",
    "★ Remove from Favourites": "★ Favourite se Hatayein",
    "☆ Add to Favourites": "☆ Favourite mein Jodein",
    "Your Favourite Events": "Aapke Favourite Events",
    "You have not added any favourite events yet.": "Aapne abhi tak koi event favourite mein nahi joda hai.",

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
    "Sun": "Sun",
    "Mon": "Mon",
    "Tue": "Tue",
    "Wed": "Wed",
    "Thu": "Thu",
    "Fri": "Fri",
    "Sat": "Sat",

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

    "Language Settings": "Bhasa ki Settings",
    "Choose your preferred application language.": "Application ke liye apni pasand ki Bhasa chunein.",
    "English": "English",
    "Hindi": "Roman Hindi",
    "Arabic": "Arabic",
    "Save Language": "Bhasa Save Karein",
    "Language preference saved.": "Bhasa ki setting save ho gayi.",
    "Roman Hindi language save ho gayi!": "Roman Hindi bhasa save ho gayi!",

    "Appearance Settings": "Appearance ki Settings",
    "Choose how your Islamic Calendar looks.": "Apne Islamic Calendar ki appearance chunein.",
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

    "🎂 Birthday Reminders": "🎂 Janamdin ki Reminders",
    "No birthdays added yet. Open Settings to add birthdays.": "Abhi koi janamdin nahi joda gaya. Janamdin jodne ke liye Birthday Reminder kholein.",
    "Birthday Manager": "Janamdin Manager",
    "Add birthdays of your family and friends.": "Apne family aur doston ke janamdin jodein.",
    "Person's Name": "Naam",
    "Enter person's name": "Naam likhein",
    "Date of Birth": "Date of birth",
    "+ Add Birthday": "+ Janamdin Jodein",
    "No birthdays added yet.": "Abhi tak koi janamdin nahi joda gaya.",
    "Edit": "Badlein",
    "Please enter the name and date of birth.": "Naam aur Date of birth likhein.",
    "Please select a valid date.": "Sahi tareekh chunein.",
    "Birthday added successfully!": "Birthday added successfully!",
    "Enter the person's name:": "shakhs ka naam likhein:",
    "Enter date of birth (YYYY-MM-DD):": "Date of birth likhein (YYYY-MM-DD):",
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

// =====================================
// PRAYER TIMES — BY GURU
// =====================================

const prayerLocation = {
    city: "Kathmandu",
    country: "Nepal",
    method: 3
};

async function loadPrayerTimes() {
    const today = new Date();

    const date = `${String(today.getDate()).padStart(2, "0")}-${String(today.getMonth() + 1).padStart(2, "0")}-${today.getFullYear()}`;

    const url = `https://api.aladhan.com/v1/timingsByCity/${date}?city=${prayerLocation.city}&country=${prayerLocation.country}&method=${prayerLocation.method}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Prayer times unavailable");

        const result = await response.json();

        if (result.code !== 200) {
            throw new Error("Invalid prayer time data");
        }

        const timings = result.data.timings;

        const prayerData = {
        
    Fajr: timings.Fajr,
    Zuhr: timings.Dhuhr,
    Asr: timings.Asr,
    Maghrib: timings.Maghrib,
    Isha: timings.Isha
        };

        localStorage.setItem(
            "guru-prayer-times",
            JSON.stringify(prayerData)
        );

        console.log("Prayer Times loaded:", prayerData);
        console.log("Countdown data:", prayerData);

        if (typeof renderPrayerTimes === "function") {
            renderPrayerTimes(prayerData);
            updateNextPrayerCountdown(prayerData);
        }

        return prayerData;

    } catch (error) {
        console.error("Prayer Times Error:", error);
        return null;
    }
}

function renderPrayerTimes(prayerData) {
    const container = document.getElementById("prayer-times-content");

    if (!container) return;

    container.innerHTML = Object.entries(prayerData)
        .map(([name, time]) => `
            <div class="prayer-time-row">
                <span>${name}</span>
                <strong>${time}</strong>
            </div>
        `)
        .join("");
}

document.addEventListener("DOMContentLoaded", () => {
    loadPrayerTimes();
});

// =====================================
// NEXT PRAYER COUNTDOWN — BY GURU
// =====================================

let prayerCountdownInterval = null;

function updateNextPrayerCountdown(prayerData) {
    const nameElement = document.getElementById("next-prayer-name");
    const timerElement = document.getElementById("next-prayer-timer");

    if (!nameElement || !timerElement) return;

    const prayerNames = ["Fajr", "Zuhr", "Asr", "Maghrib", "Isha"];

    function updateCountdown() {
        const now = new Date();
        let nextPrayer = null;
        let nextPrayerTime = null;

        for (const name of prayerNames) {
            const time = prayerData[name].split(" ")[0];
            const [hours, minutes] = time.split(":").map(Number);

            const prayerDate = new Date(now);
            prayerDate.setHours(hours, minutes, 0, 0);

            if (prayerDate > now) {
                nextPrayer = name;
                nextPrayerTime = prayerDate;
                break;
            }
        }

        if (!nextPrayer) {
            nextPrayer = "Fajr";
            nextPrayerTime = new Date(now);
            nextPrayerTime.setDate(nextPrayerTime.getDate() + 1);

            const [hours, minutes] = prayerData.Fajr
                .split(" ")[0].split(":").map(Number);

            nextPrayerTime.setHours(hours, minutes, 0, 0);
        }

        const difference = Math.max(0, nextPrayerTime - now);

        const hoursLeft = Math.floor(difference / 3600000);
        const minutesLeft = Math.floor((difference % 3600000) / 60000);
        const secondsLeft = Math.floor((difference % 60000) / 1000);

        nameElement.textContent = nextPrayer;
        timerElement.textContent =
            `${String(hoursLeft).padStart(2, "0")}:` +
            `${String(minutesLeft).padStart(2, "0")}:` +
            `${String(secondsLeft).padStart(2, "0")}`;
    }

    updateCountdown();

    if (prayerCountdownInterval) {
        clearInterval(prayerCountdownInterval);
    }

    prayerCountdownInterval = setInterval(updateCountdown, 1000);
}
// ========================================
// AYAH OF THE DAY — BY GURU
// ========================================

async function loadAyahOfTheDay() {
    const arabicElement = document.getElementById("ayah-arabic");
    const transliterationElement = document.getElementById("ayah-transliteration");
    const translationElement = document.getElementById("ayah-translation");
    const referenceElement = document.getElementById("ayah-reference");

    if (
        !arabicElement ||
        !transliterationElement ||
        !translationElement ||
        !referenceElement
    ) return;

    try {
        const ayahDate = new Date();

        const dayNumber = Math.floor(
            Date.UTC(
                ayahDate.getFullYear(),
                ayahDate.getMonth(),
                ayahDate.getDate()
            ) / 86400000
        );

        const ayahNumber = (dayNumber % 6236) + 1;

        const cacheKey = `guru-ayah-${ayahDate.getFullYear()}-${ayahDate.getMonth()}-${ayahDate.getDate()}`;

        const cachedAyah = localStorage.getItem(cacheKey);

        if (cachedAyah) {
            displayAyahOfTheDay(JSON.parse(cachedAyah));
            return;
        }

        arabicElement.textContent = "Loading...";
        transliterationElement.textContent = "Loading...";
        translationElement.textContent = "Loading...";

        const apiUrl =
            `https://api.alquran.cloud/v1/ayah/${ayahNumber}/editions/quran-uthmani,en.transliteration,en.sahih`;

        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("Ayah API request failed");
        }

        const result = await response.json();

        if (result.code !== 200 || !Array.isArray(result.data)) {
            throw new Error("Invalid Ayah data");
        }

        const editions = result.data;

        const arabic = editions.find(
            item => item.edition.identifier === "quran-uthmani"
        );

        const transliteration = editions.find(
            item => item.edition.identifier === "en.transliteration"
        );

        const translation = editions.find(
            item => item.edition.identifier === "en.sahih"
        );

        if (!arabic || !transliteration || !translation) {
            throw new Error("Required Ayah editions not found");
        }

        const ayahData = {
            arabic: arabic.text,
            transliteration: transliteration.text,
            translation: translation.text,
            surah: arabic.surah.englishName,
            ayah: arabic.numberInSurah
        };

        localStorage.setItem(cacheKey, JSON.stringify(ayahData));

        displayAyahOfTheDay(ayahData);

    } catch (error) {
        console.error("Ayah of the Day Error:", error);

        arabicElement.textContent = "Ayah could not be loaded.";
        transliterationElement.textContent = "Please check your internet connection.";
        translationElement.textContent = "";
        referenceElement.textContent = "Please refresh the page.";
    }
}

function displayAyahOfTheDay(data) {
    document.getElementById("ayah-arabic").textContent = data.arabic;

    document.getElementById("ayah-transliteration").textContent =
        data.transliteration;

    document.getElementById("ayah-translation").textContent =
        data.translation;

    document.getElementById("ayah-reference").textContent =
        `Surah ${data.surah} · Ayah ${data.ayah}`;
}

// Load today's Ayah
loadAyahOfTheDay();

// ========================================
// DIGITAL TASBEEH — BY GURU
// ========================================

function renderTasbeeh() {
    const container = document.getElementById("page-content");
    if (!container) return;

    let savedState = {};

    try {
        savedState = JSON.parse(
            localStorage.getItem("guru-tasbeeh-state") || "{}"
        );
    } catch (error) {
        savedState = {};
    }

    const zikrList = [
        { name: "SubhanAllah", arabic: "سُبْحَانَ اللّٰهِ" },
        { name: "Alhamdulillah", arabic: "الْحَمْدُ لِلّٰهِ" },
        { name: "Allahu Akbar", arabic: "اللّٰهُ أَكْبَرُ" },
        { name: "Astaghfirullah", arabic: "أَسْتَغْفِرُ اللّٰهَ" },
        { name: "La ilaha illallah", arabic: "لَا إِلَٰهَ إِلَّا اللّٰهُ" },
        { name: "SubhanAllahi wa bihamdihi", arabic: "سُبْحَانَ اللّٰهِ وَبِحَمْدِهِ" }
    ];

    const state = {
        zikr: zikrList.some(item => item.name === savedState.zikr)
            ? savedState.zikr : zikrList[0].name,
        count: Math.max(0, Number(savedState.count) || 0),
        target: [33, 99, 100].includes(Number(savedState.target))
            ? Number(savedState.target) : 33
    };

    container.innerHTML = `
        <div class="tasbeeh-page">

            <div class="tasbeeh-hero">
                <span class="tasbeeh-hero-icon">📿</span>
                <h2>Digital Tasbeeh</h2>
                <p>Your personal Dhikr counter</p>
            </div>

            <div class="tasbeeh-card">

                <label for="tasbeeh-zikr">SELECT ZIKR</label>

                <select id="tasbeeh-zikr">
                    ${zikrList.map(item => `
                        <option value="${item.name}"
                            ${item.name === state.zikr ? "selected" : ""}>
                            ${item.name}
                        </option>
                    `).join("")}
                </select>

                <div id="tasbeeh-arabic" class="tasbeeh-arabic"></div>

                <div class="tasbeeh-counter">
                    <span class="tasbeeh-count-label">YOUR COUNT</span>
                    <div id="tasbeeh-count">${state.count}</div>
                    <span id="tasbeeh-target-label">Target: ${state.target}</span>
                </div>

                <div class="tasbeeh-progress">
                    <div id="tasbeeh-progress-bar"></div>
                </div>

                <p id="tasbeeh-progress-text"></p>

                <div class="tasbeeh-targets">
                    <span>SET TARGET</span>
                    <div>
                        <button class="tasbeeh-target-btn" data-target="33">33</button>
                        <button class="tasbeeh-target-btn" data-target="99">99</button>
                        <button class="tasbeeh-target-btn" data-target="100">100</button>
                    </div>
                </div>

                <button id="tasbeeh-add" class="tasbeeh-add-btn">
                    + 
                </button>

                <p class="tasbeeh-tap-text">Tap to count</p>

                <button id="tasbeeh-reset" class="tasbeeh-reset-btn">
                    ↻ Reset Counter
                </button>

                <p class="tasbeeh-saved">✓ Your count is automatically saved</p>

            </div>
        </div>
    `;

    const zikrSelect = document.getElementById("tasbeeh-zikr");
    const countElement = document.getElementById("tasbeeh-count");
    const targetLabel = document.getElementById("tasbeeh-target-label");
    const progressBar = document.getElementById("tasbeeh-progress-bar");
    const progressText = document.getElementById("tasbeeh-progress-text");
    const arabicElement = document.getElementById("tasbeeh-arabic");

    function saveState() {
        localStorage.setItem("guru-tasbeeh-state", JSON.stringify(state));
    }

    function updateDisplay() {
        const selected = zikrList.find(item => item.name === state.zikr);
        const percentage = Math.min((state.count / state.target) * 100, 100);

        countElement.textContent = state.count;
        targetLabel.textContent = `Target: ${state.target}`;
        arabicElement.textContent = selected.arabic;
        progressBar.style.width = `${percentage}%`;

        progressText.textContent = state.count >= state.target
            ? "Target completed! Alhamdulillah."
            : `${state.target - state.count} remaining`;

        document.querySelectorAll(".tasbeeh-target-btn").forEach(button => {
            button.classList.toggle(
                "active",
                Number(button.dataset.target) === state.target
            );
        });

        saveState();
    }

    document.getElementById("tasbeeh-add").addEventListener("click", () => {
        state.count++;
        updateDisplay();
    });

    document.getElementById("tasbeeh-reset").addEventListener("click", () => {
        state.count = 0;
        updateDisplay();
    });

    zikrSelect.addEventListener("change", () => {
        state.zikr = zikrSelect.value;
        state.count = 0;
        updateDisplay();
    });

    document.querySelectorAll(".tasbeeh-target-btn").forEach(button => {
        button.addEventListener("click", () => {
            state.target = Number(button.dataset.target);
            updateDisplay();
        });
    });

    updateDisplay();
}

/* ========================================
   DAILY DUAS — BY GURU
======================================== */

const dailyDuaCategories = [
    {
        id: "morning",
        name: "Morning Duas",
        icon: "🌅",
        description: "Subah padhne wali Duas"
    },
    {
        id: "evening",
        name: "Evening Duas",
        icon: "🌙",
        description: "Shaam padhne wali Duas"
    },
    {
        id: "daily",
        name: "Daily Life Duas",
        icon: "🤲",
        description: "Rozmarra zindagi ki Duas"
    },
    {
        id: "eating",
        name: "Eating & Drinking",
        icon: "🍽️",
        description: "Khana aur peene ki Duas"
    },
    {
        id: "travel",
        name: "Travel Duas",
        icon: "✈️",
        description: "Safar ki Duas"
    },
    {
        id: "sleep",
        name: "Sleeping & Waking",
        icon: "🛏️",
        description: "Sone aur uthne ki Duas"
    },
    {
        id: "protection",
        name: "Protection Duas",
        icon: "🛡️",
        description: "Hifazat ki Duas"
    },
    {
        id: "mosque",
        name: "Mosque Duas",
        icon: "🕌",
        description: "Masjid me dakhil hone aur nikalne ki Duas"
    },
    {
        id: "graveyard",
        name: "Graveyard Duas",
        icon: "🪦",
        description: "Qabristan jaane par padhi jane wali Duas"
    },
    {
        id: "islamic-occasions",
        name: "Islamic Occasions",
        icon: "🌙",
        description: "Khaas Islami maukon ki Duas"
    }
];


const dailyDuas = [
    {
        category: "daily",
        title: "Before Starting Anything",
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        pronunciation: "Bismillahir-Rahmanir-Raheem",
        english: "In the name of Allah, the Most Gracious, the Most Merciful.",
        hindi: "Allah ke naam se shuru, jo bahut Meherban aur Nihayat Raham karne wala hai.",
        reference: "Quran · Surah Al-Fatihah 1:1"
    },
    {
        category: "eating",
        title: "Before Eating",
        arabic: "بِسْمِ اللَّهِ",
        pronunciation: "Bismillah",
        english: "In the name of Allah.",
        hindi: "Allah ke naam se.",
        reference: "Sunan Abi Dawud 3767"
    },
    {
        category: "eating",
        title: "After Eating",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        pronunciation: "Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",
        english: "All praise belongs to Allah who fed me this and provided it for me without any power or strength from me.",
        hindi: "Tamam tareef Allah ke liye hai jisne mujhe ye khana diya aur meri apni taqat ke baghair rizq diya.",
        reference: "Jami at-Tirmidhi 3458"
    },
    {
        category: "sleep",
        title: "Before Sleeping",
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        pronunciation: "Bismika Allahumma amootu wa ahya.",
        english: "In Your name, O Allah, I die and I live.",
        hindi: "Ae Allah! Tere naam ke saath main sota hoon aur jaagta hoon.",
        reference: "Sahih al-Bukhari 6324"
    },
    {
        category: "sleep",
        title: "After Waking Up",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        pronunciation: "Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushoor.",
        english: "All praise belongs to Allah who gave us life after causing us to die, and to Him is the resurrection.",
        hindi: "Allah ka shukr hai jisne humein neend ke baad jagaya, aur Usi ki taraf lautna hai.",
        reference: "Sahih al-Bukhari 6324"
    },
    {
        category: "travel",
        title: "Dua When Travelling",
        arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
        pronunciation: "Subhanalladhi sakhkhara lana hadha wa ma kunna lahu muqrinin. Wa inna ila Rabbina lamunqaliboon.",
        english: "Glory be to the One who has subjected this to us, and we could not have controlled it ourselves. Surely, to our Lord we will return.",
        hindi: "Paak hai Woh jisne is sawari ko hamare qaboo mein diya. Aur humein apne Rab ki taraf lautna hai.",
        reference: "Quran · Surah Az-Zukhruf 43:13–14"
    },
    {
        category: "daily",
        title: "Entering the Home",
        arabic: "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        pronunciation: "Bismillahi walajna wa bismillahi kharajna wa 'alallahi Rabbina tawakkalna.",
        english: "In the name of Allah we enter, in the name of Allah we leave, and upon our Lord we rely.",
        hindi: "Allah ke naam se hum dakhil hue, Allah ke naam se nikle aur apne Rab par bharosa kiya.",
        reference: "Sunan Abi Dawud 5096"
    },
    {
        category: "daily",
        title: "Leaving the Home",
        arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        pronunciation: "Bismillahi tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah.",
        english: "In the name of Allah, I place my trust in Allah. There is no power or strength except through Allah.",
        hindi: "Allah ke naam se, maine Allah par bharosa kiya. Taqat aur quwwat sirf Allah ki taraf se hai.",
        reference: "Sunan Abi Dawud 5095"
    },
    {
        category: "mosque",
        title: "Entering the Mosque",
        arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        pronunciation: "Allahumma-ftah li abwaba rahmatik.",
        english: "O Allah, open the gates of Your mercy for me.",
        hindi: "Ae Allah! Mere liye apni rahmat ke darwaze khol de.",
        reference: "Sahih Muslim 713a"
    },
    {
        category: "mosque",
        title: "Leaving the Mosque",
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
        pronunciation: "Allahumma inni as'aluka min fadlik.",
        english: "O Allah, I ask You for Your bounty.",
        hindi: "Ae Allah! Main Tujhse tera fazl maangta hoon.",
        reference: "Sahih Muslim 713a"
    },
    {
        category: "graveyard",
        title: "Entering the Graveyard",
        arabic: "السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَلَاحِقُونَ أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ",
        pronunciation: "As-salamu alaykum ahlad-diyari minal-mu'minina wal-muslimin, wa inna in sha Allahu bikum lahiqun. As'alullaha lana wa lakumul-afiyah.",
        english: "Peace be upon you, inhabitants of these homes, among the believers and Muslims. We will join you, if Allah wills. I ask Allah for well-being for us and for you.",
        hindi: "Ae momin aur musalman qabron walo! Tum par salam ho. InshaAllah hum bhi tumse milne wale hain. Main Allah se apne aur tumhare liye afiyat maangta hoon.",
        reference: "Sahih Muslim 975"
    },


{
    category: "graveyard",
    title: "Dua for Forgiveness of the Deceased",
    arabic: "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ وَلَا تَجْعَلْ فِي قُلُوبِنَا غِلًّا لِلَّذِينَ آمَنُوا رَبَّنَا إِنَّكَ رَءُوفٌ رَحِيمٌ",
    pronunciation: "Rabbana ighfir lana wa li ikhwanina alladhina sabaquna bil-imani wa la taj'al fi qulubina ghillan lilladhina amanu rabbana innaka ra'ufur raheem.",
    english: "Our Lord, forgive us and our brothers who preceded us in faith. Our Lord, You are Most Kind and Merciful.",
    hindi: "Ae hamare Rab! Humein aur humse pehle iman lane wale hamare bhaiyon ko maaf farma. Beshak Tu bahut Meherban aur Raham karne wala hai.",
    reference: "Quran · Surah Al-Hashr 59:10"
},


    {
        category: "protection",
        title: "Seeking Protection",
        arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        pronunciation: "A'udhu bi kalimatillahit-tammati min sharri ma khalaq.",
        english: "I seek refuge in the perfect words of Allah from the evil of what He has created.",
        hindi: "Main Allah ke mukammal kalimaat ke zariye uski makhlooq ke shar se panah maangta hoon.",
        reference: "Sahih Muslim 2708"
    },
    {
        category: "morning",
        title: "Morning Remembrance",
        arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
        pronunciation: "Asbahna wa asbahal-mulku lillahi walhamdu lillah.",
        english: "We have entered the morning, and all dominion belongs to Allah. All praise belongs to Allah.",
        hindi: "Humne subah ki aur tamam hukumat Allah hi ki hai. Saari tareef Allah ke liye hai.",
        reference: "Sahih Muslim 2723"
    },
    {
        category: "evening",
        title: "Evening Remembrance",
        arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ",
        pronunciation: "Amsayna wa amsal-mulku lillahi walhamdu lillah.",
        english: "We have entered the evening, and all dominion belongs to Allah. All praise belongs to Allah.",
        hindi: "Humne shaam ki aur tamam hukumat Allah hi ki hai. Saari tareef Allah ke liye hai.",
        reference: "Sahih Muslim 2723"
    },
    {
        category: "protection",
        title: "Dua for Forgiveness",
        arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
        pronunciation: "Rabbighfir li wa tub 'alayya innaka antat-Tawwabur-Raheem.",
        english: "My Lord, forgive me and accept my repentance. Surely, You are the Accepter of repentance, the Most Merciful.",
        hindi: "Ae mere Rab! Mujhe maaf farma aur meri tauba qubool farma. Beshak Tu Tauba qubool karne wala, Raham karne wala hai.",
        reference: "Sunan Abi Dawud 1516"
    },
    {
        category: "islamic-occasions",
        title: "Dua for Laylat al-Qadr",
        arabic: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي",
        pronunciation: "Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni.",
        english: "O Allah, You are the Pardoner and love to pardon, so pardon me.",
        hindi: "Ae Allah! Beshak Tu maaf karne wala hai aur maafi ko pasand karta hai, pas mujhe maaf farma.",
        reference: "Jami at-Tirmidhi 3513"
    }
];



attachDuaButtons();
function renderDailyDuas() {
    const container = document.getElementById("page-content");
    if (!container) return;

    container.innerHTML = `
        <div class="daily-duas-page">

            <div class="duas-hero">
                <div class="duas-hero-icon">🤲</div>
                <h2>Daily Duas Collection</h2>
                <p>Remember Allah throughout your day</p>
                <span>DAILY ISLAMIC REMINDERS</span>
            </div>

            <div class="duas-category-grid">
                ${dailyDuaCategories.map(category => `
                    <button class="duas-category-card"
                        data-category="${category.id}">
                        <span class="duas-category-icon">${category.icon}</span>
                        <strong>${category.name}</strong>
                        <small>${category.description}</small>
                    </button>
                `).join("")}
            </div>

            <div id="duas-content">
                <div class="duas-section-title">
                    <h3>All Duas</h3>
                    <p>Select a category to explore</p>
                </div>
                ${renderDuaCards(dailyDuas)}
            </div>

            <div id="dua-detail-view" hidden></div>

        </div>
    `;

    function attachDetailClicks(duas) {
        container.querySelectorAll(".dua-card").forEach(card => {
            card.style.cursor = "pointer";

            card.addEventListener("click", event => {
                if (event.target.closest(".dua-copy-btn")) return;

                const title = card.querySelector(
                    ".dua-card-heading strong"
                )?.textContent;

                const dua = duas.find(item => item.title === title);

                if (dua) openDuaDetail(dua);
            });
        });
    }

        container.querySelectorAll(".duas-category-card").forEach(button => {
        button.addEventListener("click", () => {
            const categoryId = button.dataset.category;

            const category = dailyDuaCategories.find(
                item => item.id === categoryId
            );

            const filteredDuas = dailyDuas.filter(
                dua => dua.category === categoryId
            );

            container.querySelectorAll(".duas-category-card")
                .forEach(card => card.classList.remove("active"));

            button.classList.add("active");

            const content = container.querySelector("#duas-content");

           content.innerHTML = `
    <div class="duas-section-title">
        <h3>${category.icon} ${category.name}</h3>
        <p>${filteredDuas.length} Duas available</p>
    </div>

    ${categoryId === "graveyard" ? renderGraveyardGuide() : ""}

    ${renderDuaCards(filteredDuas)}
`;

            attachDuaButtons();
            attachDetailClicks(filteredDuas);
        });
    });

    attachDuaButtons();
    attachDetailClicks(dailyDuas);
}

function openDuaDetail(dua) {
    const content = document.getElementById("duas-content");
    const categories = document.querySelector(".duas-category-grid");
    const hero = document.querySelector(".duas-hero");
    const detail = document.getElementById("dua-detail-view");

    if (!content || !detail || !categories || !hero) return;

    content.hidden = true;
    categories.hidden = true;
    hero.hidden = true;

    detail.hidden = false;

    detail.innerHTML = `
        <div class="dua-detail-page">

            <button class="dua-back-btn" id="dua-back-btn">
                ← Back to Duas
            </button>

            <div class="dua-detail-mosque">
                <div class="dua-detail-overlay">
                    <span>☪ DAILY ISLAMIC REMINDER</span>
                    <div class="dua-detail-moon">🌙</div>
                    <h2>${dua.title}</h2>
                    <p>Remember Allah in every moment</p>
                </div>
            </div>

            <div class="dua-detail-card">

                <div class="dua-detail-label">THE BEAUTIFUL DU'A</div>

                <div class="dua-detail-arabic" dir="rtl">
                    ${dua.arabic}
                </div>

                <div class="dua-detail-section">
                    <span>PRONUNCIATION</span>
                    <p>${dua.pronunciation}</p>
                </div>

                <div class="dua-detail-section">
                    <span>ENGLISH MEANING</span>
                    <p>${dua.english}</p>
                </div>

                <div class="dua-detail-section">
                    <span>HINDI MEANING</span>
                    <p>${dua.hindi}</p>
                </div>

                <div class="dua-detail-reference">
                    📖 ${dua.reference}
                </div>

                <button class="dua-detail-copy" id="dua-detail-copy">
                    📋 Copy Complete Dua
                </button>

            </div>
        </div>
    `;

    document.getElementById("dua-back-btn").addEventListener("click", () => {
        detail.hidden = true;
        content.hidden = false;
        categories.hidden = false;
        hero.hidden = false;
    });

    document.getElementById("dua-detail-copy").addEventListener("click", async event => {
        const text = [
            dua.title,
            dua.arabic,
            dua.pronunciation,
            dua.english,
            dua.hindi,
            dua.reference
        ].join("\n\n");

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();

                const copied = document.execCommand("copy");
                textarea.remove();

                if (!copied) throw new Error("Copy failed");
            }

            event.target.textContent = "✓ Copied!";
        } catch (error) {
            event.target.textContent = "Copy unavailable";
        }
    });
}


function renderDuaCards(duas) {
    if (!duas.length) {
        return `<p>No Duas available in this category yet.</p>`;
    }

    return duas.map((dua, index) => `
        <article class="dua-card">
            <div class="dua-card-heading">
                <span>DUA ${index + 1}</span>
                <strong>${dua.title}</strong>
            </div>

            <div class="dua-arabic" dir="rtl">${dua.arabic}</div>

            <div class="dua-info">
                <span>PRONUNCIATION</span>
                <p>${dua.pronunciation}</p>
            </div>

            <div class="dua-info">
                <span>ENGLISH MEANING</span>
                <p>${dua.english}</p>
            </div>

            <div class="dua-info">
                <span>HINDI MEANING</span>
                <p>${dua.hindi}</p>
            </div>

            <div class="dua-reference">${dua.reference}</div>

            <button class="dua-copy-btn" data-dua-index="${index}">
                📋 Copy Dua
            </button>
        </article>
    `).join("");
}


function renderGraveyardGuide() {
    return `
        <section class="graveyard-guide">

            <h2>🪦 Graveyard Visit Guide</h2>
            <p>Qabristan jaane se lekar wapas aane tak ki rehnumai.</p>

         <div class="graveyard-guide-card">
    <h3>1. Ghar se Nikalte Waqt</h3>

    <p><strong>Arabic:</strong></p>
    <p dir="rtl" class="dua-arabic">
        بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ
    </p>

    <p><strong>Roman Pronunciation:</strong></p>
    <p>Bismillahi, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah.</p>

    <p><strong>Hindi Meaning:</strong></p>
    <p>Allah ke naam se, maine Allah par bharosa kiya. Allah ki madad ke bina na koi taqat hai aur na koi quwwat.</p>

    <p><strong>Reference:</strong> Sunan Abi Dawud 5095</p>
</div>

          <div class="graveyard-guide-card">
    <h3>2. Qabristan Pahunchne Par</h3>

    <p><strong>Arabic:</strong></p>
    <p dir="rtl" class="dua-arabic">
        السَّلَامُ عَلَيْكُمْ أَهْلَ الدِّيَارِ مِنَ الْمُؤْمِنِينَ وَالْمُسْلِمِينَ وَإِنَّا إِنْ شَاءَ اللَّهُ بِكُمْ لَلَاحِقُونَ أَسْأَلُ اللَّهَ لَنَا وَلَكُمُ الْعَافِيَةَ
    </p>

    <p><strong>Roman Pronunciation:</strong></p>
    <p>Assalamu alaikum ahlad-diyari minal-mu'mineena wal-muslimeen, wa inna in sha Allahu bikum lahiqun. As'alullaha lana wa lakumul-afiyah.</p>

    <p><strong>Hindi Meaning:</strong></p>
    <p>Aye momin aur musalman qabron mein rehne walo! Tum par salam ho. InshaAllah hum bhi tumse milne wale hain. Main Allah se apne aur tumhare liye aafiyat maangta hoon.</p>

    <p><strong>Reference:</strong> Sahih Muslim 975</p>
</div>

          <div class="graveyard-guide-card">
    <h3>3. Qabr Ke Paas — Marhoom Ke Liye Dua</h3>

    <p><strong>Arabic:</strong></p>
    <p dir="rtl" class="dua-arabic">
        اللَّهُمَّ اغْفِرْ لَهُ وَارْحَمْهُ وَعَافِهِ وَاعْفُ عَنْهُ
    </p>

    <p><strong>Roman Pronunciation:</strong></p>
    <p>Allahummaghfir lahu warhamhu wa 'afihi wa'fu 'anhu.</p>

    <p><strong>Hindi Meaning:</strong></p>
    <p>Aye Allah! Unki maghfirat farma, un par rahmat farma, unhe aafiyat ata farma aur unhe maaf farma.</p>

    <p><strong>Note:</strong> Ye dua marhoom mard ke liye hai. Marhooma aurat ke liye Arabic mein <span dir="rtl">لَهَا</span> aur <span dir="rtl">عَنْهَا</span> istemal hota hai.</p>

    <p><strong>Reference:</strong> Sahih Muslim 963</p>
</div>

           <div class="graveyard-guide-card">
    <h3>4. Quran Ki Tilawat Aur Dua</h3>

    <p><strong>Kya padh sakte hain?</strong></p>
    <p>Quran ki tilawat kar sakte hain, jaise Surah Al-Fatiha, Surah Al-Ikhlas aur Quran ki doosri suratein.</p>

    <p><strong>Tilawat ke baad dua:</strong></p>
    <p dir="rtl" class="dua-arabic">
        اللَّهُمَّ اغْفِرْ لَهُمْ وَارْحَمْهُمْ
    </p>

    <p><strong>Roman Pronunciation:</strong></p>
    <p>Allahummaghfir lahum warhamhum.</p>

    <p><strong>Hindi Meaning:</strong></p>
    <p>Aye Allah! Un sabki maghfirat farma aur un par rahmat farma.</p>

    <p><strong>Important:</strong> Qabr par Quran padhne aur uska sawab pahunchane ke masle mein ulama ka ikhtilaf hai. Ise sabke liye lazmi Sunnat na samjhein.</p>
</div>

          <div class="graveyard-guide-card">
    <h3>5. Qabristan Se Wapas Aate Waqt</h3>

    <p><strong>Kya padhna chahiye?</strong></p>
    <p>Wapas aate waqt Allah ka zikr aur istighfar kar sakte hain.</p>

    <p><strong>Istighfar — Arabic:</strong></p>
    <p dir="rtl" class="dua-arabic">
        أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ
    </p>

    <p><strong>Roman Pronunciation:</strong></p>
    <p>Astaghfirullaha wa atoobu ilayh.</p>

    <p><strong>Hindi Meaning:</strong></p>
    <p>Main Allah se maghfirat maangta hoon aur Usi ki taraf tauba karta hoon.</p>

    <p><strong>Note:</strong> Ye aam istighfar hai, qabristan se nikalne ki koi khaas fixed masnoon dua nahi.</p>
</div>

            <div class="graveyard-guide-note">
                <strong>Important:</strong>
                Qabristan mein adab ka khayal rakhein.
                Qabron par na baithein, na un par chalein,
                aur Allah hi se dua maangein.
            </div>

        </section>
    `;
}


function attachDuaButtons() {
    const container = document.getElementById("duas-content");
    if (!container) return;

    container.querySelectorAll(".duas-category-card").forEach(button => {
        button.addEventListener("click", async () => {
            const card = button.closest(".dua-card");
            if (!card) return;

            const text = [
                card.querySelector(".dua-card-heading strong")?.textContent || "",
                card.querySelector(".dua-arabic")?.textContent || "",
                ...Array.from(card.querySelectorAll(".dua-info"))
                    .map(info => info.innerText),
                card.querySelector(".dua-reference")?.textContent || ""
            ].join("\n\n");

            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(text);
                } else {
                    const textarea = document.createElement("textarea");
                    textarea.value = text;
                    textarea.style.position = "fixed";
                    textarea.style.opacity = "0";
                    document.body.appendChild(textarea);
                    textarea.select();

                    const copied = document.execCommand("copy");
                    textarea.remove();

                    if (!copied) throw new Error("Copy failed");
                }

                button.textContent = "✓ Copied!";
                setTimeout(() => {
                    button.textContent = "📋 Copy Dua";
                }, 1800);

            } catch (error) {
                button.textContent = "Copy unavailable";
            }
        });
    });
}


/* ========================================
   ISLAMIC KNOWLEDGE & QUIZ — BY GURU
======================================== */

const islamicQuizData = [
    {
        category: "quran",
        question: "How many Surahs are there in the Holy Quran?",
        options: ["110", "112", "114", "116"],
        answer: 2,
        explanation: "The Holy Quran contains 114 Surahs."
    },
    {
        category: "quran",
        question: "Which is the first Surah of the Quran?",
        options: ["Al-Baqarah", "Al-Fatihah", "Al-Ikhlas", "An-Nas"],
        answer: 1,
        explanation: "Surah Al-Fatihah is the first Surah of the Quran."
    },
    {
        category: "quran",
        question: "Which Surah is the longest in the Quran?",
        options: ["Al-Imran", "An-Nisa", "Al-Baqarah", "Al-Maidah"],
        answer: 2,
        explanation: "Surah Al-Baqarah is the longest Surah."
    },
    {
        category: "quran",
        question: "Which Surah is known as the Heart of the Quran?",
        options: ["Yaseen", "Al-Falaq", "Al-Kahf", "Ar-Rahman"],
        answer: 0,
        explanation: "Surah Yaseen is popularly known by this title."
    },
    {
        category: "quran",
        question: "Which month was the Quran first revealed in?",
        options: ["Muharram", "Rajab", "Ramadan", "Shawwal"],
        answer: 2,
        explanation: "The Quran's revelation began in Ramadan."
    },
    {
        category: "hadith",
        question: "What does Hadith refer to?",
        options: [
            "Stories of kings",
            "Reports about the Prophet's words and actions",
            "A type of prayer",
            "A calendar"
        ],
        answer: 1,
        explanation: "Hadith reports the sayings, actions and approvals of Prophet Muhammad ﷺ."
    },
    {
        category: "hadith",
        question: "Which collection is known as Sahih al-Bukhari?",
        options: [
            "A Quran translation",
            "A Hadith collection",
            "A history book",
            "A prayer book"
        ],
        answer: 1,
        explanation: "Sahih al-Bukhari is a famous Hadith collection."
    },
    {
        category: "hadith",
        question: "What is the meaning of Sunnah?",
        options: [
            "The Prophet's example and way",
            "A month",
            "A place",
            "A language"
        ],
        answer: 0,
        explanation: "Sunnah refers to the Prophet's example, teachings and way."
    },
    {
        category: "seerah",
        question: "In which city was Prophet Muhammad ﷺ born?",
        options: ["Madinah", "Makkah", "Taif", "Jerusalem"],
        answer: 1,
        explanation: "Prophet Muhammad ﷺ was born in Makkah."
    },
    {
        category: "seerah",
        question: "What was the name of the Prophet's father?",
        options: ["Abu Talib", "Abdullah", "Abdul Muttalib", "Hamza"],
        answer: 1,
        explanation: "His father's name was Abdullah ibn Abdul Muttalib."
    },
    {
        category: "seerah",
        question: "What was the name of the cave where the first revelation came?",
        options: ["Thawr", "Hira", "Uhud", "Safaa"],
        answer: 1,
        explanation: "The first revelation came in the Cave of Hira."
    },
    {
        category: "seerah",
        question: "What was the migration from Makkah to Madinah called?",
        options: ["Hijrah", "Hajj", "Umrah", "Jihad"],
        answer: 0,
        explanation: "The migration is known as Hijrah."
    },
    {
        category: "prayer",
        question: "How many obligatory daily prayers are there?",
        options: ["3", "4", "5", "6"],
        answer: 2,
        explanation: "Muslims are obligated to perform five daily prayers."
    },
    {
        category: "prayer",
        question: "How many Farz Rak'ahs are in Fajr prayer?",
        options: ["2", "3", "4", "5"],
        answer: 0,
        explanation: "Fajr has 2 obligatory Farz Rak'ahs."
    },
    {
        category: "prayer",
        question: "Which direction do Muslims face during Salah?",
        options: ["North", "South", "Qiblah", "East"],
        answer: 2,
        explanation: "Muslims face towards the Kaaba in Makkah."
    },
    {
        category: "prayer",
        question: "What is the call to prayer called?",
        options: ["Iqamah", "Adhan", "Khutbah", "Tasbeeh"],
        answer: 1,
        explanation: "The call announcing prayer time is called Adhan."
    }
];

const islamicQuizCategories = [
    {
        id: "quran",
        title: "Quran Quiz",
        icon: "📖",
        description: "Test your Quran knowledge"
    },
    {
        id: "hadith",
        title: "Hadith Quiz",
        icon: "📚",
        description: "Learn about Hadith"
    },
    {
        id: "seerah",
        title: "Seerah Quiz",
        icon: "🕌",
        description: "Learn about the Prophet ﷺ"
    },
    {
        id: "prayer",
        title: "Namaz Quiz",
        icon: "🤲",
        description: "Test your prayer knowledge"
    }
];

let currentQuizQuestions = [];
let currentQuizIndex = 0;
let currentQuizScore = 0;
let currentQuizAnswered = false;

function renderIslamicQuiz() {
    const container = document.getElementById("page-content");
    if (!container) return;

    container.innerHTML = `
        <div class="islamic-quiz-page">

            <div class="quiz-hero">
                <div class="quiz-hero-icon">🧠</div>
                <h2>Islamic Knowledge & Quiz</h2>
                <p>Learn something new every day</p>
                <span>LEARN • TEST • IMPROVE</span>
            </div>

            <div id="quiz-main-content">
                <div class="quiz-section-heading">
                    <h3>Choose Your Quiz</h3>
                    <p>Select a topic to begin learning</p>
                </div>

                <div class="quiz-category-grid">
                    ${islamicQuizCategories.map(category => `
                        <button class="quiz-category-card"
                            data-category="${category.id}">
                            <span>${category.icon}</span>
                            <strong>${category.title}</strong>
                            <small>${category.description}</small>
                        </button>
                    `).join("")}
                </div>

                <div class="quiz-info-card">
                    <strong>📌 How to Play</strong>
                    <p>Choose the correct answer from four options. Each correct answer earns one point. Read the explanation after every question.</p>
                </div>
            </div>
        </div>
    `;

    container.querySelectorAll(".quiz-category-card").forEach(button => {
        button.addEventListener("click", () => {
            startIslamicQuiz(button.dataset.category);
        });
    });
}

function startIslamicQuiz(category) {
    currentQuizQuestions = islamicQuizData.filter(
        question => question.category === category
    );

    currentQuizQuestions = [...currentQuizQuestions].sort(
        () => Math.random() - 0.5
    );

    currentQuizIndex = 0;
    currentQuizScore = 0;
    currentQuizAnswered = false;

    renderQuizQuestion();
}

function renderQuizQuestion() {
    const content = document.getElementById("quiz-main-content");
    if (!content) return;

    if (currentQuizIndex >= currentQuizQuestions.length) {
        renderQuizResult();
        return;
    }

    const question = currentQuizQuestions[currentQuizIndex];

    content.innerHTML = `
        <div class="quiz-question-card">

            <button class="quiz-back-btn" id="quiz-back">
                ← All Categories
            </button>

            <div class="quiz-progress-info">
                <span>Question ${currentQuizIndex + 1} of ${currentQuizQuestions.length}</span>
                <span>Score: ${currentQuizScore}</span>
            </div>

            <div class="quiz-progress-bar">
                <div style="width:${((currentQuizIndex + 1) / currentQuizQuestions.length) * 100}%"></div>
            </div>

            <h3 class="quiz-question">${question.question}</h3>

            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <button class="quiz-option" data-answer="${index}">
                        <span>${String.fromCharCode(65 + index)}</span>
                        ${option}
                    </button>
                `).join("")}
            </div>

            <div id="quiz-feedback"></div>

            <button id="quiz-next" class="quiz-next-btn" hidden>
                Next Question →
            </button>
        </div>
    `;

    document.getElementById("quiz-back").addEventListener("click", () => {
        renderIslamicQuiz();
    });

    content.querySelectorAll(".quiz-option").forEach(button => {
        button.addEventListener("click", () => {
            checkQuizAnswer(Number(button.dataset.answer));
        });
    });

    document.getElementById("quiz-next").addEventListener("click", () => {
        currentQuizIndex++;
        currentQuizAnswered = false;
        renderQuizQuestion();
    });
}

function checkQuizAnswer(selectedAnswer) {
    if (currentQuizAnswered) return;

    currentQuizAnswered = true;

    const question = currentQuizQuestions[currentQuizIndex];
    const correct = selectedAnswer === question.answer;

    if (correct) currentQuizScore++;

    document.querySelectorAll(".quiz-option").forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        } else if (index === selectedAnswer) {
            button.classList.add("incorrect");
        }
    });

    const feedback = document.getElementById("quiz-feedback");

    feedback.innerHTML = `
        <div class="quiz-explanation ${correct ? "correct" : "incorrect"}">
            <strong>${correct ? "✓ Correct Answer!" : "✗ Correct answer shown above"}</strong>
            <p>${question.explanation}</p>
        </div>
    `;

    const nextButton = document.getElementById("quiz-next");
    nextButton.hidden = false;

    nextButton.textContent =
        currentQuizIndex === currentQuizQuestions.length - 1
            ? "See My Result →"
            : "Next Question →";
}

function renderQuizResult() {
    const content = document.getElementById("quiz-main-content");
    if (!content) return;

    const total = currentQuizQuestions.length;
    const percentage = Math.round((currentQuizScore / total) * 100);

    let message = "Keep learning! Every step brings more knowledge.";

    if (percentage === 100) {
        message = "Excellent! You answered every question correctly.";
    } else if (percentage >= 70) {
        message = "Great work! You have learned a lot.";
    } else if (percentage >= 40) {
        message = "Good effort! Keep improving your knowledge.";
    }

    content.innerHTML = `
        <div class="quiz-result-card">
            <div class="quiz-result-icon">🏆</div>
            <h2>Quiz Completed!</h2>

            <div class="quiz-result-score">${currentQuizScore}/${total}</div>

            <h3>${percentage}% Correct</h3>

            <p>${message}</p>

            <button id="quiz-retry" class="quiz-next-btn">
                ↻ Try Again
            </button>

            <button id="quiz-home" class="quiz-back-btn">
                All Categories
            </button>
        </div>
    `;

    document.getElementById("quiz-retry").addEventListener("click", () => {
        startIslamicQuiz(currentQuizQuestions[0].category);
    });

    document.getElementById("quiz-home").addEventListener("click", () => {
        renderIslamicQuiz();
    });
}
// ========================================
// QIBLA FINDER — BY GURU
// ========================================

function renderQiblaFinder() {
    const content = document.getElementById("page-content");
    if (!content) return;

    content.innerHTML = `
        <div class="qibla-page">
            <div class="qibla-hero">
                <div class="qibla-icon">🧭</div>
                <h2>Qibla Finder</h2>
                <p>Find the direction of the Holy Kaaba</p>
            </div>

            <div class="qibla-card">
                <div class="qibla-compass" id="qibla-compass">
                    <div class="compass-north">N</div>
                    <div class="compass-east">E</div>
                    <div class="compass-south">S</div>
                    <div class="compass-west">W</div>
                    <div class="compass-needle" id="qibla-needle">
                        <span>▲</span>
                        <span>▼</span>
                    </div>
                    <div class="compass-center">🕋</div>
                </div>

                <div class="qibla-direction" id="qibla-direction">
                    --°
                </div>

                <div class="qibla-indicator" id="qibla-indicator">
                   🕋 Qibla direction will appear here
                </div>

                <p class="qibla-status" id="qibla-status">
                    Location permission is required.
                </p>

                <button class="qibla-button" id="qibla-start">
                    📍 Find Qibla Direction
                </button>

                <p class="qibla-note">
                    Keep your phone flat and away from magnetic objects.
                    Calibrate your compass if the direction seems inaccurate.
                </p>
            </div>
        </div>
    `;

   document.getElementById("qibla-start").onclick = function () {
    console.log("Qibla button clicked");
    findQiblaDirection();
};
}

// ========================================
// REAL-TIME DEVICE COMPASS
// ========================================

async function startRealTimeCompass() {
    const status = document.getElementById("qibla-status");

    if (!window.isSecureContext) {
        status.textContent = "Compass requires a secure HTTPS connection.";
        return;
    }

    if (!("DeviceOrientationEvent" in window)) {
        status.textContent = "Your browser does not support compass sensors.";
        return;
    }

    // iPhone permission
    if (
        typeof DeviceOrientationEvent.requestPermission === "function"
    ) {
        try {
            const permission =
                await DeviceOrientationEvent.requestPermission();

            if (permission !== "granted") {
                status.textContent = "Compass permission was denied.";
                return;
            }
        } catch (error) {
            status.textContent = "Unable to access compass permission.";
            return;
        }
    }

    if (compassListening) return;

    function handleOrientation(event) {
        let heading = null;

        // Android Chrome
        if (typeof event.webkitCompassHeading === "number") {
            heading = event.webkitCompassHeading;
        }
        // Other supported browsers
        else if (typeof event.alpha === "number") {
            heading = (360 - event.alpha) % 360;
        }

        if (heading === null || !Number.isFinite(heading)) {
            status.textContent = "Compass sensor data is unavailable.";
            return;
        }

        currentCompassHeading = heading;

        updateQiblaCompass();

        status.textContent =
            "Live compass active · " + heading.toFixed(1) + "°";
    }

    window.addEventListener(
        "deviceorientation",
        handleOrientation
    );

    compassListening = true;
}



// ========================================
// REAL-TIME QIBLA COMPASS
// ========================================

let currentQiblaBearing = null;
let currentCompassHeading = null;
let compassListening = false;

function updateQiblaCompass() {
    if (
        currentQiblaBearing === null ||
        currentCompassHeading === null
    ) return;

    const relativeDirection =
        (currentQiblaBearing - currentCompassHeading + 360) % 360;

    const needle = document.getElementById("qibla-needle");
    const indicator = document.getElementById("qibla-indicator");

    if (needle) {
        needle.style.transform = `rotate(${relativeDirection}deg)`;
    }

    if (indicator) {
        let direction = "";

        if (relativeDirection <= 15 || relativeDirection >= 345) {
            direction = "You are facing Qibla!";
        } else if (relativeDirection < 180) {
            direction = "Turn your phone RIGHT towards Qibla";
        } else {
            direction = "Turn your phone LEFT towards Qibla";
        }

        indicator.textContent = "🕋 " + direction;
    }
}
// ========================================
// QIBLA FINDER - MAIN FUNCTION
// ========================================

async function findQiblaDirection() {
    const status = document.getElementById("qibla-status");
    const button = document.getElementById("qibla-start");

    if (!status || !button) return;

    button.disabled = true;
    status.textContent = "Getting your location...";

    if (!navigator.geolocation) {
        status.textContent = "Location is not supported by your browser.";
        button.disabled = false;
        return;
    }

    navigator.geolocation.getCurrentPosition(
        async position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const toRad = d => d * Math.PI / 180;
            const toDeg = r => r * 180 / Math.PI;

            const lat1 = toRad(lat);
            const lat2 = toRad(21.4225);
            const deltaLon = toRad(39.8262 - lon);

            const y = Math.sin(deltaLon) * Math.cos(lat2);

            const x =
                Math.cos(lat1) * Math.sin(lat2) -
                Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLon);

            currentQiblaBearing =
                (toDeg(Math.atan2(y, x)) + 360) % 360;

            document.getElementById("qibla-direction").textContent =
                currentQiblaBearing.toFixed(1) + "°";

            status.textContent = "Qibla direction calculated.";

            if (typeof startRealTimeCompass === "function") {
                await startRealTimeCompass();
            }

            button.disabled = false;
        },
        error => {
            status.textContent =
                error.code === 1
                    ? "Please allow location permission."
                    : "Unable to get location. Please try again.";

            button.disabled = false;
        },
        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 60000
        }
    );
}
// =================================
// ABOUT ME — BY GURU
// =================================

function renderAboutMe() {
    pageContent.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "☪ About Me — By GURU";

    const description = document.createElement("p");
    description.textContent = "Student • Technology Enthusiast • Future Developer";

    const box = document.createElement("div");
    box.className = "page-box about-me-card";

   box.innerHTML = `

    <div class="guru-digital-id">
        <div class="guru-id-header">
            <span>☪ GURU</span>
            <span class="guru-id-label">DIGITAL ID</span>
        </div>

        <div class="guru-id-profile">
            <div class="guru-id-avatar">G</div>

            <div class="guru-id-info">
                <h2>Umar</h2>
                <p>Technology Enthusiast</p>
                <span>BY GURU</span>
            </div>
        </div>

        <div class="guru-id-divider"></div>

        <div class="guru-id-details">
            <p><strong>Education:</strong> Grade 12 — Science</p>
            <p><strong>Country:</strong> Nepal</p>
            <p><strong>Interests:</strong> Programming & Technology</p>
        </div>

        <div class="guru-id-footer">
            DREAM • LEARN • BUILD • GROW
        </div>
    </div>

    <h2>GURU</h2>

    <p><strong>Name:</strong> Umar</p>
    <p><strong>Username:</strong> GURU</p>
    <p><strong>Education:</strong> Grade 12 — Science</p>
    <p><strong>Country:</strong> Nepal</p>
    <p><strong>Interests:</strong> Technology, Computers, Programming, Graphic Design and Cricket</p>
    <p><strong>Goal:</strong> Become successful and independent, and make my family proud.</p>

    <div class="about-motivation">
        <h3>✨ My Motivation</h3>
        <p>
            Dream big, work hard, stay humble and trust Allah.
            Every small step you take today brings you closer to
            your dreams. Never give up, because success is not
            about how fast you reach your destination, but how
            consistently you keep moving forward. InshaAllah,
            one day your hard work will make your family proud.
        </p>
    </div>
`;
    

    pageTitle.textContent = "About Me";
    pageSubtitle.textContent = "The person behind GURU";

    dashboardPage.hidden = true;
    pageContent.hidden = false;

    pageContent.append(heading, description, box);
}

// Open About Me when G is clicked
if (profileButton) {
    profileButton.addEventListener("click", renderAboutMe);
}

/* =================================
   FIREBASE LOGIN & SIGNUP SYSTEM
================================= */

let isSignupMode = false;

const loginModal = document.getElementById("login-modal");
const authForm = document.getElementById("auth-form");
const authEmail = document.getElementById("auth-email");
const authPassword = document.getElementById("auth-password");
const authSubmit = document.getElementById("auth-submit");
const authMessage = document.getElementById("auth-message");

const loginTab = document.getElementById("login-tab");
const signupTab = document.getElementById("signup-tab");

function openLoginModal() {
    loginModal.style.display = "flex";
}

function closeLoginModal() {
    loginModal.style.display = "none";
}

document.getElementById("close-login").addEventListener("click", closeLoginModal);

loginTab.addEventListener("click", () => {
    isSignupMode = false;
    updateAuthMode();
});

signupTab.addEventListener("click", () => {
    isSignupMode = true;
    updateAuthMode();
});

function updateAuthMode() {
    authSubmit.textContent = isSignupMode ? "Create Account" : "Login";

    loginTab.classList.toggle("active", !isSignupMode);
    signupTab.classList.toggle("active", isSignupMode);

    authMessage.textContent = "";
}

updateAuthMode();

// EMAIL LOGIN AND SIGNUP
authForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = authEmail.value.trim();
    const password = authPassword.value;

    authSubmit.disabled = true;
    authMessage.textContent = "Please wait...";

    try {
        if (isSignupMode) {
            await auth.createUserWithEmailAndPassword(email, password);
            authMessage.textContent = "Account created successfully!";
        } else {
            await auth.signInWithEmailAndPassword(email, password);
            authMessage.textContent = "Login successful!";
        }

        authForm.reset();

    } catch (error) {
        authMessage.textContent = error.message;
    } finally {
        authSubmit.disabled = false;
    }
});

// GOOGLE LOGIN
document.getElementById("google-login").addEventListener("click", async function() {
    const provider = new firebase.auth.GoogleAuthProvider();

    try {
       await auth.signInWithRedirect(provider);
        authMessage.textContent = "Google login successful!";
    } catch (error) {
        authMessage.textContent = error.message;
    }
});

// FORGOT PASSWORD
document.getElementById("forgot-password").addEventListener("click", async function() {
    const email = authEmail.value.trim();

    if (!email) {
        authMessage.textContent = "Please enter your email address first.";
        return;
    }

    try {
        await auth.sendPasswordResetEmail(email);
        authMessage.textContent = "Password reset email sent!";
    } catch (error) {
        authMessage.textContent = error.message;
    }
});

// CHECK LOGIN STATUS

auth.onAuthStateChanged(function(user) {

    const loginButton = document.getElementById("open-login");
    const logoutButton = document.getElementById("logout-button");

    if (user) {
        loadFavouritesFromCloud(user);
loadRemindersFromCloud(user);
loadBirthdaysFromCloud(user);
        console.log("Logged in:", user.email);

        if (loginButton) {
            loginButton.style.display = "none";
        }

        if (logoutButton) {
            logoutButton.style.display = "inline-block";
        }

        closeLoginModal();

    } else {
        favouritesCloudReady = false;
remindersCloudReady = false;
birthdaysCloudReady = false;
        console.log("No user logged in.");

        if (loginButton) {
            loginButton.style.display = "inline-block";
        }

        if (logoutButton) {
            logoutButton.style.display = "none";
        }

        openLoginModal();
    }
});

// Available for the Login button
// OPEN LOGIN MODAL BUTTON

const openLoginButton = document.getElementById("open-login");

if (openLoginButton) {
    openLoginButton.addEventListener("click", openLoginModal);
}
window.openLoginModal = openLoginModal;
window.closeLoginModal = closeLoginModal;
// LOGOUT BUTTON

const logoutButton = document.getElementById("logout-button");

if (logoutButton) {
    logoutButton.addEventListener("click", async function() {
        try {
            await auth.signOut();
            console.log("Logged out successfully!");
        } catch (error) {
            console.error("Logout Error:", error);
            alert("Logout failed: " + error.message);
        }
    });
}
// SHOW / HIDE PASSWORD

const togglePasswordButton =
    document.getElementById("toggle-password");

if (togglePasswordButton) {
    togglePasswordButton.addEventListener("click", function() {

        const isHidden = authPassword.type === "password";

        authPassword.type = isHidden ? "text" : "password";

        togglePasswordButton.textContent =
            isHidden ? "🙈 Hide Password" : "👁 Show Password";

    });
}