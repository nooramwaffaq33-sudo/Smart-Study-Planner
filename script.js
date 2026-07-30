/* =========================================================
   SMART STUDY PLANNER
   Complete JavaScript
   Part 1 / 2
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       APP LANGUAGE
    ===================================================== */

    const translations = {
        ar: {
            home: "الرئيسية",
            lectures: "المحاضرات",
            assignments: "الواجبات",
            quizzes: "Quiz",
            handouts: "الملزمات",
            settings: "الإعدادات",

            todayLecture: "محاضرة اليوم",
            nextAssignment: "الواجب القادم",
            nextQuiz: "الـ Quiz القادم",

            noLectures: "لا توجد محاضرات اليوم",
            noAssignment: "لا يوجد واجب قادم",
            noQuiz: "لا يوجد Quiz قادم",

            delete: "حذف",
            add: "إضافة",
            save: "حفظ",
            close: "إغلاق",

            arabic: "العربية",
            english: "English",

            language: "اللغة",
            darkMode: "الوضع الليلي",
            notifications: "الإشعارات",

            cyberTitle: "Cybersecurity engineers",
            cyberNames: "Noora Mwaffaq & Aya Ayed"
        },

        en: {
            home: "Home",
            lectures: "Lectures",
            assignments: "Assignments",
            quizzes: "Quiz",
            handouts: "Handouts",
            settings: "Settings",

            todayLecture: "Today's Lecture",
            nextAssignment: "Upcoming Assignment",
            nextQuiz: "Upcoming Quiz",

            noLectures: "No lectures today",
            noAssignment: "No upcoming assignment",
            noQuiz: "No upcoming Quiz",

            delete: "Delete",
            add: "Add",
            save: "Save",
            close: "Close",

            arabic: "Arabic",
            english: "English",

            language: "Language",
            darkMode: "Dark Mode",
            notifications: "Notifications",

            cyberTitle: "Cybersecurity engineers",
            cyberNames: "Noora Mwaffaq & Aya Ayed"
        }
    };


    /* =====================================================
       HELPERS
    ===================================================== */

    const $ = (id) => document.getElementById(id);


    function saveData(key, data) {
        localStorage.setItem(
            key,
            JSON.stringify(data)
        );
    }


    function loadData(key, fallback = []) {
        try {
            const data =
                localStorage.getItem(key);

            return data
                ? JSON.parse(data)
                : fallback;

        } catch {
            return fallback;
        }
    }


    function showToast(message) {

        const toast = $("toast");

        if (!toast) return;

        toast.textContent = message;

        toast.classList.add("show");

        clearTimeout(window.toastTimer);

        window.toastTimer =
            setTimeout(() => {
                toast.classList.remove("show");
            }, 2500);
    }


    function escapeHTML(value) {

        return String(value ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }


    /* =====================================================
       STATIC TEXTS
    ===================================================== */

    function updateStaticTexts(lang) {

        const t = translations[lang];

        if (!t) return;


        /* ---------- Navigation ---------- */

        const navigation = {
            home: t.home,
            lectures: t.lectures,
            assignments: t.assignments,
            quiz: t.quizzes,
            handouts: t.handouts,
            settings: t.settings
        };


        Object.entries(navigation)
            .forEach(([section, text]) => {

                const element =
                    document.querySelector(
                        `[data-section="${section}"] .nav-text`
                    );

                if (element) {
                    element.textContent = text;
                }

            });


        /* ---------- Header ---------- */

        const welcomeText =
            document.querySelector(
                ".welcome-text span"
            );

        const welcomeSmall =
            document.querySelector(
                ".welcome-text small"
            );


        if (welcomeText) {

            welcomeText.textContent =
                lang === "ar"
                    ? "أهلاً بك في Smart Study Planner🩷"
                    : "Welcome to Smart Study Planner🩷";
        }


        if (welcomeSmall) {

            welcomeSmall.textContent =
                lang === "ar"
                    ? "كل أدوات دراستك في مكان واحد 📚"
                    : "All your study tools in one place 📚";
        }


        /* ---------- Home ---------- */

        const homeCards = [
            ["#home .dashboard-card:nth-child(1) h3", "📅 " + t.todayLecture],
            ["#home .dashboard-card:nth-child(2) h3", "📝 " + t.nextAssignment],
            ["#home .dashboard-card:nth-child(3) h3", "❓ " + t.nextQuiz],
            ["#home .dashboard-card:nth-child(4) h3", "📄 " + t.handouts]
        ];


        homeCards.forEach(([selector, text]) => {

            const element =
                document.querySelector(selector);

            if (element) {
                element.textContent = text;
            }

        });


        /* ---------- Lectures ---------- */

        const lecturesTitle =
            document.querySelector(
                "#lectures h2"
            );

        const lecturesDescription =
            document.querySelector(
                "#lectures .section-description"
            );


        if (lecturesTitle) {

            lecturesTitle.textContent =
                lang === "ar"
                    ? "📅 جدول المحاضرات الأسبوعي"
                    : "📅 Weekly Lecture Schedule";
        }


        if (lecturesDescription) {

            lecturesDescription.textContent =
                lang === "ar"
                    ? "رتبي محاضراتج من الأحد إلى الخميس بسهولة 💜"
                    : "Organize your lectures from Sunday to Thursday easily 💜";
        }


        /* ---------- Assignments ---------- */

        const assignmentsTitle =
            document.querySelector(
                "#assignments h2"
            );

        const assignmentsDescription =
            document.querySelector(
                "#assignments .section-description"
            );


        if (assignmentsTitle) {

            assignmentsTitle.textContent =
                lang === "ar"
                    ? "📚 الواجبات"
                    : "📚 Assignments";
        }


        if (assignmentsDescription) {

            assignmentsDescription.textContent =
                lang === "ar"
                    ? "أضف واجبات الأسبوع وتاريخ التسليم."
                    : "Add your weekly assignments and due dates.";
        }


        /* ---------- Quiz ---------- */

        const quizTitle =
            document.querySelector(
                "#quiz h2"
            );

        const quizDescription =
            document.querySelector(
                "#quiz .section-description"
            );


        if (quizTitle) {
            quizTitle.textContent = "❓ Quiz";
        }


        if (quizDescription) {

            quizDescription.textContent =
                lang === "ar"
                    ? "أضف الاختبارات القادمة مع التاريخ والوقت."
                    : "Add upcoming quizzes with date and time.";
        }


        /* ---------- Handouts ---------- */

        const handoutsTitle =
            document.querySelector(
                "#handouts h2"
            );

        const handoutsDescription =
            document.querySelector(
                "#handouts .section-description"
            );


        if (handoutsTitle) {

            handoutsTitle.textContent =
                lang === "ar"
                    ? "📄 الملزمات"
                    : "📄 Handouts";
        }


        if (handoutsDescription) {

            handoutsDescription.textContent =
                lang === "ar"
                    ? "ارفع ملزمة PDF، واستخرج النص ورتبه English ثم العربية فقرةً فقرة."
                    : "Upload a PDF handout and extract the text in English and Arabic paragraph by paragraph.";
        }


        /* ---------- Settings ---------- */

        const settingsTitle =
            document.querySelector(
                "#settings h2"
            );

        if (settingsTitle) {

            settingsTitle.textContent =
                lang === "ar"
                    ? "⚙️ الإعدادات"
                    : "⚙️ Settings";
        }


        const settingRows =
            document.querySelectorAll(
                "#settings .setting-row"
            );


        if (settingRows[1]) {

            const h3 =
                settingRows[1].querySelector("h3");

            const p =
                settingRows[1].querySelector("p");

            if (h3) {
                h3.textContent =
                    lang === "ar"
                        ? "🌙 الوضع الليلي"
                        : "🌙 Dark Mode";
            }

            if (p) {
                p.textContent =
                    lang === "ar"
                        ? "تشغيل أو إيقاف الوضع الليلي."
                        : "Turn dark mode on or off.";
            }
        }


        if (settingRows[2]) {

            const h3 =
                settingRows[2].querySelector("h3");

            const p =
                settingRows[2].querySelector("p");

            if (h3) {
                h3.textContent =
                    lang === "ar"
                        ? "🌍 اللغة"
                        : "🌍 Language";
            }

            if (p) {
                p.textContent =
                    lang === "ar"
                        ? "تغيير لغة واجهة التطبيق."
                        : "Change the application interface language.";
            }
        }


        if (settingRows[3]) {

            const h3 =
                settingRows[3].querySelector("h3");

            const p =
                settingRows[3].querySelector("p");

            if (h3) {
                h3.textContent =
                    lang === "ar"
                        ? "🎨 لون التطبيق"
                        : "🎨 App Color";
            }

            if (p) {
                p.textContent =
                    lang === "ar"
                        ? "اختر اللون الذي يناسبك."
                        : "Choose your preferred color.";
            }
        }


        if (settingRows[4]) {

            const h3 =
                settingRows[4].querySelector("h3");

            const p =
                settingRows[4].querySelector("p");

            if (h3) {
                h3.textContent =
                    lang === "ar"
                        ? "🔔 الإشعارات"
                        : "🔔 Notifications";
            }

            if (p) {
                p.textContent =
                    lang === "ar"
                        ? "تفعيل إشعارات المتصفح."
                        : "Enable browser notifications.";
            }
        }


        /* ---------- Close Settings ---------- */

        const closeButton =
            $("closeSettingsBtn");

        if (closeButton) {

            closeButton.textContent =
                lang === "ar"
                    ? "❌ إغلاق"
                    : "❌ Close";
        }


        /* ---------- Cybersecurity ---------- */

        const cyberTitle =
            document.querySelector(
                ".cyber-card h2"
            );

        const cyberNames =
            document.querySelector(
                ".cyber-card p"
            );


        if (cyberTitle) {
            cyberTitle.textContent =
                t.cyberTitle;
        }


        if (cyberNames) {
            cyberNames.textContent =
                t.cyberNames;
        }

    }


    /* =====================================================
       CHANGE APP LANGUAGE
    ===================================================== */

    function changeAppLanguage(language) {

        const lang =
            language === "en"
                ? "en"
                : "ar";


        localStorage.setItem(
            "ssp_language",
            lang
        );


        document.documentElement.lang =
            lang;


        document.documentElement.dir =
            lang === "ar"
                ? "rtl"
                : "ltr";


        document.body.dataset.language =
            lang;


        updateStaticTexts(lang);


        const languageSelect =
            $("languageSelect");

        if (languageSelect) {
            languageSelect.value = lang;
        }


        updateHome();

        renderLectures();
        renderWeeklySchedule();
        renderAssignments();
        renderQuizzes();
        renderSavedHandouts();
    }


    /* =====================================================
       DATA
    ===================================================== */

    let lectures =
        loadData(
            "ssp_lectures",
            []
        );

    let assignments =
        loadData(
            "ssp_assignments",
            []
        );

    let quizzes =
        loadData(
            "ssp_quizzes",
            []
        );

    let handouts =
        loadData(
            "ssp_handouts",
            []
        );


    /* =====================================================
       NAVIGATION
    ===================================================== */

    const navButtons =
        document.querySelectorAll(
            ".nav-button"
        );

    const sections =
        document.querySelectorAll(
            ".section"
        );


    navButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const target =
                    button.dataset.section;


                navButtons.forEach(btn => {

                    btn.classList.remove(
                        "active"
                    );

                });


                button.classList.add(
                    "active"
                );


                sections.forEach(section => {

                    section.classList.remove(
                        "active"
                    );

                });


                const targetSection =
                    $(target);


                if (targetSection) {

                    targetSection.classList.add(
                        "active"
                    );

                }

            }
        );

    });


    /* =====================================================
       LECTURES
    ===================================================== */

    const dayNames = [
        "الأحد",
        "الاثنين",
        "الثلاثاء",
        "الأربعاء",
        "الخميس",
        "الجمعة",
        "السبت"
    ];


    function renderLectures() {

        const list =
            $("lecturesList");


        if (!list) return;


        list.innerHTML = "";


        if (lectures.length === 0) {

            list.innerHTML = `
                <div class="item-card">

                    <div class="item-info">

                        <div class="item-title">
                            لا توجد محاضرات مضافة
                        </div>

                        <div class="item-details">
                            أضف محاضراتك من النموذج أعلاه.
                        </div>

                    </div>

                </div>
            `;

            return;
        }


        lectures.forEach(
            (lecture, index) => {

                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "item-card";


                card.innerHTML = `
                    <div class="item-info">

                        <div class="item-title">
                            📚 ${escapeHTML(
                                lecture.subject
                            )}
                        </div>

                        <div class="item-details">
                            📅 ${dayNames[lecture.day]}
                            &nbsp; | &nbsp;
                            ⏰ ${escapeHTML(
                                lecture.time
                            )}
                        </div>

                    </div>

                    <button
                        class="delete-button"
                        data-delete-lecture="${index}">
                        حذف
                    </button>
                `;


                list.appendChild(card);

            }
        );


        list.querySelectorAll(
            "[data-delete-lecture]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.deleteLecture
                        );


                    lectures.splice(
                        index,
                        1
                    );


                    saveData(
                        "ssp_lectures",
                        lectures
                    );


                    renderLectures();
                    renderWeeklySchedule();
                    updateHome();


                    showToast(
                        "تم حذف المحاضرة 🗑️"
                    );

                }
            );

        });

    }


    /* =====================================================
       OLD LECTURE FORM SUPPORT
    ===================================================== */

    $("addLectureBtn")?.addEventListener(
        "click",
        () => {

            const day =
                $("lectureDay")?.value;

            const subject =
                $("lectureSubject")
                    ?.value
                    .trim();

            const time =
                $("lectureTime")?.value;


            if (!subject || !time) {

                showToast(
                    "اكتب اسم المادة وحدد الوقت أولاً 🌸"
                );

                return;
            }


            lectures.push({

                id: Date.now(),

                day: Number(day),

                subject,

                time

            });


            saveData(
                "ssp_lectures",
                lectures
            );


            $("lectureSubject").value = "";
            $("lectureTime").value = "";


            renderLectures();
            renderWeeklySchedule();
            updateHome();


            showToast(
                "تمت إضافة المحاضرة بنجاح 💜"
            );

        }
    );


    /* =====================================================
       WEEKLY SCHEDULE
    ===================================================== */

    const weeklyDays = [
        "sunday",
        "monday",
        "tuesday",
        "wednesday",
        "thursday"
    ];


    function renderWeeklySchedule() {

        for (
            let day = 0;
            day <= 4;
            day++
        ) {

            const box =
                $(
                    `lectures-${weeklyDays[day]}`
                );


            if (!box) continue;


            box.innerHTML = "";


            const dayLectures =
                lectures
                    .filter(
                        lecture =>
                            Number(
                                lecture.day
                            ) === day
                    )
                    .sort(
                        (a, b) =>
                            a.time.localeCompare(
                                b.time
                            )
                    );


            if (
                dayLectures.length === 0
            ) {

                box.innerHTML = `
                    <div class="empty-day">
                        لا توجد محاضرات
                    </div>
                `;

                continue;
            }


            dayLectures.forEach(
                lecture => {

                    const item =
                        document.createElement(
                            "div"
                        );


                    item.className =
                        "day-lecture-item";


                    item.innerHTML = `
                        <div>

                            📚 <strong>
                                ${escapeHTML(
                                    lecture.subject
                                )}
                            </strong>

                            <br>

                            <span>
                                ⏰ ${escapeHTML(
                                    lecture.time
                                )}
                            </span>

                        </div>

                        <button
                            class="delete-button"
                            data-week-delete="${lecture.id}">
                            حذف
                        </button>
                    `;


                    box.appendChild(item);

                }
            );

        }


        document
            .querySelectorAll(
                "[data-week-delete]"
            )
            .forEach(button => {

                button.addEventListener(
                    "click",
                    () => {

                        const id =
                            Number(
                                button.dataset.weekDelete
                            );


                        lectures =
                            lectures.filter(
                                lecture =>
                                    lecture.id !== id
                            );


                        saveData(
                            "ssp_lectures",
                            lectures
                        );


                        renderLectures();
                        renderWeeklySchedule();
                        updateHome();


                        showToast(
                            "تم حذف المحاضرة 🗑️"
                        );

                    }
                );

            });

    }


    /* =====================================================
       ADD LECTURE FROM WEEKLY SCHEDULE
    ===================================================== */

    document
        .querySelectorAll(
            ".add-day-lecture"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const day =
                        Number(
                            button.dataset.day
                        );


                    const dayId =
                        weeklyDays[day];


                    const subjectInput =
                        $(
                            `subject-${dayId}`
                        );


                    const timeInput =
                        $(
                            `time-${dayId}`
                        );


                    const subject =
                        subjectInput
                            ?.value
                            .trim();


                    const time =
                        timeInput?.value;


                    if (
                        !subject ||
                        !time
                    ) {

                        showToast(
                            "اكتبي اسم المادة وحددي وقت المحاضرة 🌸"
                        );

                        return;
                    }


                    lectures.push({

                        id: Date.now(),

                        day,

                        subject,

                        time

                    });


                    saveData(
                        "ssp_lectures",
                        lectures
                    );


                    subjectInput.value = "";
                    timeInput.value = "";


                    renderLectures();
                    renderWeeklySchedule();
                    updateHome();


                    showToast(
                        "تمت إضافة المحاضرة 💜"
                    );

                }
            );

        });


    /* =====================================================
       ASSIGNMENTS
    ===================================================== */

    function renderAssignments() {

        const list =
            $("assignmentsList");


        if (!list) return;


        list.innerHTML = "";


        if (assignments.length === 0) {

            list.innerHTML = `
                <div class="item-card">

                    <div class="item-info">

                        <div class="item-title">
                            لا توجد واجبات مضافة
                        </div>

                        <div class="item-details">
                            أضف واجباتك من النموذج أعلاه.
                        </div>

                    </div>

                </div>
            `;

            return;
        }


        assignments
            .slice()
            .sort(
                (a, b) =>
                    a.date.localeCompare(
                        b.date
                    )
            )
            .forEach(
                assignment => {

                    const originalIndex =
                        assignments.findIndex(
                            item =>
                                item.id ===
                                assignment.id
                        );


                    const card =
                        document.createElement(
                            "div"
                        );


                    card.className =
                        "item-card";


                    card.innerHTML = `
                        <div class="item-info">

                            <div class="item-title">
                                📝 ${escapeHTML(
                                    assignment.name
                                )}
                            </div>

                            <div class="item-details">
                                📅 تاريخ التسليم:
                                ${escapeHTML(
                                    assignment.date
                                )}
                            </div>

                        </div>

                        <button
                            class="delete-button"
                            data-delete-assignment="${originalIndex}">
                            حذف
                        </button>
                    `;


                    list.appendChild(card);

                }
            );


        list.querySelectorAll(
            "[data-delete-assignment]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.deleteAssignment
                        );


                    assignments.splice(
                        index,
                        1
                    );


                    saveData(
                        "ssp_assignments",
                        assignments
                    );


                    renderAssignments();
                    updateHome();


                    showToast(
                        "تم حذف الواجب 🗑️"
                    );

                }
            );

        });

    }


    $("addAssignmentBtn")?.addEventListener(
        "click",
        () => {

            const name =
                $("assignmentName")
                    ?.value
                    .trim();


            const date =
                $("assignmentDate")
                    ?.value;


            if (!name || !date) {

                showToast(
                    "اكتب اسم الواجب وتاريخ التسليم 🌸"
                );

                return;
            }


            assignments.push({

                id: Date.now(),

                name,

                date

            });


            saveData(
                "ssp_assignments",
                assignments
            );


            $("assignmentName").value = "";
            $("assignmentDate").value = "";


            renderAssignments();
            updateHome();


            showToast(
                "تمت إضافة الواجب بنجاح 💜"
            );

        }
    );


    /* =====================================================
       QUIZZES
    ===================================================== */

    function renderQuizzes() {

        const list =
            $("quizzesList");


        if (!list) return;


        list.innerHTML = "";


        if (quizzes.length === 0) {

            list.innerHTML = `
                <div class="item-card">

                    <div class="item-info">

                        <div class="item-title">
                            لا توجد اختبارات مضافة
                        </div>

                        <div class="item-details">
                            أضف Quiz من النموذج أعلاه.
                        </div>

                    </div>

                </div>
            `;

            return;
        }


        quizzes
            .slice()
            .sort(
                (a, b) =>
                    `${a.date} ${a.time}`
                        .localeCompare(
                            `${b.date} ${b.time}`
                        )
            )
            .forEach(
                quiz => {

                    const originalIndex =
                        quizzes.findIndex(
                            item =>
                                item.id ===
                                quiz.id
                        );


                    const card =
                        document.createElement(
                            "div"
                        );


                    card.className =
                        "item-card";


                    card.innerHTML = `
                        <div class="item-info">

                            <div class="item-title">
                                ❓ ${escapeHTML(
                                    quiz.subject
                                )}
                            </div>

                            <div class="item-details">
                                📅 ${escapeHTML(
                                    quiz.date
                                )}
                                &nbsp; | &nbsp;
                                ⏰ ${escapeHTML(
                                    quiz.time
                                )}
                            </div>

                        </div>

                        <button
                            class="delete-button"
                            data-delete-quiz="${originalIndex}">
                            حذف
                        </button>
                    `;


                    list.appendChild(card);

                }
            );


        list.querySelectorAll(
            "[data-delete-quiz]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.deleteQuiz
                        );


                    quizzes.splice(
                        index,
                        1
                    );


                    saveData(
                        "ssp_quizzes",
                        quizzes
                    );


                    renderQuizzes();
                    updateHome();


                    showToast(
                        "تم حذف الـ Quiz 🗑️"
                    );

                }
            );

        });

    }


    $("addQuizBtn")?.addEventListener(
        "click",
        () => {

            const subject =
                $("quizSubject")
                    ?.value
                    .trim();


            const date =
                $("quizDate")
                    ?.value;


            const time =
                $("quizTime")
                    ?.value;


            if (
                !subject ||
                !date ||
                !time
            ) {

                showToast(
                    "أكمل بيانات الـ Quiz أولاً 🌸"
                );

                return;
            }


            quizzes.push({

                id: Date.now(),

                subject,

                date,

                time

            });


            saveData(
                "ssp_quizzes",
                quizzes
            );


            $("quizSubject").value = "";
            $("quizDate").value = "";
            $("quizTime").value = "";


            renderQuizzes();
            updateHome();


            showToast(
                "تمت إضافة الـ Quiz بنجاح 💜"
            );

        }
    );


    /* =====================================================
       HOME
    ===================================================== */

    function updateHome() {

        updateTodayLecture();
        updateNextAssignment();
        updateNextQuiz();


        const count =
            $("handoutsCount");


        if (count) {

            const lang =
                localStorage.getItem(
                    "ssp_language"
                ) || "ar";


            count.textContent =
                lang === "en"
                    ? `${handouts.length} handout(s)`
                    : `${handouts.length} ملزمة`;

        }

    }


    function updateTodayLecture() {

        const box =
            $("todayLecture");


        if (!box) return;


        const today =
            new Date().getDay();


        const todayLectures =
            lectures
                .filter(
                    lecture =>
                        Number(
                            lecture.day
                        ) === today
                )
                .sort(
                    (a, b) =>
                        a.time.localeCompare(
                            b.time
                        )
                );


        if (
            todayLectures.length === 0
        ) {

            box.textContent =
                "لا توجد محاضرات اليوم";

            box.dataset.empty =
                "true";

            return;
        }


        box.dataset.empty =
            "false";


        box.innerHTML =
            todayLectures
                .map(
                    lecture => `
                        <div>
                            📚 ${escapeHTML(
                                lecture.subject
                            )}
                            <br>
                            ⏰ ${escapeHTML(
                                lecture.time
                            )}
                        </div>
                    `
                )
                .join("<hr>");

    }


    function getLocalDateString() {

        const date =
            new Date();


        const year =
            date.getFullYear();


        const month =
            String(
                date.getMonth() + 1
            ).padStart(
                2,
                "0"
            );


        const day =
            String(
                date.getDate()
            ).padStart(
                2,
                "0"
            );


        return `${year}-${month}-${day}`;

    }


    function updateNextAssignment() {

        const box =
            $("nextAssignment");


        if (!box) return;


        const today =
            getLocalDateString();


        const upcoming =
            assignments
                .filter(
                    item =>
                        item.date >= today
                )
                .sort(
                    (a, b) =>
                        a.date.localeCompare(
                            b.date
                        )
                );


        if (
            upcoming.length === 0
        ) {

            box.textContent =
                "لا يوجد واجب قادم";

            box.dataset.empty =
                "true";

            return;
        }


        box.dataset.empty =
            "false";


        const item =
            upcoming[0];


        box.innerHTML = `
            📝 ${escapeHTML(
                item.name
            )}
            <br>
            📅 ${escapeHTML(
                item.date
            )}
        `;

    }


    function updateNextQuiz() {

        const box =
            $("nextQuiz");


        if (!box) return;


        const now =
            new Date();


        const upcoming =
            quizzes
                .filter(item => {

                    const dateTime =
                        new Date(
                            `${item.date}T${item.time}`
                        );

                    return dateTime >= now;

                })
                .sort((a, b) => {

                    const dateA =
                        new Date(
                            `${a.date}T${a.time}`
                        );


                    const dateB =
                        new Date(
                            `${b.date}T${b.time}`
                        );


                    return dateA - dateB;

                });


        if (
            upcoming.length === 0
        ) {

            box.textContent =
                "لا يوجد Quiz قادم";

            box.dataset.empty =
                "true";

            return;
        }


        box.dataset.empty =
            "false";


        const item =
            upcoming[0];


        box.innerHTML = `
            ❓ ${escapeHTML(
                item.subject
            )}
            <br>
            📅 ${escapeHTML(
                item.date
            )}
            <br>
            ⏰ ${escapeHTML(
                item.time
            )}
        `;

    }
    /* =====================================================
       ASSIGNMENTS
    ===================================================== */

    function renderAssignments() {

        const list = $("assignmentsList");
        if (!list) return;

        list.innerHTML = "";

        if (assignments.length === 0) {

            list.innerHTML = `
                <div class="item-card">
                    <div class="item-info">
                        <div class="item-title">
                            لا توجد واجبات مضافة
                        </div>

                        <div class="item-details">
                            أضف واجباتك من النموذج أعلاه.
                        </div>
                    </div>
                </div>
            `;

            return;
        }

        assignments
            .slice()
            .sort((a, b) =>
                a.date.localeCompare(b.date)
            )
            .forEach(assignment => {

                const originalIndex =
                    assignments.findIndex(
                        item => item.id === assignment.id
                    );

                const card =
                    document.createElement("div");

                card.className = "item-card";

                card.innerHTML = `
                    <div class="item-info">

                        <div class="item-title">
                            📝 ${escapeHTML(assignment.name)}
                        </div>

                        <div class="item-details">
                            📅 تاريخ التسليم:
                            ${escapeHTML(assignment.date)}
                        </div>

                    </div>

                    <button
                        class="delete-button"
                        data-delete-assignment="${originalIndex}">
                        حذف
                    </button>
                `;

                list.appendChild(card);
            });

        list.querySelectorAll(
            "[data-delete-assignment]"
        ).forEach(button => {

            button.addEventListener("click", () => {

                const index =
                    Number(button.dataset.deleteAssignment);

                assignments.splice(index, 1);

                saveData(
                    "ssp_assignments",
                    assignments
                );

                renderAssignments();
                updateHome();

                showToast("تم حذف الواجب 🗑️");
            });
        });
    }


    $("addAssignmentBtn")?.addEventListener(
        "click",
        () => {

            const name =
                $("assignmentName")?.value.trim();

            const date =
                $("assignmentDate")?.value;

            if (!name || !date) {

                showToast(
                    "اكتب اسم الواجب وتاريخ التسليم 🌸"
                );

                return;
            }

            assignments.push({
                id: Date.now(),
                name,
                date
            });

            saveData(
                "ssp_assignments",
                assignments
            );

            $("assignmentName").value = "";
            $("assignmentDate").value = "";

            renderAssignments();
            updateHome();

            showToast(
                "تمت إضافة الواجب بنجاح 💜"
            );
        }
    );


    /* =====================================================
       QUIZZES
    ===================================================== */

    function renderQuizzes() {

        const list = $("quizzesList");

        if (!list) return;

        list.innerHTML = "";

        if (quizzes.length === 0) {

            list.innerHTML = `
                <div class="item-card">

                    <div class="item-info">

                        <div class="item-title">
                            لا توجد اختبارات مضافة
                        </div>

                        <div class="item-details">
                            أضف Quiz من النموذج أعلاه.
                        </div>

                    </div>

                </div>
            `;

            return;
        }

        quizzes
            .slice()
            .sort((a, b) =>
                `${a.date} ${a.time}`.localeCompare(
                    `${b.date} ${b.time}`
                )
            )
            .forEach(quiz => {

                const originalIndex =
                    quizzes.findIndex(
                        item => item.id === quiz.id
                    );

                const card =
                    document.createElement("div");

                card.className = "item-card";

                card.innerHTML = `
                    <div class="item-info">

                        <div class="item-title">
                            ❓ ${escapeHTML(quiz.subject)}
                        </div>

                        <div class="item-details">
                            📅 ${escapeHTML(quiz.date)}
                            &nbsp; | &nbsp;
                            ⏰ ${escapeHTML(quiz.time)}
                        </div>

                    </div>

                    <button
                        class="delete-button"
                        data-delete-quiz="${originalIndex}">
                        حذف
                    </button>
                `;

                list.appendChild(card);
            });

        list.querySelectorAll(
            "[data-delete-quiz]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.deleteQuiz
                        );

                    quizzes.splice(index, 1);

                    saveData(
                        "ssp_quizzes",
                        quizzes
                    );

                    renderQuizzes();
                    updateHome();

                    showToast(
                        "تم حذف الـ Quiz 🗑️"
                    );
                }
            );
        });
    }


    $("addQuizBtn")?.addEventListener(
        "click",
        () => {

            const subject =
                $("quizSubject")?.value.trim();

            const date =
                $("quizDate")?.value;

            const time =
                $("quizTime")?.value;

            if (!subject || !date || !time) {

                showToast(
                    "أكمل بيانات الـ Quiz أولاً 🌸"
                );

                return;
            }

            quizzes.push({
                id: Date.now(),
                subject,
                date,
                time
            });

            saveData(
                "ssp_quizzes",
                quizzes
            );

            $("quizSubject").value = "";
            $("quizDate").value = "";
            $("quizTime").value = "";

            renderQuizzes();
            updateHome();

            showToast(
                "تمت إضافة الـ Quiz بنجاح 💜"
            );
        }
    );


    /* =====================================================
       HOME
    ===================================================== */

    function updateHome() {

        updateTodayLecture();
        updateNextAssignment();
        updateNextQuiz();

        const count =
            $("handoutsCount");

        if (count) {
            count.textContent =
                `${handouts.length} ملزمة`;
        }
    }


    function updateTodayLecture() {

        const box =
            $("todayLecture");

        if (!box) return;

        const today =
            new Date().getDay();

        const todayLectures =
            lectures
                .filter(
                    lecture =>
                        Number(lecture.day) === today
                )
                .sort(
                    (a, b) =>
                        a.time.localeCompare(b.time)
                );

        if (todayLectures.length === 0) {

            box.textContent =
                "لا توجد محاضرات اليوم";

            box.dataset.empty = "true";

            return;
        }

        box.dataset.empty = "false";

        box.innerHTML =
            todayLectures
                .map(lecture => `
                    <div>
                        📚 ${escapeHTML(lecture.subject)}
                        <br>
                        ⏰ ${escapeHTML(lecture.time)}
                    </div>
                `)
                .join("<hr>");
    }


    function getLocalDateString() {

        const date = new Date();

        const year =
            date.getFullYear();

        const month =
            String(date.getMonth() + 1)
                .padStart(2, "0");

        const day =
            String(date.getDate())
                .padStart(2, "0");

        return `${year}-${month}-${day}`;
    }


    function updateNextAssignment() {

        const box =
            $("nextAssignment");

        if (!box) return;

        const today =
            getLocalDateString();

        const upcoming =
            assignments
                .filter(
                    item =>
                        item.date >= today
                )
                .sort(
                    (a, b) =>
                        a.date.localeCompare(b.date)
                );

        if (upcoming.length === 0) {

            box.textContent =
                "لا يوجد واجب قادم";

            box.dataset.empty = "true";

            return;
        }

        box.dataset.empty = "false";

        const item =
            upcoming[0];

        box.innerHTML = `
            📝 ${escapeHTML(item.name)}
            <br>
            📅 ${escapeHTML(item.date)}
        `;
    }


    function updateNextQuiz() {

        const box =
            $("nextQuiz");

        if (!box) return;

        const now =
            new Date();

        const upcoming =
            quizzes
                .filter(item => {

                    const dateTime =
                        new Date(
                            `${item.date}T${item.time}`
                        );

                    return dateTime >= now;
                })
                .sort((a, b) => {

                    const dateA =
                        new Date(
                            `${a.date}T${a.time}`
                        );

                    const dateB =
                        new Date(
                            `${b.date}T${b.time}`
                        );

                    return dateA - dateB;
                });

        if (upcoming.length === 0) {

            box.textContent =
                "لا يوجد Quiz قادم";

            box.dataset.empty = "true";

            return;
        }

        box.dataset.empty = "false";

        const item =
            upcoming[0];

        box.innerHTML = `
            ❓ ${escapeHTML(item.subject)}
            <br>
            📅 ${escapeHTML(item.date)}
            <br>
            ⏰ ${escapeHTML(item.time)}
        `;
    }


    /* =====================================================
       PDF
    ===================================================== */

    let currentPDFText = "";
    let currentParagraphs = [];

    $("pdfInput")?.addEventListener(
        "change",
        () => {

            const file =
                $("pdfInput").files[0];

            const nameBox =
                $("selectedFileName");

            const readButton =
                $("extractPdfBtn");

            if (!file) {

                if (nameBox) {
                    nameBox.textContent = "";
                }

                if (readButton) {
                    readButton.disabled = true;
                }

                return;
            }

            if (
                file.type !== "application/pdf" &&
                !file.name
                    .toLowerCase()
                    .endsWith(".pdf")
            ) {

                if (nameBox) {
                    nameBox.textContent =
                        "الرجاء اختيار ملف PDF فقط.";
                }

                if (readButton) {
                    readButton.disabled = true;
                }

                return;
            }

            if (nameBox) {
                nameBox.textContent =
                    `📄 ${file.name}`;
            }

            if (readButton) {
                readButton.disabled = false;
            }

            showToast(
                "تم اختيار الملزمة 📄"
            );
        }
    );


    /* =====================================================
       EXTRACT PDF TEXT
    ===================================================== */

    $("extractPdfBtn")?.addEventListener(
        "click",
        async () => {

            const file =
                $("pdfInput")?.files[0];

            if (!file) return;

            if (typeof pdfjsLib === "undefined") {

                showToast(
                    "قارئ PDF غير موجود."
                );

                return;
            }

            const status =
                $("pdfStatus");

            if (status) {
                status.textContent =
                    "⏳ جاري قراءة الملزمة...";
            }

            try {

                const arrayBuffer =
                    await file.arrayBuffer();

                const pdf =
                    await pdfjsLib
                        .getDocument({
                            data: arrayBuffer
                        })
                        .promise;

                const pagesText = [];

                for (
                    let pageNumber = 1;
                    pageNumber <= pdf.numPages;
                    pageNumber++
                ) {

                    if (status) {
                        status.textContent =
                            `⏳ جاري قراءة الصفحة ${pageNumber} من ${pdf.numPages}...`;
                    }

                    const page =
                        await pdf.getPage(
                            pageNumber
                        );

                    const content =
                        await page.getTextContent();

                    const text =
                        content.items
                            .map(
                                item =>
                                    item.str
                            )
                            .join(" ");

                    pagesText.push(text);
                }

                currentPDFText =
                    pagesText.join("\n\n");

                currentParagraphs =
                    splitIntoParagraphs(
                        currentPDFText
                    );

                renderParagraphs();

                $("translationArea")
                    ?.classList
                    .remove("hidden");

                if (status) {
                    status.textContent =
                        `✅ تم استخراج ${currentParagraphs.length} فقرة من الملزمة.`;
                }

                saveCurrentHandout(
                    file.name
                );

                showToast(
                    "تمت قراءة الملزمة بنجاح 📚"
                );

            } catch (error) {

                console.error(error);

                if (status) {
                    status.textContent =
                        "❌ حدث خطأ أثناء قراءة ملف PDF.";
                }

                showToast(
                    "تعذر قراءة الملف."
                );
            }
        }
    );


    /* =====================================================
       SPLIT PARAGRAPHS
    ===================================================== */

    function splitIntoParagraphs(text) {

        const cleaned =
            text
                .replace(/\r/g, "")
                .replace(/[ \t]+/g, " ")
                .trim();

        if (!cleaned) return [];

        let paragraphs =
            cleaned
                .split(/\n\s*\n+/)
                .map(
                    p => p.trim()
                )
                .filter(
                    p => p.length > 20
                );

        if (paragraphs.length <= 1) {

            const sentences =
                cleaned
                    .split(
                        /(?<=[.!?])\s+/
                    )
                    .filter(Boolean);

            paragraphs = [];

            let current = "";

            sentences.forEach(sentence => {

                if (
                    current.length +
                    sentence.length <
                    650
                ) {

                    current +=
                        (current ? " " : "") +
                        sentence;

                } else {

                    if (current.trim()) {
                        paragraphs.push(
                            current.trim()
                        );
                    }

                    current = sentence;
                }
            });

            if (current.trim()) {
                paragraphs.push(
                    current.trim()
                );
            }
        }

        return paragraphs;
    }


    /* =====================================================
       RENDER ENGLISH + ARABIC
    ===================================================== */

    function renderParagraphs() {

        const container =
            $("paragraphsContainer");

        if (!container) return;

        container.innerHTML = "";

        if (
            currentParagraphs.length === 0
        ) {

            container.innerHTML = `
                <div class="item-card">
                    لم يتم العثور على نص داخل ملف PDF.
                </div>
            `;

            return;
        }

        currentParagraphs.forEach(
            (paragraph, index) => {

                const card =
                    document.createElement("div");

                card.className =
                    "paragraph-card";

                card.innerHTML = `

                    <div class="paragraph-number">
                        ${index + 1}
                    </div>

                    <div class="language-title">
                        🇬🇧 English
                    </div>

                    <div class="english-text">
                        ${escapeHTML(paragraph)}
                    </div>

                    <div class="language-title">
                        🇮🇶 العربية
                    </div>

                    <div
                        class="arabic-text"
                        id="translation-${index}">
                        اضغط «ترجمة الكل» لترجمة هذه الفقرة.
                    </div>
                `;

                container.appendChild(card);
            }
        );
    }


    /* =====================================================
       FREE TRANSLATION
       MyMemory API
    ===================================================== */

    async function translateParagraph(text) {

        const url =
            "https://api.mymemory.translated.net/get" +
            "?q=" +
            encodeURIComponent(text) +
            "&langpair=en|ar";

        const response =
            await fetch(url);

        if (!response.ok) {

            throw new Error(
                "Translation request failed"
            );
        }

        const data =
            await response.json();

        if (
            !data.responseData ||
            !data.responseData.translatedText
        ) {

            throw new Error(
                "No translation returned"
            );
        }

        return data
            .responseData
            .translatedText;
    }


    /* =====================================================
       TRANSLATE ALL PARAGRAPHS
    ===================================================== */

    $("translateAllBtn")?.addEventListener(
        "click",
        async () => {

            if (
                currentParagraphs.length === 0
            ) {

                showToast(
                    "اقرأ الملزمة أولاً 📚"
                );

                return;
            }

            const button =
                $("translateAllBtn");

            button.disabled = true;

            button.textContent =
                "⏳ جاري الترجمة...";

            let successCount = 0;

            try {

                for (
                    let i = 0;
                    i < currentParagraphs.length;
                    i++
                ) {

                    const box =
                        $(`translation-${i}`);

                    if (!box) continue;

                    box.textContent =
                        `⏳ جاري ترجمة الفقرة ${i + 1}...`;

                    try {

                        const translation =
                            await translateParagraph(
                                currentParagraphs[i]
                            );

                        box.textContent =
                            translation;

                        successCount++;

                    } catch (error) {

                        console.error(
                            `Translation error paragraph ${i + 1}:`,
                            error
                        );

                        box.textContent =
                            "⚠️ تعذر ترجمة هذه الفقرة. حاولي مرة ثانية.";
                    }

                    await new Promise(
                        resolve =>
                            setTimeout(
                                resolve,
                                500
                            )
                    );
                }

                if (
                    successCount ===
                    currentParagraphs.length
                ) {

                    showToast(
                        "تمت ترجمة الملزمة بالكامل 💜🌍"
                    );

                } else {

                    showToast(
                        `تمت ترجمة ${successCount} فقرة من أصل ${currentParagraphs.length}.`
                    );
                }

            } finally {

                button.disabled = false;

                button.textContent =
                    "🌍 ترجمة الكل";
            }
        }
    );


    /* =====================================================
       SAVE HANDOUT
    ===================================================== */

    function saveCurrentHandout(fileName) {

        const handout = {

            id: Date.now(),

            name: fileName,

            text: currentPDFText,

            paragraphs: currentParagraphs,

            savedAt:
                new Date().toISOString()
        };

        const existingIndex =
            handouts.findIndex(
                item =>
                    item.name === fileName
            );

        if (existingIndex !== -1) {

            handouts[existingIndex] =
                handout;

        } else {

            handouts.push(handout);
        }

        saveData(
            "ssp_handouts",
            handouts
        );

        renderSavedHandouts();
        updateHome();
    }


    function renderSavedHandouts() {

        const list =
            $("savedHandoutsList");

        if (!list) return;

        list.innerHTML = "";

        if (handouts.length === 0) {

            list.innerHTML = `
                <div class="item-card">

                    <div class="item-info">

                        <div class="item-title">
                            لا توجد ملزمات محفوظة
                        </div>

                    </div>

                </div>
            `;

            return;
        }

        handouts.forEach(
            (handout, index) => {

                const card =
                    document.createElement("div");

                card.className =
                    "item-card";

                card.innerHTML = `

                    <div class="item-info">

                        <div class="item-title">
                            📄 ${escapeHTML(handout.name)}
                        </div>

                        <div class="item-details">
                            ${
                                handout.paragraphs?.length ||
                                0
                            }
                            فقرة محفوظة
                        </div>

                    </div>

                    <button
                        class="primary-button"
                        data-open-handout="${index}">
                        فتح
                    </button>

                    <button
                        class="delete-button"
                        data-delete-handout="${index}">
                        حذف
                    </button>
                `;

                list.appendChild(card);
            }
        );

        list.querySelectorAll(
            "[data-open-handout]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.openHandout
                        );

                    const handout =
                        handouts[index];

                    if (!handout) return;

                    currentPDFText =
                        handout.text || "";

                    currentParagraphs =
                        handout.paragraphs || [];

                    renderParagraphs();

                    $("translationArea")
                        ?.classList
                        .remove("hidden");

                    showToast(
                        "تم فتح الملزمة المحفوظة 📚"
                    );
                }
            );
        });

        list.querySelectorAll(
            "[data-delete-handout]"
        ).forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const index =
                        Number(
                            button.dataset.deleteHandout
                        );

                    handouts.splice(
                        index,
                        1
                    );

                    saveData(
                        "ssp_handouts",
                        handouts
                    );

                    renderSavedHandouts();
                    updateHome();

                    showToast(
                        "تم حذف الملزمة 🗑️"
                    );
                }
            );
        });
    }


    /* =====================================================
       DARK MODE
    ===================================================== */

    const darkModeToggle =
        $("darkModeToggle");

    const savedDarkMode =
        localStorage.getItem(
            "ssp_dark_mode"
        );

    if (savedDarkMode === "true") {

        document.body.classList.add(
            "dark-mode"
        );

        if (darkModeToggle) {
            darkModeToggle.checked = true;
        }
    }

    darkModeToggle?.addEventListener(
        "change",
        () => {

            const enabled =
                darkModeToggle.checked;

            document.body.classList.toggle(
                "dark-mode",
                enabled
            );

            localStorage.setItem(
                "ssp_dark_mode",
                enabled
            );
        }
    );


    /* =====================================================
       COLOR THEME
    ===================================================== */

    const themeSelect =
        $("themeSelect");

    function applyTheme(theme) {

        document.body.classList.toggle(
            "cyan-theme",
            theme === "cyan"
        );

        localStorage.setItem(
            "ssp_theme",
            theme
        );
    }

    const savedTheme =
        localStorage.getItem(
            "ssp_theme"
        ) || "pink";

    if (themeSelect) {
        themeSelect.value = savedTheme;
    }

    applyTheme(savedTheme);

    themeSelect?.addEventListener(
        "change",
        () => {

            const theme =
                themeSelect.value;

            applyTheme(theme);

            if (theme === "cyan") {

                showToast(
                    "تم اختيار اللون السماوي 🩵"
                );

            } else {

                showToast(
                    "تم الرجوع للوردي والبنفسجي 🌸💜"
                );
            }
        }
    );


    /* =====================================================
       LANGUAGE
    ===================================================== */

    const languageSelect =
        $("languageSelect");

    const savedLanguage =
        localStorage.getItem(
            "ssp_language"
        ) || "ar";

    if (languageSelect) {
        languageSelect.value =
            savedLanguage;
    }

    function applyLanguage(language) {

        const lang =
            language === "en"
                ? "en"
                : "ar";

        localStorage.setItem(
            "ssp_language",
            lang
        );

        document.documentElement.lang =
            lang;

        document.documentElement.dir =
            lang === "ar"
                ? "rtl"
                : "ltr";

        updateStaticTexts(lang);

        /* Update empty Home cards */
        updateTodayLecture();
        updateNextAssignment();
        updateNextQuiz();
    }

    applyLanguage(savedLanguage);

    languageSelect?.addEventListener(
        "change",
        () => {

            const language =
                languageSelect.value;

            applyLanguage(language);

            if (language === "en") {

                showToast(
                    "English mode selected 🇬🇧"
                );

            } else {

                showToast(
                    "تم اختيار اللغة العربية 🇮🇶"
                );
            }
        }
    );


    /* =====================================================
       NOTIFICATIONS
    ===================================================== */

    $("notificationBtn")?.addEventListener(
        "click",
        async () => {

            if (!("Notification" in window)) {

                showToast(
                    "هذا المتصفح لا يدعم الإشعارات."
                );

                return;
            }

            try {

                const permission =
                    await Notification.requestPermission();

                if (permission === "granted") {

                    showToast(
                        "تم تفعيل الإشعارات 🔔"
                    );

                    try {

                        new Notification(
                            "Smart Study Planner",
                            {
                                body:
                                    "تم تفعيل إشعارات الدراسة بنجاح 📚"
                            }
                        );

                    } catch {}

                } else if (
                    permission === "denied"
                ) {

                    showToast(
                        "تم رفض إذن الإشعارات."
                    );

                } else {

                    showToast(
                        "لم يتم تفعيل الإشعارات."
                    );
                }

            } catch {

                showToast(
                    "تعذر تشغيل الإشعارات."
                );
            }
        }
    );


    /* =====================================================
       CLOSE SETTINGS
    ===================================================== */

    $("closeSettingsBtn")?.addEventListener(
        "click",
        () => {

            const homeButton =
                document.querySelector(
                    '[data-section="home"]'
                );

            homeButton?.click();
        }
    );


    /* =====================================================
       INITIAL RENDER
    ===================================================== */

    renderLectures();
    renderWeeklySchedule();
    renderAssignments();
    renderQuizzes();
    renderSavedHandouts();
    updateHome();

    console.log(
        "Smart Study Planner is ready 💜"
    );

});