(function () {
  "use strict";

  const STORAGE_KEY = "training-course-progress-v1";
  const lessons = [
    { id: "w1-l1", title: "درس ۱ — محیط اجرا و انواع داده", href: "week-01/01-runtime-and-types.html" },
    { id: "w1-l2", title: "درس ۲ — شرط‌ها و حلقه‌ها", href: "week-01/02-control-flow.html" },
    { id: "w1-l3", title: "درس ۳ — ساختمان داده‌ها", href: "week-01/03-data-structures.html" },
    { id: "w1-l4", title: "درس ۴ — توابع و ماژول‌ها", href: "week-01/04-functions-and-modules.html" },
    { id: "w1-l5", title: "درس ۵ — فایل، خطا و تست", href: "week-01/05-files-errors-testing.html" },
    { id: "w1-l6", title: "درس ۶ — پروژهٔ تحلیل CSV", href: "week-01/06-data-inspector-project.html" },
    { id: "w1-exam", title: "آزمون جامع هفتهٔ اول", href: "week-01/07-week-exam.html" }
  ];

  function emptyState() {
    return { version: 1, read: {}, scores: {}, completed: [] };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const parsed = JSON.parse(raw);
      if (!parsed || parsed.version !== 1) return emptyState();

      const allowed = new Set(lessons.map(function (lesson) { return lesson.id; }));
      return {
        version: 1,
        read: parsed.read && typeof parsed.read === "object" ? parsed.read : {},
        scores: parsed.scores && typeof parsed.scores === "object" ? parsed.scores : {},
        completed: Array.isArray(parsed.completed)
          ? parsed.completed.filter(function (id) { return allowed.has(id); })
          : []
      };
    } catch (error) {
      return emptyState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (error) {
      showToast("ذخیرهٔ پیشرفت در این مرورگر ممکن نشد. فضای مرورگر یا تنظیمات حریم خصوصی را بررسی کن.");
      return false;
    }
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  function showToast(message) {
    let toast = document.getElementById("course-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "course-toast";
      toast.className = "course-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove("visible");
    }, 4200);
  }

  function indexOfLesson(id) {
    return lessons.findIndex(function (lesson) { return lesson.id === id; });
  }

  function isUnlocked(id) {
    const index = indexOfLesson(id);
    if (index < 0) return false;
    return index === 0 || state.completed.indexOf(lessons[index - 1].id) !== -1;
  }

  function quizFor(id) {
    return window.TRAINING_QUIZZES && window.TRAINING_QUIZZES[id];
  }

  function isPassed(id) {
    const quiz = quizFor(id);
    const score = Number(state.scores[id] || 0);
    return Boolean(quiz && score >= quiz.passMark);
  }

  function tryComplete(id) {
    const quiz = quizFor(id);
    if (!quiz || !state.read[id] || !isPassed(id)) return false;
    if (state.completed.indexOf(id) === -1) {
      state.completed.push(id);
      saveState();
      showToast("درس تکمیل شد؛ مرحلهٔ بعدی باز شد.");
      renderDashboard();
    }
    return true;
  }

  function renderQuiz(root, id) {
    const quiz = quizFor(id);
    if (!quiz) {
      root.textContent = "آزمون این بخش در دسترس نیست.";
      return;
    }

    const questionsHtml = quiz.questions.map(function (question, index) {
      const optionsHtml = question.options.map(function (option, optionIndex) {
        return "<label class='quiz-option'><input type='radio' name='question-" + index +
          "' value='" + optionIndex + "'><span>" + escapeHtml(option) + "</span></label>";
      }).join("");

      return "<fieldset class='quiz-question' data-question='" + index + "'>" +
        "<legend><span class='question-number'>" + (index + 1) + "</span>" +
        escapeHtml(question.q) + "</legend>" +
        "<div class='quiz-options'>" + optionsHtml + "</div>" +
        "<div class='question-feedback' aria-live='polite'></div>" +
        "</fieldset>";
    }).join("");

    root.innerHTML =
      "<div class='quiz-heading'><strong>آزمون این درس</strong>" +
      "<span>" + quiz.questions.length + " سؤال · قبولی از " + quiz.passMark + "٪</span></div>" +
      "<form class='quiz-form'>" + questionsHtml +
      "<button class='quiz-submit' type='submit'>تصحیح آزمون</button>" +
      "<div class='quiz-result' role='status' aria-live='polite'></div></form>";

    const form = root.querySelector("form");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const answers = [];
      for (let index = 0; index < quiz.questions.length; index += 1) {
        const selected = form.querySelector("input[name='question-" + index + "']:checked");
        if (!selected) {
          const result = form.querySelector(".quiz-result");
          result.className = "quiz-result failed";
          result.textContent = "برای تصحیح، به همهٔ سؤال‌ها پاسخ بده.";
          return;
        }
        answers.push(Number(selected.value));
      }

      let correctCount = 0;
      quiz.questions.forEach(function (question, index) {
        const correct = answers[index] === question.answer;
        if (correct) correctCount += 1;
        const fieldset = form.querySelector("[data-question='" + index + "']");
        const feedback = fieldset.querySelector(".question-feedback");
        fieldset.classList.toggle("answer-correct", correct);
        fieldset.classList.toggle("answer-wrong", !correct);
        feedback.textContent = (correct ? "درست. " : "نادرست. پاسخ صحیح: " +
          question.options[question.answer] + ". ") + question.explanation;
      });

      const score = Math.round((correctCount / quiz.questions.length) * 100);
      const passedNow = score >= quiz.passMark;
      const previousBest = Number(state.scores[id] || 0);
      state.scores[id] = Math.max(previousBest, score);
      saveState();
      const completed = tryComplete(id);
      const result = form.querySelector(".quiz-result");
      result.className = "quiz-result " + (passedNow ? "passed" : "failed");
      result.textContent = "نتیجه: " + correctCount + " از " + quiz.questions.length +
        " پاسخ صحیح (" + score + "٪). " +
        (passedNow
          ? (state.read[id] ? "آزمون قبول شد و درس تکمیل است." : "آزمون قبول شد؛ تأیید مطالعه را نیز فعال کن.")
          : "برای بازشدن مرحلهٔ بعد باید حداقل " + quiz.passMark + "٪ بگیری. دوباره تلاش کن.");
      if (completed) renderDashboard();
    });
  }

  function renderCheckpoint(element) {
    const id = element.getAttribute("data-lesson");
    const lesson = lessons.find(function (item) { return item.id === id; });
    if (!lesson) {
      element.textContent = "شناسهٔ درس معتبر نیست.";
      return;
    }

    if (!isUnlocked(id)) {
      document.body.classList.add("lesson-locked");
      element.innerHTML = "<div class='locked-notice'><strong>این درس هنوز قفل است.</strong>" +
        "<p>برای بازشدن این بخش، درس قبلی را مطالعه کن، آزمونش را با حداقل ۸۰٪ بگذران و تکمیل آن را ثبت کن.</p>" +
        "<a href='../../index.html'>بازگشت به داشبورد</a></div>";
      return;
    }

    const readChecked = Boolean(state.read[id]);
    const bestScore = state.scores[id] === undefined ? "هنوز آزمونی ثبت نشده" : "بهترین نمره: " + state.scores[id] + "٪";
    element.innerHTML =
      "<section class='lesson-gate'>" +
      "<h2>ثبت مطالعه و ارزیابی</h2>" +
      "<label class='read-confirm'><input type='checkbox' class='read-checkbox' " +
      (readChecked ? "checked" : "") + "><span>این درس را کامل خواندم، مثال‌ها را اجرا کردم و تمرین آن را انجام دادم.</span></label>" +
      "<p class='best-score'>" + escapeHtml(bestScore) + "</p>" +
      "<div class='lesson-quiz'></div>" +
      "<p class='completion-state' role='status'></p>" +
      "</section>";

    const checkbox = element.querySelector(".read-checkbox");
    checkbox.addEventListener("change", function () {
      state.read[id] = checkbox.checked;
      saveState();
      if (tryComplete(id)) {
        element.querySelector(".completion-state").textContent = "این درس تکمیل شده است.";
      } else {
        element.querySelector(".completion-state").textContent = checkbox.checked
          ? "ثبت مطالعه انجام شد؛ برای تکمیل درس باید آزمون را نیز قبول شوی."
          : "تأیید مطالعه برداشته شد.";
      }
    });

    renderQuiz(element.querySelector(".lesson-quiz"), id);
    if (state.completed.indexOf(id) !== -1) {
      element.querySelector(".completion-state").textContent = "این درس قبلاً تکمیل شده است.";
    } else if (isPassed(id) && !readChecked) {
      element.querySelector(".completion-state").textContent = "آزمون قبول شده؛ تأیید مطالعه باقی مانده است.";
    }
  }

  function renderDashboard() {
    const root = document.getElementById("course-dashboard");
    if (!root) return;

    const completedCount = state.completed.length;
    const percentage = Math.round((completedCount / lessons.length) * 100);
    const rows = lessons.map(function (lesson) {
      const completed = state.completed.indexOf(lesson.id) !== -1;
      const unlocked = isUnlocked(lesson.id);
      const score = state.scores[lesson.id];
      const status = completed ? "تکمیل‌شده" : (unlocked ? "باز" : "قفل");
      const statusClass = completed ? "done" : (unlocked ? "open" : "locked");
      const action = unlocked
        ? "<a class='dashboard-link' href='" + lesson.href + "'>" + (completed ? "مرور درس" : "ورود به درس") + "</a>"
        : "<span class='dashboard-locked'>پس از تکمیل مرحلهٔ قبل</span>";

      return "<div class='dashboard-row'>" +
        "<div class='dashboard-lesson'><span class='status-dot " + statusClass + "'></span>" +
        "<div><strong>" + escapeHtml(lesson.title) + "</strong>" +
        "<small>" + status + (score === undefined ? "" : " · بهترین نمره " + score + "٪") + "</small></div></div>" +
        "<div class='dashboard-action'>" + action + "</div></div>";
    }).join("");

    root.innerHTML =
      "<div class='progress-summary'><div><strong>پیشرفت هفتهٔ اول</strong>" +
      "<span>" + completedCount + " از " + lessons.length + " مرحله</span></div>" +
      "<div class='progress-track'><span style='width:" + percentage + "%'></span></div>" +
      "<small>" + percentage + "٪ تکمیل شده</small></div>" +
      "<div class='dashboard-list'>" + rows + "</div>" +
      "<div class='backup-tools'><button type='button' id='export-progress'>خروجی گرفتن از پیشرفت</button>" +
      "<label class='import-button'>بازیابی پیشرفت از JSON<input id='import-progress' type='file' accept='.json,application/json'></label>" +
      "<small>فایل پشتیبان فقط وضعیت مطالعه، نمره‌ها و درس‌های تکمیل‌شده را شامل می‌شود.</small></div>";

    root.querySelector("#export-progress").addEventListener("click", function () {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "training-progress.json";
      anchor.click();
      URL.revokeObjectURL(url);
    });

    root.querySelector("#import-progress").addEventListener("change", function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || imported.version !== 1) throw new Error("نسخهٔ فایل پشتیبان معتبر نیست.");
          const allowed = new Set(lessons.map(function (lesson) { return lesson.id; }));
          const newState = emptyState();
          newState.read = {};
          newState.scores = {};
          newState.completed = Array.isArray(imported.completed)
            ? imported.completed.filter(function (id) { return allowed.has(id); })
            : [];
          allowed.forEach(function (id) {
            if (imported.read && imported.read[id] === true) newState.read[id] = true;
            const score = imported.scores && Number(imported.scores[id]);
            if (Number.isFinite(score) && score >= 0 && score <= 100) newState.scores[id] = score;
          });
          state = newState;
          saveState();
          renderDashboard();
          showToast("پیشرفت از فایل پشتیبان بازیابی شد.");
        } catch (error) {
          showToast("فایل پشتیبان قابل بازیابی نیست: " + error.message);
        }
      };
      reader.readAsText(file, "utf-8");
    });
  }

  document.addEventListener("click", function (event) {
    const link = event.target.closest("a[href]");
    if (!link) return;

    let targetPath = "";
    try {
      targetPath = new URL(link.href, window.location.href).pathname;
    } catch (error) {
      return;
    }

    const targetLesson = lessons.find(function (lesson) {
      return targetPath.endsWith(lesson.href);
    });
    if (targetLesson && !isUnlocked(targetLesson.id)) {
      event.preventDefault();
      showToast("این مرحله قفل است؛ ابتدا مرحلهٔ قبلی را تکمیل کن.");
    }
  });

  document.addEventListener("DOMContentLoaded", function () {
    renderDashboard();
    document.querySelectorAll(".lesson-checkpoint").forEach(renderCheckpoint);
  });
})();