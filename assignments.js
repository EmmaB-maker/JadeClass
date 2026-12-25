/* ============================================================
   Shared data + local completion tracking for Jade's Class.
   Loaded by index.html, readings.html, and calendar.html.
   ============================================================ */

const ASSIGNMENTS = [
    {
        id: "intro",
        title: "Introduce Yourself",
        desc: "Write a short paragraph about your background and what you hope to learn this term.",
        due: "2026-12-12",
        file: null,
        readings: [
            {
                title: "The Language of Film",
                desc: "Introduction to visual storytelling and cinematic grammar",
                due: "2026-12-10",
                file: null
            }
        ]
    },
    {
        id: "reading1",
        title: "Reading Response: Story Structure",
        desc: "Respond to the assigned reading on narrative structure in 250–300 words.",
        due: "2027-01-19",
        file: null,
        readings: [
            {
                title: "Story Structure & the Three-Act Model",
                desc: "How traditional narrative structure shapes film editing",
                due: "2026-12-18",
                file: null
            },
            {
                title: "Sound Design in Post-Production",
                desc: "Why sound is half the picture",
                due: "2027-01-15",
                file: null
            }
        ]
    },
    {
        id: "shots",
        title: "Shot Breakdown",
        desc: "Choose a scene from a film and break it down into individual shots with descriptions.",
        due: "2026-12-24",
        file: null,
        readings: [
            {
                title: "Lighting Fundamentals",
                desc: "Key, fill, and backlight — the building blocks of cinematography",
                due: "2026-12-22",
                file: null
            }
        ]
    },
    {
        id: "treatment",
        title: "Short Film Treatment",
        desc: "Develop a one-page treatment for your short film project.",
        due: "2026-02-02",
        file: null,
        readings: [
            {
                title: "Documentary Ethics",
                desc: "Responsibility and representation in non-fiction filmmaking",
                due: "2027-01-25",
                file: null
            },
            {
                title: "Color Grading Basics",
                desc: "Understanding color temperature, LUTs, and tonal contrast",
                due: "2027-02-01",
                file: null
            }
        ]
    },
    {
        id: "scouting",
        title: "Location Scouting Report",
        desc: "Document three potential shooting locations with photos and notes.",
        due: "2026-02-09",
        file: null,
        readings: []
    },
    {
        id: "roughcut",
        title: "Rough Cut Screening",
        desc: "Upload a rough cut of your project for peer feedback before the final deadline.",
        due: "2026-02-16",
        file: null,
        readings: []
    }
];

/* ============================================================
   Completion tracking (localStorage — survives reloads)
   - Assignment done:  key = "a:<assignment id>"
   - Reading done:     key = "r:<assignment id>::<reading title>"
   ============================================================ */

const DONE_KEY = "jade_class_done";

function loadDone() {
    try {
        return JSON.parse(localStorage.getItem(DONE_KEY)) || {};
    } catch (e) {
        return {};
    }
}

function saveDone(map) {
    try {
        localStorage.setItem(DONE_KEY, JSON.stringify(map));
    } catch (e) { /* ignore */ }
}

function isAssignmentDone(id) {
    return !!loadDone()["a:" + id];
}

function setAssignmentDone(id, on) {
    const map = loadDone();
    if (on) map["a:" + id] = true;
    else delete map["a:" + id];
    saveDone(map);
}

function readingKey(assignmentId, readingTitle) {
    return "r:" + assignmentId + "::" + readingTitle;
}

function isReadingDone(assignmentId, readingTitle) {
    return !!loadDone()[readingKey(assignmentId, readingTitle)];
}

function setReadingDone(assignmentId, readingTitle, on) {
    const map = loadDone();
    const key = readingKey(assignmentId, readingTitle);
    if (on) map[key] = true;
    else delete map[key];
    saveDone(map);
}