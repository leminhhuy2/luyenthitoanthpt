const GOOGLE_SHEET_ID = "1axIRRFYm_CP2mTeHewP-jrt2y_Ry3G_yOubBDBwLZAc";
const SHEET_CACHE_KEY = "toan_thpt_sheet_exams_cache_v1";
const STORAGE_KEY = "toan11_exam_session_v1";
const HISTORY_STORAGE_KEY = "toan_thpt_exam_history_v1";
const HISTORY_LOG_STORAGE_KEY = "toan_thpt_exam_detailed_logs_v1";
const THEME_STORAGE_KEY = "toan_thpt_theme_v1";
const SHUFFLE_PREF_KEY = "toan_thpt_shuffle_prefs_v1";
const OPTION_LABELS = ["A", "B", "C", "D"];

const appState = {
  currentView: "home", // "home" | "exam" | "result"
  currentExam: null,
  userAnswers: {
    part1: {},
    part2: {},
    part3: {},
    part4: {},
    part4SelfScores: {}
  },
  timeLeft: 0,
  timerInterval: null,
  isSubmitted: false,
  lastGradingResult: null,
  selectedGrade: "all",
  searchQuery: "",
  shuffleQuestions: false,
  shuffleOptions: false
};

// ================= KHỞI TẠO & ĐIỀU HƯỚNG =================
document.addEventListener("DOMContentLoaded", () => {
  bindStaticEvents();
  initApp();
});

function applyTheme(theme) {
  const next = theme === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (err) {}

  const btnMain = document.getElementById("btn-theme-toggle");
  const btnSticky = document.getElementById("btn-theme-sticky");
  if (btnMain) btnMain.textContent = next === "dark" ? "Giao diện Sáng" : "Giao diện Tối";
  if (btnSticky) btnSticky.textContent = next === "dark" ? "Sáng" : "Tối";
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  applyTheme(current === "dark" ? "light" : "dark");
}


// ================= THUẬT TOÁN TRỘN ĐỀ FISHER-YATES =================
function loadShufflePrefs() {
  try {
    const raw = localStorage.getItem(SHUFFLE_PREF_KEY);
    if (!raw) return { shuffleQuestions: false, shuffleOptions: false };
    const parsed = JSON.parse(raw);
    return {
      shuffleQuestions: Boolean(parsed.shuffleQuestions),
      shuffleOptions: Boolean(parsed.shuffleOptions)
    };
  } catch (err) {
    return { shuffleQuestions: false, shuffleOptions: false };
  }
}

function saveShufflePrefs() {
  try {
    localStorage.setItem(
      SHUFFLE_PREF_KEY,
      JSON.stringify({
        shuffleQuestions: Boolean(appState.shuffleQuestions),
        shuffleOptions: Boolean(appState.shuffleOptions)
      })
    );
  } catch (err) {}
}

function fisherYatesShuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

function buildExamSessionInstance(rawExam) {
  const examCopy = JSON.parse(JSON.stringify(rawExam));
  const doQ = Boolean(appState.shuffleQuestions);
  const doOpt = Boolean(appState.shuffleOptions);
  examCopy._isShuffled = doQ || doOpt;

  if (!examCopy.questions) return examCopy;

  // Phần I: Trộn thứ tự câu và/hoặc đảo 4 phương án A, B, C, D (cập nhật lại correctIndex)
  if (Array.isArray(examCopy.questions.part1)) {
    if (doQ) {
      examCopy.questions.part1 = fisherYatesShuffle(examCopy.questions.part1);
    }
    if (doOpt) {
      examCopy.questions.part1 = examCopy.questions.part1.map((q) => {
        if (!Array.isArray(q.options) || q.options.length === 0) return q;
        const tagged = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === Number(q.correctIndex)
        }));
        const shuffledOpts = fisherYatesShuffle(tagged);
        return {
          ...q,
          options: shuffledOpts.map((item) => item.text),
          correctIndex: shuffledOpts.findIndex((item) => item.isCorrect)
        };
      });
    }
  }

  // Phần II: Trộn thứ tự câu và/hoặc đảo 4 mệnh đề (gán lại nhãn a, b, c, d)
  if (Array.isArray(examCopy.questions.part2)) {
    if (doQ) {
      examCopy.questions.part2 = fisherYatesShuffle(examCopy.questions.part2);
    }
    if (doOpt) {
      const stmtLabels = ["a", "b", "c", "d"];
      examCopy.questions.part2 = examCopy.questions.part2.map((q) => {
        if (!Array.isArray(q.statements) || q.statements.length === 0) return q;
        const shuffledStmts = fisherYatesShuffle(q.statements).map((st, idx) => ({
          ...st,
          originalId: st.originalId || st.id,
          id: stmtLabels[idx] || st.id
        }));
        return {
          ...q,
          statements: shuffledStmts
        };
      });
    }
  }

  // Phần III & Phần IV: Trộn thứ tự câu trong từng phần nếu bật Trộn câu hỏi
  if (doQ && Array.isArray(examCopy.questions.part3)) {
    examCopy.questions.part3 = fisherYatesShuffle(examCopy.questions.part3);
  }
  if (doQ && Array.isArray(examCopy.questions.part4)) {
    examCopy.questions.part4 = fisherYatesShuffle(examCopy.questions.part4);
  }

  return examCopy;
}

function bindStaticEvents() {
  const savedTheme = (() => { try { return localStorage.getItem(THEME_STORAGE_KEY); } catch (e) { return 'dark'; } })();
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
  document.querySelectorAll('.theme-toggle-btn').forEach((btn) => btn.addEventListener('click', toggleTheme));

  const prefs = loadShufflePrefs();
  appState.shuffleQuestions = prefs.shuffleQuestions;
  appState.shuffleOptions = prefs.shuffleOptions;

  const chkShuffleQ = document.getElementById("chk-shuffle-questions");
  const chkShuffleOpt = document.getElementById("chk-shuffle-options");
  if (chkShuffleQ) {
    chkShuffleQ.checked = appState.shuffleQuestions;
    chkShuffleQ.addEventListener("change", (e) => {
      appState.shuffleQuestions = Boolean(e.target.checked);
      saveShufflePrefs();
    });
  }
  if (chkShuffleOpt) {
    chkShuffleOpt.checked = appState.shuffleOptions;
    chkShuffleOpt.addEventListener("change", (e) => {
      appState.shuffleOptions = Boolean(e.target.checked);
      saveShufflePrefs();
    });
  }

  const filterTabs = document.querySelectorAll(".filter-tab");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      appState.selectedGrade = tab.getAttribute("data-grade") || "all";
      renderExamList();
    });
  });

  const searchInput = document.getElementById("exam-search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      appState.searchQuery = (e.target.value || "").trim().toLowerCase();
      renderExamList();
    });
  }

  const btnSyncSheet = document.getElementById("btn-sync-sheet");
  if (btnSyncSheet) {
    btnSyncSheet.addEventListener("click", () => syncExamsFromGoogleSheet(true));
  }
  const btnOpenHistory = document.getElementById("btn-open-history");
  const btnCloseHistory = document.getElementById("btn-close-history");
  const historyModal = document.getElementById("history-modal");
  const btnExportHistory = document.getElementById("btn-export-history");
  const inputImportHistory = document.getElementById("input-import-history");
  const btnClearHistory = document.getElementById("btn-clear-history");

  if (btnOpenHistory) {
    btnOpenHistory.addEventListener("click", () => {
      renderHistoryModal();
      if (historyModal) historyModal.classList.remove("hidden");
    });
  }
  if (btnCloseHistory) {
    btnCloseHistory.addEventListener("click", () => {
      if (historyModal) historyModal.classList.add("hidden");
    });
  }
  if (historyModal) {
    historyModal.addEventListener("click", (e) => {
      if (e.target === historyModal) historyModal.classList.add("hidden");
    });
  }
  if (btnExportHistory) {
    btnExportHistory.addEventListener("click", exportHistoryToJson);
  }
  if (inputImportHistory) {
    inputImportHistory.addEventListener("change", importHistoryFromJson);
  }
  if (btnClearHistory) {
    btnClearHistory.addEventListener("click", clearAllHistoryData);
  }

  const btnSubmitTop = document.getElementById("btn-submit-top");
  const btnSubmitExam = document.getElementById("btn-submit-exam");
  const btnBackHome = document.getElementById("btn-back-home");
  const btnRetryExam = document.getElementById("btn-retry-exam");
  const btnHomeFromResult = document.getElementById("btn-home-from-result");

  if (btnSubmitTop) {
    btnSubmitTop.addEventListener("click", () => submitExam(false));
  }
  if (btnSubmitExam) {
    btnSubmitExam.addEventListener("click", () => submitExam(false));
  }
  if (btnBackHome) {
    btnBackHome.addEventListener("click", () => {
      const ok = confirm("Quay lại danh sách đề sẽ hủy phiên làm bài hiện tại. Bạn chắc chắn chứ?");
      if (!ok) return;
      stopTimer();
      clearSavedSession();
      appState.currentExam = null;
      appState.isSubmitted = false;
      appState.lastGradingResult = null;
      switchView("home");
      renderExamList();
    });
  }
  if (btnRetryExam) {
    btnRetryExam.addEventListener("click", () => {
      if (appState.currentExam) {
        startExam(appState.currentExam.id);
      }
    });
  }
  if (btnHomeFromResult) {
    btnHomeFromResult.addEventListener("click", () => {
      stopTimer();
      clearSavedSession();
      appState.currentExam = null;
      appState.isSubmitted = false;
      appState.lastGradingResult = null;
      switchView("home");
      renderExamList();
    });
  }
}

function initApp() {
  hydrateCachedSheetExams();
  syncExamsFromGoogleSheet(false);
  const saved = loadSavedSession();
  if (saved && saved.examId) {
    const foundExam =
      saved.examSnapshot ||
      (typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : []).find(
        (item) => item.id === saved.examId
      );
    if (foundExam && !saved.isSubmitted && saved.timeLeft > 0) {
      appState.currentExam = foundExam;
      appState.userAnswers = normalizeUserAnswers(saved.userAnswers);
      appState.timeLeft = saved.timeLeft;
      appState.isSubmitted = false;
      appState.lastGradingResult = null;

      switchView("exam");
      renderExamSession(foundExam);
      startTimer();
      return;
    }
  }

  switchView("home");
  renderExamList();
}

function switchView(viewName) {
  appState.currentView = viewName;

  const homeView = document.getElementById("view-home");
  const examView = document.getElementById("view-exam");
  const resultView = document.getElementById("view-result");
  const stickyBar = document.getElementById("sticky-timer-bar");

  if (homeView) homeView.classList.toggle("hidden", viewName !== "home");
  if (examView) examView.classList.toggle("hidden", viewName !== "exam");
  if (resultView) resultView.classList.toggle("hidden", viewName !== "result");

  if (stickyBar) {
    const showTimerBar = viewName === "exam" && !appState.isSubmitted;
    stickyBar.classList.toggle("hidden", !showTimerBar);
    document.body.classList.toggle("has-sticky-timer", showTimerBar);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function normalizeUserAnswers(raw) {
  return {
    part1: raw && typeof raw.part1 === "object" && raw.part1 !== null ? { ...raw.part1 } : {},
    part2: raw && typeof raw.part2 === "object" && raw.part2 !== null ? { ...raw.part2 } : {},
    part3: raw && typeof raw.part3 === "object" && raw.part3 !== null ? { ...raw.part3 } : {},
    part4: raw && typeof raw.part4 === "object" && raw.part4 !== null ? { ...raw.part4 } : {},
    part4SelfScores: raw && typeof raw.part4SelfScores === "object" && raw.part4SelfScores !== null ? { ...raw.part4SelfScores } : {}
  };
}

// ================= MÀN HÌNH 1: DANH SÁCH ĐỀ THI =================
function loadExamHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    return {};
  }
}

function loadDetailedHistoryLogs() {
  try {
    const raw = localStorage.getItem(HISTORY_LOG_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function updateHistoryCountBadge() {
  const badge = document.getElementById("history-count-badge");
  if (!badge) return;
  const logs = loadDetailedHistoryLogs();
  const summary = loadExamHistory();
  const totalAttemptsFromSummary = Object.values(summary).reduce(
    (acc, item) => acc + Number(item.attempts || 0),
    0
  );
  badge.textContent = String(Math.max(logs.length, totalAttemptsFromSummary));
}

function extractWrongQuestionLabels(exam, gradingResult) {
  const wrongLabels = [];
  if (!exam || !gradingResult || !gradingResult.details) return wrongLabels;

  (gradingResult.details.part1 || []).forEach((d, idx) => {
    if (d.status !== "correct") {
      wrongLabels.push(`Phần I - Câu ${idx + 1}`);
    }
  });

  (gradingResult.details.part2 || []).forEach((d, idx) => {
    if (d.status !== "correct") {
      const wrongStmts = (d.statements || [])
        .filter((s) => !s.isCorrect)
        .map((s) => s.id)
        .join(", ");
      wrongLabels.push(`Phần II - Câu ${idx + 1} (sai ý ${wrongStmts || "?"})`);
    }
  });

  (gradingResult.details.part3 || []).forEach((d, idx) => {
    if (d.status !== "correct") {
      wrongLabels.push(`Phần III - Câu ${idx + 1}`);
    }
  });

  return wrongLabels;
}

function formatDurationSeconds(sec) {
  const safe = Math.max(0, Math.round(Number(sec) || 0));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  if (m === 0) return `${s} giây`;
  return `${m} phút ${String(s).padStart(2, "0")} giây`;
}

function recordExamAttemptLog(exam, gradingResult, timeSpentSeconds) {
  try {
    const logs = loadDetailedHistoryLogs();
    const entry = {
      attemptId: "att_" + Date.now(),
      examId: exam.id,
      examTitle: exam.title,
      grade: exam.grade || 11,
      school: exam.school || "",
      submittedAt: new Date().toISOString(),
      timeSpentSeconds: Math.max(1, Math.round(Number(timeSpentSeconds) || 0)),
      totalScore: Number(gradingResult.totalScore || 0),
      partScores: {
        part1: Number(gradingResult.partScores?.part1 || 0),
        part2: Number(gradingResult.partScores?.part2 || 0),
        part3: Number(gradingResult.partScores?.part3 || 0),
        part4: Number(gradingResult.partScores?.part4 || 0)
      },
      wrongQuestions: extractWrongQuestionLabels(exam, gradingResult)
    };
    logs.unshift(entry);
    localStorage.setItem(HISTORY_LOG_STORAGE_KEY, JSON.stringify(logs.slice(0, 200)));
  } catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function updateLatestAttemptLogScore(examId, newTotalScore, part4Score) {
  try {
    const logs = loadDetailedHistoryLogs();
    const target = logs.find((item) => item.examId === examId);
    if (target) {
      target.totalScore = Number(newTotalScore || 0);
      if (!target.partScores) target.partScores = {};
      target.partScores.part4 = Number(part4Score || 0);
      localStorage.setItem(HISTORY_LOG_STORAGE_KEY, JSON.stringify(logs));
    }
  } catch (err) {}
}

function saveExamHistory(examId, score, isSelfGradeUpdate = false) {
  try {
    const history = loadExamHistory();
    const prev = history[examId] || { bestScore: 0, attempts: 0 };
    history[examId] = {
      bestScore: Math.max(Number(prev.bestScore || 0), Number(score || 0)),
      attempts: isSelfGradeUpdate ? Math.max(1, Number(prev.attempts || 1)) : Number(prev.attempts || 0) + 1,
      lastAttemptAt: new Date().toISOString()
    };
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    updateHistoryCountBadge();
  } catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function renderHistoryModal() {
  const statsEl = document.getElementById("history-stats-overview");
  const listEl = document.getElementById("history-log-list");
  if (!statsEl || !listEl) return;

  const summary = loadExamHistory();
  const logs = loadDetailedHistoryLogs();
  const exams = typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : [];
  const examMap = new Map(exams.map((e) => [e.id, e]));

  const totalAttempts = Math.max(
    logs.length,
    Object.values(summary).reduce((acc, x) => acc + Number(x.attempts || 0), 0)
  );
  const completedExamsCount = Object.keys(summary).length;
  const highestEver = Object.values(summary).reduce(
    (maxVal, x) => Math.max(maxVal, Number(x.bestScore || 0)),
    0
  );
  const avgScore =
    logs.length > 0
      ? logs.reduce((acc, x) => acc + Number(x.totalScore || 0), 0) / logs.length
      : highestEver;

  statsEl.innerHTML = `
    <div class="stat-mini-card">
      <span class="stat-mini-label">Tổng số lượt nộp bài</span>
      <strong class="stat-mini-value">${totalAttempts} lượt</strong>
    </div>
    <div class="stat-mini-card">
      <span class="stat-mini-label">Số đề đã luyện</span>
      <strong class="stat-mini-value">${completedExamsCount} / ${exams.length} đề</strong>
    </div>
    <div class="stat-mini-card">
      <span class="stat-mini-label">Điểm cao nhất đạt được</span>
      <strong class="stat-mini-value">${highestEver.toFixed(2)} / 10</strong>
    </div>
    <div class="stat-mini-card">
      <span class="stat-mini-label">Điểm trung bình các lượt</span>
      <strong class="stat-mini-value">${avgScore.toFixed(2)} / 10</strong>
    </div>
  `;

  if (logs.length === 0 && completedExamsCount === 0) {
    listEl.innerHTML = `<div class="history-log-item"><p style="margin:0">Bạn chưa có lượt nộp bài nào. Hãy chọn một đề để bắt đầu luyện tập hoặc bấm <b>Nhập file JSON</b> để khôi phục dữ liệu cũ!</p></div>`;
    return;
  }

  let html = "";
  logs.forEach((log) => {
    const dateStr = new Date(log.submittedAt).toLocaleString("vi-VN");
    const p1 = Number(log.partScores?.part1 || 0).toFixed(2);
    const p2 = Number(log.partScores?.part2 || 0).toFixed(2);
    const p3 = Number(log.partScores?.part3 || 0).toFixed(2);
    const p4 = Number(log.partScores?.part4 || 0).toFixed(2);
    const wrongList = Array.isArray(log.wrongQuestions) ? log.wrongQuestions : [];
    const wrongHtml =
      wrongList.length === 0
        ? `<span class="perfect-tag">✓ Trả lời đúng toàn bộ các câu trắc nghiệm</span>`
        : wrongList.map((w) => `<span class="wrong-tag">${escapeHtml(w)}</span>`).join("");

    html += `
      <div class="history-log-item">
        <div class="history-log-top">
          <div class="history-log-title">${escapeHtml(log.examTitle || log.examId)}</div>
          <div class="history-log-score">${Number(log.totalScore || 0).toFixed(2)} / 10đ</div>
        </div>
        <div class="history-log-meta">
          <span>🕒 Ngày làm: <b>${escapeHtml(dateStr)}</b></span>
          <span>⏱️ Thời gian làm: <b>${escapeHtml(formatDurationSeconds(log.timeSpentSeconds))}</b></span>
          <span>📌 Điểm từng phần: <b>P.I: ${p1}đ • P.II: ${p2}đ • P.III: ${p3}đ${Number(p4) > 0 ? ` • TL: ${p4}đ` : ""}</b></span>
        </div>
        <div class="history-wrong-list">
          <strong>Câu cần xem lại:</strong> ${wrongHtml}
        </div>
      </div>
    `;
  });

  // Hiển thị thêm các đề đã lưu ở bản v1 (trước khi có log chi tiết) nếu chưa nằm trong logs
  Object.entries(summary).forEach(([examId, info]) => {
    const hasInLog = logs.some((l) => l.examId === examId);
    if (!hasInLog) {
      const exObj = examMap.get(examId);
      const title = exObj ? exObj.title : examId;
      const dateStr = info.lastAttemptAt ? new Date(info.lastAttemptAt).toLocaleString("vi-VN") : "Bản trước";
      html += `
        <div class="history-log-item">
          <div class="history-log-top">
            <div class="history-log-title">${escapeHtml(title)}</div>
            <div class="history-log-score">Cao nhất: ${Number(info.bestScore || 0).toFixed(2)} / 10đ</div>
          </div>
          <div class="history-log-meta">
            <span>🕒 Lần cuối: <b>${escapeHtml(dateStr)}</b></span>
            <span>🔁 Số lần làm: <b>${Number(info.attempts || 1)} lần</b></span>
          </div>
        </div>
      `;
    }
  });

  listEl.innerHTML = html;
}

function exportHistoryToJson() {
  const payload = {
    version: "webluyenthi-backup-v2",
    exportedAt: new Date().toISOString(),
    theme: document.documentElement.getAttribute("data-theme") || "dark",
    summaryHistory: loadExamHistory(),
    detailedLogs: loadDetailedHistoryLogs()
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const today = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `webluyenthi_history_backup_${today}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function importHistoryFromJson(event) {
  const file = event.target?.files?.[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(String(e.target?.result || "{}"));
      const currentSummary = loadExamHistory();
      const incomingSummary = data.summaryHistory && typeof data.summaryHistory === "object" ? data.summaryHistory : {};

      // Gộp summaryHistory (giữ điểm cao nhất và cộng/lấy max số lần làm)
      Object.entries(incomingSummary).forEach(([examId, item]) => {
        const prev = currentSummary[examId];
        if (!prev) {
          currentSummary[examId] = item;
        } else {
          currentSummary[examId] = {
            bestScore: Math.max(Number(prev.bestScore || 0), Number(item.bestScore || 0)),
            attempts: Math.max(Number(prev.attempts || 0), Number(item.attempts || 0)),
            lastAttemptAt:
              new Date(item.lastAttemptAt || 0) > new Date(prev.lastAttemptAt || 0)
                ? item.lastAttemptAt
                : prev.lastAttemptAt
          };
        }
      });

      // Gộp detailedLogs theo attemptId
      const currentLogs = loadDetailedHistoryLogs();
      const incomingLogs = Array.isArray(data.detailedLogs) ? data.detailedLogs : [];
      const seenIds = new Set(currentLogs.map((x) => x.attemptId));
      incomingLogs.forEach((log) => {
        if (log && log.attemptId && !seenIds.has(log.attemptId)) {
          currentLogs.push(log);
          seenIds.add(log.attemptId);
        }
      });
      currentLogs.sort((a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0));

      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(currentSummary));
      localStorage.setItem(HISTORY_LOG_STORAGE_KEY, JSON.stringify(currentLogs.slice(0, 200)));

      updateHistoryCountBadge();
      renderExamList();
      renderHistoryModal();
      alert("Đã khôi phục và gộp lịch sử làm bài thành công!");
    } catch (err) {
      alert("File JSON không hợp lệ. Vui lòng chọn đúng file sao lưu từ Webluyenthi.");
    } finally {
      event.target.value = "";
    }
  };
  reader.readAsText(file);
}

function clearAllHistoryData() {
  const ok = confirm("Bạn có chắc muốn xóa toàn bộ lịch sử làm bài trên trình duyệt này không? (Hãy Xuất file JSON trước nếu muốn giữ bản sao lưu)");
  if (!ok) return;
  try {
    localStorage.removeItem(HISTORY_STORAGE_KEY);
    localStorage.removeItem(HISTORY_LOG_STORAGE_KEY);
  } catch (err) {}
  updateHistoryCountBadge();
  renderExamList();
  renderHistoryModal();
}

function renderExamList() {
  const listEl = document.getElementById("exam-list");
  const countEl = document.getElementById("exam-count-label");
  if (!listEl) return;

  const exams = typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : [];
  const history = loadExamHistory();

  const filtered = exams.filter((exam) => {
    const gradeVal = String(exam.grade || 11);
    const matchGrade =
      appState.selectedGrade === "all" || gradeVal === String(appState.selectedGrade);

    if (!matchGrade) return false;
    if (!appState.searchQuery) return true;

    const haystack = [
      exam.title,
      exam.description,
      exam.school,
      exam.examType,
      "lop " + gradeVal,
      "lớp " + gradeVal,
      "toán " + gradeVal
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(appState.searchQuery);
  });

  if (countEl) {
    countEl.textContent = `${filtered.length} / ${exams.length} đề`;
  }

  if (filtered.length === 0) {
    listEl.innerHTML = `<div class="exam-card"><p>Không tìm thấy đề thi nào phù hợp với bộ lọc hiện tại.</p></div>`;
    return;
  }

  listEl.innerHTML = filtered
    .map((exam) => {
      const p1Count = exam.questions?.part1?.length || 0;
      const p2Count = exam.questions?.part2?.length || 0;
      const p3Count = exam.questions?.part3?.length || 0;
      const p4Count = exam.questions?.part4?.length || 0;
      const totalQ = p1Count + p2Count + p3Count + p4Count;
      const partsSummaryArr = [];
      if (p1Count > 0) partsSummaryArr.push(`Phần I: <b>${p1Count}</b> TN`);
      if (p2Count > 0) partsSummaryArr.push(`Phần II: <b>${p2Count}</b> Đúng/Sai`);
      if (p3Count > 0) partsSummaryArr.push(`Phần III: <b>${p3Count}</b> Trả lời ngắn`);
      if (p4Count > 0) partsSummaryArr.push(`Tự luận: <b>${p4Count}</b> câu`);
      const grade = exam.grade || 11;
      const gradeClass = grade === 12 ? "badge-grade-12" : "badge-grade-11";
      const hist = history[exam.id];

      const bestBadge = hist
        ? `<span class="exam-badge badge-best-score">Cao nhất: ${Number(hist.bestScore).toFixed(2)}đ (${hist.attempts} lần)</span>`
        : "";

      const schoolBadge = exam.school
        ? `<span class="exam-badge badge-school">${escapeHtml(exam.school)}</span>`
        : "";

      const sourceLink = exam.sourceUrl
        ? `<a class="exam-source-link" href="${escapeAttr(exam.sourceUrl)}" target="_blank" rel="noopener noreferrer">Nguồn tham khảo ↗</a>`
        : "";

      return `
        <article class="exam-card">
          <div>
            <div class="exam-badges">
              <span class="exam-badge ${gradeClass}">Toán ${grade}</span>
              ${schoolBadge}
              ${bestBadge}
            </div>
            <span class="exam-card-meta">Thời gian: ${exam.duration} phút • ${totalQ} câu hỏi</span>
            <h3>${escapeHtml(exam.title)}</h3>
            <p>${escapeHtml(exam.description || "")}</p>
            <div class="exam-parts-summary">
              ${partsSummaryArr.join(" • ")}
            </div>
            ${sourceLink}
          </div>
          <div>
            <button
              type="button"
              class="btn btn-primary"
              onclick="startExam('${escapeAttr(exam.id)}')"
            >
              Bắt đầu làm bài
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  updateHistoryCountBadge();
  renderLatex(listEl);
  if (window.WebluyenthiApp) window.WebluyenthiApp.runHooks('afterRenderHome', { listEl });
}

// ================= MÀN HÌNH 2: LÀM BÀI THI & ĐỒNG HỒ =================
function startExam(examId) {
  const exams = typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : [];
  const rawExam = exams.find((item) => item.id === examId);
  if (!rawExam) return;

  stopTimer();
  const exam = buildExamSessionInstance(rawExam);
  appState.currentExam = exam;
  appState.userAnswers = { part1: {}, part2: {}, part3: {}, part4: {}, part4SelfScores: {} };
  appState.timeLeft = Number(exam.duration || 60) * 60;
  appState.isSubmitted = false;
  appState.lastGradingResult = null;

  saveSession();
  switchView("exam");
  renderExamSession(exam);
  startTimer();
}

function renderExamSession(exam) {
  const titleEl = document.getElementById("exam-title");
  const descEl = document.getElementById("exam-description");
  const stickyTitleEl = document.getElementById("timer-exam-title");
  const containerEl = document.getElementById("questions-container");

  if (titleEl) {
    titleEl.innerHTML = escapeHtml(exam.title) + (exam._isShuffled ? ` <span class="shuffled-Tag">🎲 Đã trộn ngẫu nhiên</span>` : "");
  }
  if (descEl) descEl.textContent = exam.description || "";
  if (stickyTitleEl) stickyTitleEl.textContent = exam.title;

  updateCountdownUI();

  if (!containerEl) return;

  const part1List = exam.questions?.part1 || [];
  const part2List = exam.questions?.part2 || [];
  const part3List = exam.questions?.part3 || [];
  const part4List = exam.questions?.part4 || [];

  let html = "";

  // PHẦN I
  if (part1List.length > 0) {
    html += `<div class="part-section-title">PHẦN I. Trắc nghiệm nhiều phương án lựa chọn (4 lựa chọn A, B, C, D)</div>`;
    part1List.forEach((q, idx) => {
      const chosenIdx = appState.userAnswers.part1[q.id];
      const optionsHtml = (q.options || [])
        .map((optText, optIdx) => {
          const checkedAttr = chosenIdx === optIdx ? "checked" : "";
          const labelChar = OPTION_LABELS[optIdx] || String(optIdx + 1);
          return `
            <label class="option-item" data-part1-label="${escapeAttr(q.id)}-${optIdx}">
              <input
                type="radio"
                name="p1-${escapeAttr(q.id)}"
                value="${optIdx}"
                ${checkedAttr}
                onchange="handleSelectPart1('${escapeAttr(q.id)}', ${optIdx})"
              />
              <span><strong>${labelChar}.</strong> ${optText}</span>
            </label>
          `;
        })
        .join("");

      html += `
        <div id="q-card-${escapeAttr(q.id)}" class="question-card" data-question-id="${escapeAttr(q.id)}">
          <div class="question-label">Câu ${idx + 1} (Phần I)</div>
          <div class="question-content">${q.content}</div>
          <div class="options-grid">${optionsHtml}</div>
          <div id="solution-${escapeAttr(q.id)}" class="solution-box hidden"></div>
        </div>
      `;
    });
  }

  // PHẦN II
  if (part2List.length > 0) {
    html += `<div class="part-section-title">PHẦN II. Trắc nghiệm Đúng / Sai (Chọn Đúng hoặc Sai cho mỗi ý a, b, c, d)</div>`;
    part2List.forEach((q, idx) => {
      const qAns = appState.userAnswers.part2[q.id] || {};
      const rowsHtml = (q.statements || [])
        .map((stmt) => {
          const currentVal = qAns[stmt.id];
          const trueChecked = currentVal === true ? "checked" : "";
          const falseChecked = currentVal === false ? "checked" : "";
          const radioGroupName = `p2-${q.id}-${stmt.id}`;

          return `
            <tr id="p2-row-${escapeAttr(q.id)}-${escapeAttr(stmt.id)}">
              <td><strong>${escapeHtml(stmt.id)})</strong> ${stmt.text}</td>
              <td class="choice-cell">
                <input
                  type="radio"
                  name="${escapeAttr(radioGroupName)}"
                  value="true"
                  ${trueChecked}
                  onchange="handleSelectPart2('${escapeAttr(q.id)}', '${escapeAttr(stmt.id)}', true)"
                />
              </td>
              <td class="choice-cell">
                <input
                  type="radio"
                  name="${escapeAttr(radioGroupName)}"
                  value="false"
                  ${falseChecked}
                  onchange="handleSelectPart2('${escapeAttr(q.id)}', '${escapeAttr(stmt.id)}', false)"
                />
              </td>
            </tr>
          `;
        })
        .join("");

      html += `
        <div id="q-card-${escapeAttr(q.id)}" class="question-card" data-question-id="${escapeAttr(q.id)}">
          <div class="question-label">Câu ${idx + 1} (Phần II)</div>
          <div class="question-content">${q.content}</div>
          <table class="statements-table">
            <thead>
              <tr>
                <th>Mệnh đề</th>
                <th>Đúng</th>
                <th>Sai</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div id="solution-${escapeAttr(q.id)}" class="solution-box hidden"></div>
        </div>
      `;
    });
  }

  // PHẦN III
  if (part3List.length > 0) {
    html += `<div class="part-section-title">PHẦN III. Trắc nghiệm trả lời ngắn (Nhập giá trị số)</div>`;
    part3List.forEach((q, idx) => {
      const savedVal = appState.userAnswers.part3[q.id] ?? "";
      html += `
        <div id="q-card-${escapeAttr(q.id)}" class="question-card" data-question-id="${escapeAttr(q.id)}">
          <div class="question-label">Câu ${idx + 1} (Phần III)</div>
          <div class="question-content">${q.content}</div>
          <div>
            <input
              id="p3-input-${escapeAttr(q.id)}"
              type="text"
              class="short-answer-input"
              placeholder="Nhập số thập phân hoặc phân số (VD: 4.5, 4,5 hoặc 9/2)..."
              value="${escapeAttr(savedVal)}"
              oninput="handleInputPart3('${escapeAttr(q.id)}', this.value)"
            />
          </div>
          <div id="solution-${escapeAttr(q.id)}" class="solution-box hidden"></div>
        </div>
      `;
    });
  }

  // PHẦN IV (TỰ LUẬN)
  if (part4List.length > 0) {
    html += `<div class="part-section-title">PHẦN IV. Tự luận (Trình bày ra giấy hoặc ghi nháp lời giải — tự chấm theo biểu điểm sau khi nộp)</div>`;
    part4List.forEach((q, idx) => {
      const savedDraft = (appState.userAnswers.part4 && appState.userAnswers.part4[q.id]) || "";
      html += `
        <div id="q-card-${escapeAttr(q.id)}" class="question-card" data-question-id="${escapeAttr(q.id)}">
          <div class="question-label">Câu ${idx + 1} (Tự luận • ${Number(q.maxPoints || 0).toFixed(2)} điểm)</div>
          <div class="question-content">${q.content}</div>
          <textarea
            id="p4-input-${escapeAttr(q.id)}"
            class="essay-textarea"
            placeholder="Ghi nháp ý chính hoặc trình bày hướng giải tại đây (không bắt buộc — bạn có thể làm ra giấy rồi tự đối chiếu lời giải sau khi nộp)..."
            oninput="handleInputPart4('${escapeAttr(q.id)}', this.value)"
          >${escapeHtml(savedDraft)}</textarea>
          <div class="essay-hint">Sau khi bấm Nộp bài, đáp án chi tiết kèm thang điểm từng ý sẽ hiện ra để bạn tự chấm điểm phần này.</div>
          <div id="solution-${escapeAttr(q.id)}" class="solution-box hidden"></div>
        </div>
      `;
    });
  }

  containerEl.innerHTML = html;
  renderQuestionPalette(exam);
  renderLatex(containerEl);
  if (window.WebluyenthiApp) window.WebluyenthiApp.runHooks('afterRenderExam', { exam, containerEl });
}

function renderQuestionPalette(exam) {
  const paletteEl = document.getElementById("question-palette");
  if (!paletteEl) return;

  const allQuestions = [
    ...(exam.questions?.part1 || []).map((q, i) => ({ q, label: `I.${i + 1}`, part: "part1" })),
    ...(exam.questions?.part2 || []).map((q, i) => ({ q, label: `II.${i + 1}`, part: "part2" })),
    ...(exam.questions?.part3 || []).map((q, i) => ({ q, label: `III.${i + 1}`, part: "part3" })),
    ...(exam.questions?.part4 || []).map((q, i) => ({ q, label: `TL.${i + 1}`, part: "part4" }))
  ];

  paletteEl.innerHTML = allQuestions
    .map(({ q, label, part }) => {
      const answered = isQuestionAnswered(q, part);
      const answeredClass = answered ? "answered" : "";
      return `
        <button
          type="button"
          id="palette-btn-${escapeAttr(q.id)}"
          class="palette-btn ${answeredClass}"
          onclick="scrollToQuestion('${escapeAttr(q.id)}')"
        >
          ${escapeHtml(label)}
        </button>
      `;
    })
    .join("");
}

function isQuestionAnswered(question, part) {
  if (part === "part1") {
    return typeof appState.userAnswers.part1[question.id] === "number";
  }
  if (part === "part2") {
    const qAns = appState.userAnswers.part2[question.id] || {};
    const stmts = question.statements || [];
    if (stmts.length === 0) return false;
    return stmts.every((s) => typeof qAns[s.id] === "boolean");
  }
  if (part === "part3") {
    const val = appState.userAnswers.part3[question.id];
    return typeof val === "string" && val.trim() !== "";
  }
  return false;
}

function refreshPaletteItem(questionId) {
  const exam = appState.currentExam;
  const btn = document.getElementById(`palette-btn-${questionId}`);
  if (!exam || !btn) return;

  const p1q = (exam.questions?.part1 || []).find((x) => x.id === questionId);
  if (p1q) {
    btn.classList.toggle("answered", isQuestionAnswered(p1q, "part1"));
    return;
  }

  const p2q = (exam.questions?.part2 || []).find((x) => x.id === questionId);
  if (p2q) {
    btn.classList.toggle("answered", isQuestionAnswered(p2q, "part2"));
    return;
  }

  const p3q = (exam.questions?.part3 || []).find((x) => x.id === questionId);
  if (p3q) {
    btn.classList.toggle("answered", isQuestionAnswered(p3q, "part3"));
  }
}

function scrollToQuestion(questionId) {
  const card = document.getElementById(`q-card-${questionId}`);
  if (card) {
    card.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

// ================= ĐỒNG HỒ ĐẾM NGƯỢC =================
function startTimer() {
  stopTimer();
  updateCountdownUI();

  appState.timerInterval = setInterval(() => {
    if (appState.isSubmitted) {
      stopTimer();
      return;
    }

    appState.timeLeft -= 1;
    updateCountdownUI();
    saveSession();

    if (appState.timeLeft <= 0) {
      appState.timeLeft = 0;
      updateCountdownUI();
      stopTimer();
      submitExam(true);
    }
  }, 1000);
}

function stopTimer() {
  if (appState.timerInterval !== null) {
    clearInterval(appState.timerInterval);
    appState.timerInterval = null;
  }
}

function updateCountdownUI() {
  const clockEl = document.getElementById("countdown-clock");
  if (!clockEl) return;

  const safeSec = Math.max(0, Number(appState.timeLeft) || 0);
  const mins = Math.floor(safeSec / 60);
  const secs = safeSec % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  clockEl.textContent = formatted;
  clockEl.classList.toggle("time-warning", safeSec <= 300);
}

// ================= XỬ LÝ LỰA CHỌN CỦA HỌC SINH =================
function handleSelectPart1(questionId, optionIndex) {
  if (appState.isSubmitted) return;
  appState.userAnswers.part1[questionId] = Number(optionIndex);
  refreshPaletteItem(questionId);
  saveSession();
}

function handleSelectPart2(questionId, statementId, boolValue) {
  if (appState.isSubmitted) return;
  if (!appState.userAnswers.part2[questionId]) {
    appState.userAnswers.part2[questionId] = {};
  }
  appState.userAnswers.part2[questionId][statementId] = Boolean(boolValue);
  refreshPaletteItem(questionId);
  saveSession();
}

function handleInputPart4(questionId, rawValue) {
  if (appState.isSubmitted) return;
  if (!appState.userAnswers.part4) appState.userAnswers.part4 = {};
  appState.userAnswers.part4[questionId] = rawValue;
  saveSession();
  refreshPaletteItem(questionId);
}

function handleSelfGradePart4(questionId, maxPoints, rawVal) {
  if (!appState.currentExam || !appState.lastGradingResult) return;
  let num = parseFloat(String(rawVal).replace(",", "."));
  if (Number.isNaN(num) || num < 0) num = 0;
  if (num > maxPoints) num = maxPoints;
  if (!appState.userAnswers.part4SelfScores) appState.userAnswers.part4SelfScores = {};
  appState.userAnswers.part4SelfScores[questionId] = num;

  const part4List = appState.currentExam.questions?.part4 || [];
  let part4Total = 0;
  part4List.forEach((q) => {
    part4Total += Number(appState.userAnswers.part4SelfScores[q.id] || 0);
  });

  const baseAuto =
    appState.lastGradingResult.partScores.part1 +
    appState.lastGradingResult.partScores.part2 +
    appState.lastGradingResult.partScores.part3;

  const newTotal = Number((baseAuto + part4Total).toFixed(2));
  appState.lastGradingResult.partScores.part4 = Number(part4Total.toFixed(2));
  appState.lastGradingResult.totalScore = newTotal;

  const totalScoreEl = document.getElementById("result-total-score");
  if (totalScoreEl) totalScoreEl.textContent = newTotal.toFixed(2);
  const p4Pill = document.getElementById("breakdown-part4-score");
  if (p4Pill) p4Pill.textContent = `${part4Total.toFixed(2)}đ`;

  saveExamHistory(appState.currentExam.id, newTotal, true);
  updateLatestAttemptLogScore(appState.currentExam.id, newTotal, part4Total);
}

function handleInputPart3(questionId, rawValue) {
  if (appState.isSubmitted) return;
  appState.userAnswers.part3[questionId] = rawValue;
  refreshPaletteItem(questionId);
  saveSession();
}

// ================= CHẤM ĐIỂM & NỘP BÀI =================
function normalizeShortAnswer(rawValue) {
  if (rawValue === null || rawValue === undefined) return "";
  return String(rawValue)
    .trim()
    .replace(/\s+/g, "")
    .replace(/,/g, ".")
    .replace(/−/g, "-")
    .toLowerCase();
}

function parseMathNumericValue(normalizedStr) {
  if (!normalizedStr) return null;
  let s = normalizedStr.replace(/%$/, "");
  const isPercent = normalizedStr.endsWith("%");

  // Hỗ trợ số thập phân chuẩn (VD: -1.5, 0.48, 225)
  if (/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(s)) {
    const val = Number(s);
    return Number.isFinite(val) ? (isPercent ? val / 100 : val) : null;
  }

  // Hỗ trợ phân số a/b (VD: 3/2, -12/5, 9/2)
  const fracMatch = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
  if (fracMatch) {
    const num = Number(fracMatch[1]);
    const den = Number(fracMatch[2]);
    if (Number.isFinite(num) && Number.isFinite(den) && Math.abs(den) > 1e-12) {
      const val = num / den;
      return isPercent ? val / 100 : val;
    }
  }
  return null;
}

function isShortAnswerEquivalent(rawUserAns, rawCorrectAns) {
  const normUser = normalizeShortAnswer(rawUserAns);
  const normCorrect = normalizeShortAnswer(rawCorrectAns);
  if (!normUser || !normCorrect) return false;
  if (normUser === normCorrect) return true;

  // Hỗ trợ trường hợp đáp án khai báo nhiều cách cách nhau bởi dấu ";" hoặc "|"
  const acceptedList = normCorrect.split(/[;|]+/).map((x) => x.trim()).filter(Boolean);
  const userNum = parseMathNumericValue(normUser);

  for (const candidate of acceptedList) {
    if (normUser === candidate) return true;
    const candNum = parseMathNumericValue(candidate);
    if (userNum !== null && candNum !== null) {
      // So sánh sai số tuyệt đối <= 1e-4 (hoặc 0.005 nếu người làm nhập phân số tối giản của kết quả làm tròn 2 chữ số thập phân)
      const diff = Math.abs(userNum - candNum);
      if (diff <= 1e-6) return true;
      // Nếu người dùng nhập phân số chính xác (VD 21/44 = 0.47727...) cho câu làm tròn đến hàng phần trăm (0.48)
      if (normUser.includes("/") && diff <= 0.005) return true;
    }
  }
  return false;
}

function calculateScore(examData, userAnswers = {}) {
  const scoring = examData.scoringConfig || {};
  const part1UnitScore = scoring.part1PointPerQuestion ?? 0.25;
  const part2Map = scoring.part2PointsMap || { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 };
  const part3UnitScore = scoring.part3PointPerQuestion ?? 0.5;

  const ansPart1 = userAnswers.part1 || {};
  const ansPart2 = userAnswers.part2 || {};
  const ansPart3 = userAnswers.part3 || {};

  let part1Score = 0;
  let part2Score = 0;
  let part3Score = 0;

  const details = {
    part1: [],
    part2: [],
    part3: []
  };

  // Phần I
  const part1Questions = examData.questions?.part1 || [];
  part1Questions.forEach((q) => {
    const selectedIndex = ansPart1[q.id];
    const hasAnswered = typeof selectedIndex === "number";
    const isCorrect = hasAnswered && selectedIndex === q.correctIndex;
    const earned = isCorrect ? part1UnitScore : 0;

    part1Score += earned;
    details.part1.push({
      questionId: q.id,
      status: isCorrect ? "correct" : "wrong",
      earnedScore: Number(earned.toFixed(4)),
      userAnswer: hasAnswered ? selectedIndex : null,
      correctAnswer: q.correctIndex
    });
  });

  // Phần II
  const part2Questions = examData.questions?.part2 || [];
  part2Questions.forEach((q) => {
    const qUserChoices = ansPart2[q.id] || {};
    const statements = q.statements || [];

    let correctCount = 0;
    let answeredCount = 0;

    const statementResults = statements.map((stmt) => {
      const userChoice = qUserChoices[stmt.id];
      const isAnswered = typeof userChoice === "boolean";
      if (isAnswered) answeredCount += 1;

      const isStmtCorrect = isAnswered && userChoice === stmt.isTrue;
      if (isStmtCorrect) correctCount += 1;

      return {
        id: stmt.id,
        userChoice: isAnswered ? userChoice : null,
        correctChoice: stmt.isTrue,
        isCorrect: isStmtCorrect
      };
    });

    const earned = part2Map[correctCount] ?? 0;
    part2Score += earned;

    let status = "wrong";
    if (correctCount === statements.length && statements.length > 0) {
      status = "correct";
    } else if (correctCount > 0) {
      status = "partial";
    }

    details.part2.push({
      questionId: q.id,
      status,
      earnedScore: Number(earned.toFixed(4)),
      correctCount,
      totalStatements: statements.length,
      answeredCount,
      statements: statementResults
    });
  });

  // Phần III
  const part3Questions = examData.questions?.part3 || [];
  part3Questions.forEach((q) => {
    const rawUserAns = ansPart3[q.id];
    const normalizedUserAns = normalizeShortAnswer(rawUserAns);
    const normalizedCorrectAns = normalizeShortAnswer(q.correctAnswer);

    const hasAnswered = normalizedUserAns !== "";
    const isCorrect = hasAnswered && isShortAnswerEquivalent(rawUserAns, q.correctAnswer);
    const earned = isCorrect ? part3UnitScore : 0;

    part3Score += earned;
    details.part3.push({
      questionId: q.id,
      status: isCorrect ? "correct" : "wrong",
      earnedScore: Number(earned.toFixed(4)),
      userAnswer: rawUserAns ?? "",
      normalizedUserAnswer: normalizedUserAns,
      correctAnswer: q.correctAnswer
    });
  });

  const rawTotal = part1Score + part2Score + part3Score;
  const totalScore = Number(rawTotal.toFixed(2));

  return {
    totalScore,
    partScores: {
      part1: Number(part1Score.toFixed(2)),
      part2: Number(part2Score.toFixed(2)),
      part3: Number(part3Score.toFixed(2))
    },
    details
  };
}

function submitExam(isAutoSubmit = false) {
  if (!appState.currentExam || appState.isSubmitted) return;

  if (!isAutoSubmit) {
    const confirmed = confirm("Bạn có chắc chắn muốn nộp bài thi không?");
    if (!confirmed) return;
  } else {
    alert("Đã hết thời gian làm bài! Hệ thống tự động nộp bài của bạn.");
  }

  stopTimer();
  appState.isSubmitted = true;
  clearSavedSession();

  // Khóa toàn bộ input/button làm bài
  lockExamInputs();

  const gradingResult = calculateScore(appState.currentExam, appState.userAnswers);
  appState.lastGradingResult = gradingResult;
  const totalDurationSec = Number(appState.currentExam.duration || 60) * 60;
  const timeSpentSec = Math.max(1, totalDurationSec - Number(appState.timeLeft || 0));
  saveExamHistory(appState.currentExam.id, gradingResult.totalScore, false);
  recordExamAttemptLog(appState.currentExam, gradingResult, timeSpentSec);
  if (window.WebluyenthiApp) window.WebluyenthiApp.runHooks('afterSubmitExam', { exam: appState.currentExam, gradingResult, timeSpentSec });

  // Tô màu đúng/sai trực tiếp trên giao diện bài làm và thanh sidebar trước khi chuyển/hiển thị kết quả
  highlightExamAndSidebarAfterSubmit(appState.currentExam, gradingResult);

  // Chuyển sang màn hình kết quả & mở lời giải chi tiết
  renderResultView(appState.currentExam, gradingResult);
  switchView("result");
}

function lockExamInputs() {
  const examView = document.getElementById("view-exam");
  if (!examView) return;

  const controls = examView.querySelectorAll("input, button");
  controls.forEach((el) => {
    // Giữ nút "Quay lại danh sách đề" hoạt động nếu cần
    if (el.id !== "btn-back-home") {
      el.disabled = true;
    }
  });
}

function highlightExamAndSidebarAfterSubmit(exam, gradingResult) {
  const p1Map = new Map(gradingResult.details.part1.map((d) => [d.questionId, d]));
  const p2Map = new Map(gradingResult.details.part2.map((d) => [d.questionId, d]));
  const p3Map = new Map(gradingResult.details.part3.map((d) => [d.questionId, d]));

  const allDetails = [
    ...gradingResult.details.part1,
    ...gradingResult.details.part2,
    ...gradingResult.details.part3
  ];

  allDetails.forEach((item) => {
    const paletteBtn = document.getElementById(`palette-btn-${item.questionId}`);
    if (paletteBtn) {
      paletteBtn.classList.remove("answered");
      paletteBtn.style.color = "#ffffff";
      if (item.status === "correct") {
        paletteBtn.style.backgroundColor = "#10b981";
        paletteBtn.style.borderColor = "#059669";
      } else if (item.status === "partial") {
        paletteBtn.style.backgroundColor = "#f59e0b";
        paletteBtn.style.borderColor = "#d97706";
      } else {
        paletteBtn.style.backgroundColor = "#ef4444";
        paletteBtn.style.borderColor = "#dc2626";
      }
    }

    const cardEl = document.getElementById(`q-card-${item.questionId}`);
    if (cardEl) {
      if (item.status === "correct") {
        cardEl.style.borderColor = "#10b981";
      } else if (item.status === "partial") {
        cardEl.style.borderColor = "#f59e0b";
      } else {
        cardEl.style.borderColor = "#ef4444";
      }
    }
  });

  // Tô màu các lựa chọn Phần I trên bài làm
  (exam.questions?.part1 || []).forEach((q) => {
    const info = p1Map.get(q.id);
    if (!info) return;
    (q.options || []).forEach((_, idx) => {
      const labelEl = document.querySelector(`[data-part1-label="${CSS.escape(q.id)}-${idx}"]`);
      if (!labelEl) return;
      if (idx === q.correctIndex) {
        labelEl.style.backgroundColor = "var(--success-bg)";
        labelEl.style.borderColor = "#10b981";
      } else if (idx === info.userAnswer && idx !== q.correctIndex) {
        labelEl.style.backgroundColor = "var(--danger-bg)";
        labelEl.style.borderColor = "#ef4444";
      }
    });
  });

  // Tô màu các hàng Phần II trên bài làm
  (exam.questions?.part2 || []).forEach((q) => {
    const info = p2Map.get(q.id);
    if (!info) return;
    info.statements.forEach((st) => {
      const rowEl = document.getElementById(`p2-row-${q.id}-${st.id}`);
      if (!rowEl) return;
      rowEl.style.backgroundColor = st.isCorrect ? "var(--success-bg)" : "var(--danger-bg)";
    });
  });

  // Tô màu ô nhập Phần III trên bài làm
  (exam.questions?.part3 || []).forEach((q) => {
    const info = p3Map.get(q.id);
    const inputEl = document.getElementById(`p3-input-${q.id}`);
    if (!info || !inputEl) return;
    if (info.status === "correct") {
      inputEl.style.borderColor = "#10b981";
      inputEl.style.backgroundColor = "var(--success-bg)";
    } else {
      inputEl.style.borderColor = "#ef4444";
      inputEl.style.backgroundColor = "var(--danger-bg)";
    }
  });
}

// ================= MÀN HÌNH 3: KẾT QUẢ & LỜI GIẢI =================
function renderResultView(exam, gradingResult) {
  const titleEl = document.getElementById("result-exam-title");
  const totalScoreEl = document.getElementById("result-total-score");
  const breakdownEl = document.getElementById("result-breakdown");
  const solutionsContainer = document.getElementById("result-solutions-container");

  if (titleEl) titleEl.textContent = exam.title;
  if (totalScoreEl) totalScoreEl.textContent = gradingResult.totalScore.toFixed(2);

  if (breakdownEl) {
    const part4List = exam.questions?.part4 || [];
    const part4Max = part4List.reduce((acc, q) => acc + Number(q.maxPoints || 0), 0);
    const pills = [];
    if ((exam.questions?.part1 || []).length > 0) {
      pills.push(`<div class="breakdown-pill">Phần I: <strong>${gradingResult.partScores.part1.toFixed(2)}đ</strong></div>`);
    }
    if ((exam.questions?.part2 || []).length > 0) {
      pills.push(`<div class="breakdown-pill">Phần II: <strong>${gradingResult.partScores.part2.toFixed(2)}đ</strong></div>`);
    }
    if ((exam.questions?.part3 || []).length > 0) {
      pills.push(`<div class="breakdown-pill">Phần III: <strong>${gradingResult.partScores.part3.toFixed(2)}đ</strong></div>`);
    }
    if (part4List.length > 0) {
      const p4Cur = Number(gradingResult.partScores.part4 || 0);
      pills.push(`<div class="breakdown-pill">Phần IV (Tự luận): <strong id="breakdown-part4-score">${p4Cur.toFixed(2)}đ</strong> / ${part4Max.toFixed(2)}đ</div>`);
    }
    breakdownEl.innerHTML = pills.join("");
  }

  if (!solutionsContainer) return;

  const p1DetailMap = new Map(gradingResult.details.part1.map((d) => [d.questionId, d]));
  const p2DetailMap = new Map(gradingResult.details.part2.map((d) => [d.questionId, d]));
  const p3DetailMap = new Map(gradingResult.details.part3.map((d) => [d.questionId, d]));

  let html = "";

  // Kết quả Phần I
  (exam.questions?.part1 || []).forEach((q, idx) => {
    const d = p1DetailMap.get(q.id);
    const isCorrect = d?.status === "correct";
    const badgeClass = isCorrect ? "status-correct" : "status-wrong";
    const badgeText = isCorrect ? `Đúng (+${d.earnedScore}đ)` : "Sai (0đ)";
    const userLabel =
      typeof d?.userAnswer === "number" ? OPTION_LABELS[d.userAnswer] : "Chưa chọn";
    const correctLabel = OPTION_LABELS[q.correctIndex] ?? "";

    const optionsReviewHtml = (q.options || [])
      .map((optText, optIdx) => {
        const char = OPTION_LABELS[optIdx] || String(optIdx + 1);
        let rowStyle = "";
        if (optIdx === q.correctIndex) {
          rowStyle = `style="background-color:#ecfdf5;border-color:#10b981;"`;
        } else if (optIdx === d?.userAnswer && optIdx !== q.correctIndex) {
          rowStyle = `style="background-color:#fef2f2;border-color:#ef4444;"`;
        }
        return `
          <div class="option-item" ${rowStyle}>
            <span><strong>${char}.</strong> ${optText}</span>
          </div>
        `;
      })
      .join("");

    html += `
      <div class="question-card" style="border-color:${isCorrect ? "#10b981" : "#ef4444"};">
        <div class="question-label">
          Câu ${idx + 1} (Phần I)
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="question-content">${q.content}</div>
        <div class="options-grid">${optionsReviewHtml}</div>
        <div class="solution-box">
          <div class="solution-box-title">
            Lời giải chi tiết — Bạn chọn: <strong>${escapeHtml(userLabel)}</strong> | Đáp án đúng: <strong>${escapeHtml(correctLabel)}</strong>
          </div>
          <div class="solution-box-body">${q.explanation || ""}</div>
        </div>
      </div>
    `;
  });

  // Kết quả Phần II
  (exam.questions?.part2 || []).forEach((q, idx) => {
    const d = p2DetailMap.get(q.id);
    let badgeClass = "status-wrong";
    let borderColor = "#ef4444";
    if (d?.status === "correct") {
      badgeClass = "status-correct";
      borderColor = "#10b981";
    } else if (d?.status === "partial") {
      badgeClass = "status-partial";
      borderColor = "#f59e0b";
    }

    const badgeText = `Đúng ${d?.correctCount ?? 0}/${d?.totalStatements ?? 4} ý (+${d?.earnedScore ?? 0}đ)`;

    const stmtRowsHtml = (d?.statements || [])
      .map((st) => {
        const originStmt = (q.statements || []).find((s) => s.id === st.id);
        const stmtText = originStmt ? originStmt.text : "";
        const userChoiceText =
          st.userChoice === true ? "Đúng" : st.userChoice === false ? "Sai" : "Chưa chọn";
        const correctChoiceText = st.correctChoice ? "Đúng" : "Sai";
        const rowBg = st.isCorrect ? "var(--success-bg)" : "var(--danger-bg)";

        return `
          <tr style="background-color:${rowBg};">
            <td><strong>${escapeHtml(st.id)})</strong> ${stmtText}</td>
            <td class="choice-cell"><strong>${escapeHtml(userChoiceText)}</strong></td>
            <td class="choice-cell"><strong>${escapeHtml(correctChoiceText)}</strong></td>
          </tr>
        `;
      })
      .join("");

    html += `
      <div class="question-card" style="border-color:${borderColor};">
        <div class="question-label">
          Câu ${idx + 1} (Phần II)
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="question-content">${q.content}</div>
        <table class="statements-table">
          <thead>
            <tr>
              <th>Mệnh đề</th>
              <th>Bạn chọn</th>
              <th>Đáp án</th>
            </tr>
          </thead>
          <tbody>${stmtRowsHtml}</tbody>
        </table>
        <div class="solution-box">
          <div class="solution-box-title">Lời giải chi tiết</div>
          <div class="solution-box-body">${q.explanation || ""}</div>
        </div>
      </div>
    `;
  });

  // Kết quả Phần III
  (exam.questions?.part3 || []).forEach((q, idx) => {
    const d = p3DetailMap.get(q.id);
    const isCorrect = d?.status === "correct";
    const badgeClass = isCorrect ? "status-correct" : "status-wrong";
    const badgeText = isCorrect ? `Đúng (+${d.earnedScore}đ)` : "Sai (0đ)";
    const userDisplay = d?.userAnswer && String(d.userAnswer).trim() !== "" ? d.userAnswer : "Chưa nhập";

    html += `
      <div class="question-card" style="border-color:${isCorrect ? "#10b981" : "#ef4444"};">
        <div class="question-label">
          Câu ${idx + 1} (Phần III)
          <span class="status-badge ${badgeClass}">${badgeText}</span>
        </div>
        <div class="question-content">${q.content}</div>
        <div class="solution-box">
          <div class="solution-box-title">
            Lời giải chi tiết — Bạn nhập: <strong>${escapeHtml(userDisplay)}</strong> | Đáp án đúng: <strong>${escapeHtml(q.correctAnswer)}</strong>
          </div>
          <div class="solution-box-body">${q.explanation || ""}</div>
        </div>
      </div>
    `;
  });

  // PHẦN IV (TỰ LUẬN) - HIỂN THỊ LỜI GIẢI & TỰ CHẤM ĐIỂM
  const part4ListRes = exam.questions?.part4 || [];
  if (part4ListRes.length > 0) {
    html += `<div class="part-section-title">PHẦN IV. Tự luận — Đáp án chi tiết &amp; Tự chấm điểm</div>`;
    part4ListRes.forEach((q, idx) => {
      const userDraft = (appState.userAnswers.part4 && appState.userAnswers.part4[q.id]) || "";
      const selfScore = Number((appState.userAnswers.part4SelfScores && appState.userAnswers.part4SelfScores[q.id]) || 0);
      const maxPts = Number(q.maxPoints || 0);
      html += `
        <div class="question-card">
          <div class="question-label">Câu ${idx + 1} (Tự luận • Tối đa ${maxPts.toFixed(2)} điểm)</div>
          <div class="question-content">${q.content}</div>
          ${userDraft.trim() ? `<div class="essay-hint"><b>Bài nháp của bạn:</b><br>${escapeHtml(userDraft).replace(/\n/g, "<br>")}</div>` : ""}
          <div class="solution-box">
            <strong>Hướng dẫn giải &amp; Thang điểm:</strong><br>
            ${q.explanation || ""}
          </div>
          <div class="self-grade-bar">
            <label for="self-score-${escapeAttr(q.id)}"><strong>Tự chấm điểm câu này:</strong></label>
            <input
              id="self-score-${escapeAttr(q.id)}"
              type="number"
              class="self-score-input"
              min="0"
              max="${maxPts}"
              step="0.25"
              value="${selfScore}"
              oninput="handleSelfGradePart4('${escapeAttr(q.id)}', ${maxPts}, this.value)"
            />
            <span>/ ${maxPts.toFixed(2)} điểm (tổng điểm sẽ tự động cập nhật)</span>
          </div>
        </div>
      `;
    });
  }

  solutionsContainer.innerHTML = html;
  renderLatex(solutionsContainer);
  if (window.WebluyenthiApp) window.WebluyenthiApp.runHooks('afterRenderResult', { exam, gradingResult, solutionsContainer });
}

// ================= RENDER KATEX & TIỆN ÍCH =================
function renderLatex(targetElement) {
  if (!targetElement) return;
  if (typeof renderMathInElement === "function") {
    renderMathInElement(targetElement, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
        { left: "\\(", right: "\\)", display: false },
        { left: "\\[", right: "\\]", display: true }
      ],
      throwOnError: false
    });
  }
}

function saveSession() {
  if (!appState.currentExam) return;
  try {
    const payload = {
      examId: appState.currentExam.id,
      examSnapshot: appState.currentExam,
      userAnswers: appState.userAnswers,
      timeLeft: appState.timeLeft,
      isSubmitted: appState.isSubmitted
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function loadSavedSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function clearSavedSession() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // Bỏ qua nếu trình duyệt chặn localStorage
  }
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

// ================= ĐỒNG BỘ KHO ĐỀ TỪ GOOGLE SHEETS (JSONP - KHÔNG LỖI CORS) =================
function setSheetSyncStatus(text, stateClass = "") {
  const pill = document.getElementById("sheet-sync-pill");
  const label = document.getElementById("sheet-sync-text");
  if (label) label.innerHTML = `<span class="wl-status-dot"></span>${escapeHtml(text)}`;
  if (pill) {
    pill.classList.remove("synced", "offline");
    if (stateClass) pill.classList.add(stateClass);
  }
}

function mergeSheetExamsIntoData(sheetExams) {
  if (!Array.isArray(sheetExams) || sheetExams.length === 0) return 0;
  if (typeof EXAMS_DATA === "undefined" || !Array.isArray(EXAMS_DATA)) return 0;

  let addedOrUpdated = 0;
  sheetExams.forEach((incoming) => {
    if (!incoming || !incoming.id) return;
    const totalQ =
      (incoming.questions?.part1?.length || 0) +
      (incoming.questions?.part2?.length || 0) +
      (incoming.questions?.part3?.length || 0) +
      (incoming.questions?.part4?.length || 0);
    if (totalQ === 0) return; // Chỉ ghi đè/thêm nếu trên Sheet đã có câu hỏi đầy đủ

    const existingIdx = EXAMS_DATA.findIndex((e) => e.id === incoming.id);
    if (existingIdx >= 0) {
      // Giữ nguyên bản local nếu bản local có nhiều câu hơn hoặc có hình SVG mà bản Sheet chỉ là bản mẫu ngắn
      const localExam = EXAMS_DATA[existingIdx];
      const localTotalQ =
        (localExam.questions?.part1?.length || 0) +
        (localExam.questions?.part2?.length || 0) +
        (localExam.questions?.part3?.length || 0) +
        (localExam.questions?.part4?.length || 0);
      if (totalQ >= localTotalQ && !JSON.stringify(localExam).includes("geo-svg")) {
        EXAMS_DATA[existingIdx] = incoming;
        addedOrUpdated += 1;
      }
    } else {
      EXAMS_DATA.push(incoming);
      addedOrUpdated += 1;
    }
  });
  return addedOrUpdated;
}

function hydrateCachedSheetExams() {
  try {
    const raw = localStorage.getItem(SHEET_CACHE_KEY);
    if (!raw) return;
    const cached = JSON.parse(raw);
    if (Array.isArray(cached) && cached.length > 0) {
      mergeSheetExamsIntoData(cached);
    }
  } catch (err) {}
}

function loadGvizSheetJsonp(sheetName) {
  return new Promise((resolve, reject) => {
    const cbName = "__gviz_cb_" + sheetName.replace(/[^a-zA-Z0-9]/g, "") + "_" + Date.now() + "_" + Math.floor(Math.random() * 10000);
    const script = document.createElement("script");
    let finished = false;

    const cleanup = () => {
      if (script.parentNode) script.parentNode.removeChild(script);
      try {
        delete window[cbName];
      } catch (e) {
        window[cbName] = undefined;
      }
    };

    const timer = setTimeout(() => {
      if (finished) return;
      finished = true;
      cleanup();
      reject(new Error("Timeout khi tải tab " + sheetName));
    }, 9000);

    window[cbName] = (resp) => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      cleanup();
      if (!resp || resp.status === "error" || !resp.table) {
        reject(new Error("Google Sheet chưa bật quyền xem công khai hoặc lỗi tab " + sheetName));
        return;
      }
      resolve(resp.table);
    };

    script.onerror = () => {
      if (finished) return;
      finished = true;
      clearTimeout(timer);
      cleanup();
      reject(new Error("Không kết nối được Google Sheets (đang offline hoặc chưa mở quyền xem)."));
    };

    const encodedSheet = encodeURIComponent(sheetName);
    script.src = `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq?sheet=${encodedSheet}&headers=1&tqx=responseHandler:${cbName}&_t=${Date.now()}`;
    document.head.appendChild(script);
  });
}

function gvizTableToObjects(table) {
  const cols = (table.cols || []).map((c, idx) => String(c.label || c.id || ("col" + idx)).trim());
  const rows = table.rows || [];
  return rows.map((r) => {
    const obj = {};
    cols.forEach((colName, idx) => {
      const cell = r.c && r.c[idx];
      obj[colName] = cell && cell.v !== null && cell.v !== undefined ? cell.v : "";
    });
    return obj;
  });
}

function buildExamsFromSheetTables(examRows, questionRows) {
  const qByExam = new Map();
  questionRows.forEach((row) => {
    const examId = String(row.examId || "").trim();
    const part = String(row.part || "").trim().toLowerCase();
    if (!examId || !part) return;
    if (!qByExam.has(examId)) {
      qByExam.set(examId, { part1: [], part2: [], part3: [], part4: [] });
    }
    const bucket = qByExam.get(examId);
    const qId = String(row.questionId || `${examId}-${part}-${row.order || Math.random()}`).trim();
    const content = String(row.content || "").trim();
    const explanation = String(row.explanation || "").trim();
    const orderNum = Number(row.order || 0);

    if (part === "part1") {
      bucket.part1.push({
        _order: orderNum,
        id: qId,
        content,
        options: [
          String(row.optionA ?? ""),
          String(row.optionB ?? ""),
          String(row.optionC ?? ""),
          String(row.optionD ?? "")
        ],
        correctIndex: Number(row.correctAnswer || 0),
        explanation
      });
    } else if (part === "part2") {
      const ansFlags = String(row.correctAnswer || "T,T,T,T")
        .split(/[,;\s]+/)
        .map((s) => s.trim().toUpperCase())
        .filter(Boolean);
      const rawStmts = [
        { id: "a", text: String(row.optionA ?? "") },
        { id: "b", text: String(row.optionB ?? "") },
        { id: "c", text: String(row.optionC ?? "") },
        { id: "d", text: String(row.optionD ?? "") }
      ].filter((s) => s.text.trim() !== "");

      bucket.part2.push({
        _order: orderNum,
        id: qId,
        content,
        statements: rawStmts.map((s, idx) => ({
          id: s.id,
          text: s.text,
          isTrue: ansFlags[idx] === "T" || ansFlags[idx] === "TRUE" || ansFlags[idx] === "Đ" || ansFlags[idx] === "1"
        })),
        explanation
      });
    } else if (part === "part3") {
      bucket.part3.push({
        _order: orderNum,
        id: qId,
        content,
        correctAnswer: String(row.correctAnswer ?? "").trim(),
        explanation
      });
    } else if (part === "part4") {
      bucket.part4.push({
        _order: orderNum,
        id: qId,
        maxPoints: Number(row.maxPoints || 1),
        content,
        explanation
      });
    }
  });

  const built = [];
  examRows.forEach((row) => {
    const id = String(row.examId || "").trim();
    if (!id) return;
    const qs = qByExam.get(id) || { part1: [], part2: [], part3: [], part4: [] };
    ["part1", "part2", "part3", "part4"].forEach((p) => {
      qs[p].sort((a, b) => (a._order || 0) - (b._order || 0));
      qs[p].forEach((q) => delete q._order);
    });

    const examObj = {
      id,
      grade: Number(row.grade || 11),
      school: String(row.school || "").trim(),
      examType: String(row.examType || "").trim(),
      title: String(row.title || id).trim(),
      duration: Number(row.duration || 90),
      description: String(row.description || "").trim(),
      sourceUrl: String(row.sourceUrl || "").trim(),
      scoringConfig: {
        part1PointPerQuestion: Number(row.part1Pts || 0.25),
        part2PointsMap: { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 },
        part3PointPerQuestion: Number(row.part3Pts || 0.5)
      },
      questions: qs
    };
    built.push(examObj);
  });

  return built;
}

const SHEET_SYNC_META_KEY = "toan_thpt_sheet_sync_meta_v2";
const SHEET_TTL_MS = 15 * 60 * 1000;
const DEMO_EXAM_IDS = new Set(["toan-11-gk1-thpt-a", "toan-11-on-tap-luong-giac-day-so"]);

function sanitizeAndOrderExams() {
  if (typeof EXAMS_DATA === "undefined" || !Array.isArray(EXAMS_DATA)) return;
  for (let i = EXAMS_DATA.length - 1; i >= 0; i -= 1) {
    if (EXAMS_DATA[i] && DEMO_EXAM_IDS.has(EXAMS_DATA[i].id)) {
      EXAMS_DATA.splice(i, 1);
    }
  }
}

async function syncExamsFromGoogleSheet(isManual = false) {
  if (!GOOGLE_SHEET_ID) return;
  if (!isManual) {
    try {
      const meta = JSON.parse(localStorage.getItem(SHEET_SYNC_META_KEY) || "{}");
      if (meta.lastSync && Date.now() - meta.lastSync < SHEET_TTL_MS && localStorage.getItem(SHEET_CACHE_KEY)) {
        sanitizeAndOrderExams();
        setSheetSyncStatus(`Kho đề: ${EXAMS_DATA.length} đề · Đã đồng bộ`, "synced");
        return;
      }
    } catch (e) {}
  } else {
    setSheetSyncStatus("Đang tải đề mới từ Google Sheets...");
  }
  try {
    const [examsTable, questionsTable] = await Promise.all([
      loadGvizSheetJsonp("Exams"),
      loadGvizSheetJsonp("Questions")
    ]);
    const examRows = gvizTableToObjects(examsTable);
    const questionRows = gvizTableToObjects(questionsTable);
    const builtExams = buildExamsFromSheetTables(examRows, questionRows)
      .filter((e) => e && !DEMO_EXAM_IDS.has(e.id))
      .reverse();

    mergeSheetExamsIntoData(builtExams);
    sanitizeAndOrderExams();
    try {
      localStorage.setItem(SHEET_CACHE_KEY, JSON.stringify(builtExams));
      localStorage.setItem(SHEET_SYNC_META_KEY, JSON.stringify({ lastSync: Date.now() }));
    } catch (e) {}

    const totalNow = typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA.length : builtExams.length;
    setSheetSyncStatus(`Kho đề: ${totalNow} đề · Đã đồng bộ`, "synced");
    if (appState.currentView === "home") {
      renderExamList();
    }
  } catch (err) {
    sanitizeAndOrderExams();
    setSheetSyncStatus("Chế độ ngoại tuyến", "offline");
  }
}


// ================= HỆ THỐNG HOOK NỘI BỘ (v4.2 — KHÔNG CHẠY EVAL/APPCODE) =================

const __wlHooks = {
  afterRenderHome: [],
  afterRenderExam: [],
  afterRenderResult: [],
  afterSubmitExam: []
};
const __appliedAppCodeHashes = new Map();

window.WebluyenthiApp = {
  version: "4.2-native",
  state: appState,
  getExams: () => (typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA : []),
  renderExamList: () => renderExamList(),
  startExam: (id) => startExam(id),
  switchView: (v) => switchView(v),
  toggleTheme: () => toggleTheme(),
  loadExamHistory: () => loadExamHistory(),
  loadDetailedHistoryLogs: () => loadDetailedHistoryLogs(),
  renderLatex: (el) => renderLatex(el),
  escapeHtml: (s) => escapeHtml(s),
  registerHook: (hookName, fn) => {
    if (__wlHooks[hookName] && typeof fn === "function") {
      __wlHooks[hookName].push(fn);
    }
  },
  runHooks: (hookName, payload) => {
    const list = __wlHooks[hookName] || [];
    list.forEach((fn) => {
      try {
        fn(payload);
      } catch (err) {
        console.warn("[WebluyenthiApp hook error]", hookName, err);
      }
    });
  }
};



// ================= WEBLUYENTHI v4.2 NATIVE MODULES (ZERO EVAL) =================
(function (App) {
  "use strict";
  const SB_URL = "https://jaewxdokrslfpvoymusl.supabase.co";
  const SB_KEY = "sb_publishable_RQUXXta5ZN5-1X1EjcOMzA_yg25UiEg";
  const MODE_KEY = "toan_thpt_study_mode_v1";
  const GOAL_KEY = "toan_thpt_target_goal_v1";
  const FLAG_KEY = "toan_thpt_flagged_questions_v1";
  const QTIME_KEY = "toan_thpt_qtime_logs_v1";
  const REPORT_KEY = "toan_thpt_question_reports_v1";

  // 1. SINGLETON SUPABASE CLIENT (khắc phục lỗi Multiple GoTrueClient instances)
  let sbClient = null;
  function getSupabase() {
    if (sbClient) return sbClient;
    if (window.supabase && typeof window.supabase.createClient === "function") {
      sbClient = window.supabase.createClient(SB_URL, SB_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          flowType: "implicit",
          storageKey: "webluyenthi_sb_auth_v2"
        }
      });
      window.__wlSupabase = sbClient;
    }
    return sbClient;
  }

  let curUser = null;
  let curProfile = null;
  let authErr = "";
  let adminTab = "scores";
  let adminCache = { attempts: [], profiles: [], reports: [] };
  let activeQId = null;
  let qTimeMap = {};
  let qTimerId = null;
  let viol = { tab: 0, copy: 0, devtools: 0, lastTs: 0, autoSubmitted: false };

  function getStudyMode() {
    try {
      return localStorage.getItem(MODE_KEY) === "exam" ? "exam" : "practice";
    } catch (e) {
      return "practice";
    }
  }
  function isStrictExamMode() {
    return getStudyMode() === "exam";
  }
  function isExamActive() {
    return Boolean(App.state && App.state.currentView === "exam" && !App.state.isSubmitted);
  }

  // Đọc lỗi OAuth nếu có trên URL
  (function checkUrlAuthError() {
    try {
      const q = new URLSearchParams(window.location.search);
      const h = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
      const desc = q.get("error_description") || h.get("error_description") || q.get("error") || h.get("error") || "";
      if (desc) authErr = desc;
    } catch (e) {}
  })();

  // 2. AUTO-FIX LATEX CHO CÁC CÂU THIẾU DẤU $
  function autoFixRawLatex(root) {
    if (!root) return;
    const targets = root.querySelectorAll(".question-content, .option-item span, .statements-table td, .solution-box-body");
    targets.forEach((el) => {
      if (el.querySelector(".katex")) return;
      const html = el.innerHTML || "";
      if (html.includes("$") || html.includes("\\(")) return;
      if (/\\(frac|dfrac|sqrt|pi|sin|cos|tan|lim|int|mathbb|le|ge|ne|cdot|Rightarrow|Leftrightarrow|infty|overrightarrow|vec|alpha|beta|Delta|text|left|right|pm|cup|cap|in|setminus|approx|parallel|triangle)\b/.test(html)) {
        const fixed = html.replace(
          /(-?\\(?:d?frac|sqrt)\{[^{}]*\}(?:\{[^{}]*\})?|(?:[A-Za-z0-9_]+\s*=\s*)?\\(?:lim|int|sin|cos|tan|log|ln|pi|mathbb|overrightarrow|vec|Delta)[^<,.;!?]*)/g,
          (m) => "$" + m + "$"
        );
        if (fixed !== html) el.innerHTML = fixed;
      }
    });
    App.renderLatex(root);
  }

  // 3. THANH TÀI KHOẢN GOOGLE + SỔ TAY CÔNG THỨC + BẢNG XẾP HẠNG + QUẢN TRỊ GIÁO VIÊN
  function ensureTopButtons() {
    const topBar = document.querySelector(".top-utility-bar");
    if (!topBar) return;

    let wrap = document.getElementById("wl-auth-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "wl-auth-wrap";
      wrap.className = "wl-auth-wrap";
      topBar.appendChild(wrap);
    }

    if (!document.getElementById("wl-btn-formulas")) {
      const bf = document.createElement("button");
      bf.type = "button";
      bf.id = "wl-btn-formulas";
      bf.className = "wl-pro-btn";
      bf.textContent = "Sổ tay công thức";
      bf.addEventListener("click", openFormulaModal);
      topBar.insertBefore(bf, wrap);
    }
    if (!document.getElementById("wl-btn-leaderboard")) {
      const bl = document.createElement("button");
      bl.type = "button";
      bl.id = "wl-btn-leaderboard";
      bl.className = "wl-pro-btn";
      bl.textContent = "Bảng xếp hạng";
      bl.addEventListener("click", openLeaderboardModal);
      topBar.insertBefore(bl, wrap);
    }

    if (!curUser) {
      const errHtml = authErr ? `<span style="font-size:0.76rem;color:#fb7185;max-width:260px">Lỗi đăng nhập: ${App.escapeHtml(authErr)}</span>` : "";
      wrap.innerHTML = `${errHtml}<button type="button" id="wl-btn-glogin" class="wl-google-btn"><svg width="15" height="15" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg><span>Đăng nhập Google</span></button>`;
      const btn = document.getElementById("wl-btn-glogin");
      if (btn) btn.addEventListener("click", signInGoogle);
    } else {
      const name = (curProfile && curProfile.full_name) || (curUser.user_metadata && (curUser.user_metadata.full_name || curUser.user_metadata.name)) || curUser.email || "Tài khoản";
      const role = curProfile && curProfile.role === "teacher" ? "teacher" : "student";
      const ava = (curProfile && curProfile.avatar_url) || (curUser.user_metadata && (curUser.user_metadata.avatar_url || curUser.user_metadata.picture)) || "";
      const avaHtml = ava ? `<img class="wl-user-ava" src="${App.escapeHtml(ava)}" alt=""/>` : `<span class="wl-user-ava">${App.escapeHtml(name.charAt(0).toUpperCase())}</span>`;
      const roleHtml = role === "teacher" ? '<span class="wl-role-tag">Giáo viên</span>' : '<span class="wl-role-tag student">Học sinh</span>';
      const teacherBtn = role === "teacher" ? '<button type="button" id="wl-btn-teacher-panel" class="wl-teacher-btn">Quản trị Giáo viên</button>' : "";
      wrap.innerHTML = `${teacherBtn}<div class="wl-user-pill">${avaHtml}<span>${App.escapeHtml(name)}</span>${roleHtml}</div><button type="button" id="wl-btn-logout" class="wl-logout-btn">Đăng xuất</button>`;
      document.getElementById("wl-btn-logout")?.addEventListener("click", signOutUser);
      document.getElementById("wl-btn-teacher-panel")?.addEventListener("click", openTeacherModal);
    }
  }

  function signInGoogle() {
    const sb = getSupabase();
    if (!sb) { alert("Đang kết nối máy chủ tài khoản, vui lòng thử lại sau 2 giây."); return; }
    authErr = "";
    sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin + window.location.pathname }
    }).then((res) => {
      if (res && res.error) { authErr = res.error.message || "Không thể đăng nhập"; ensureTopButtons(); }
    });
  }

  function signOutUser() {
    const sb = getSupabase();
    if (!sb) return;
    sb.auth.signOut().then(() => { curUser = null; curProfile = null; ensureTopButtons(); });
  }

  function fetchUserProfileAndCloudHistory() {
    const sb = getSupabase();
    if (!sb || !curUser) return;
    sb.from("profiles").select("*").eq("id", curUser.id).maybeSingle().then((res) => {
      curProfile = (res && res.data) || {
        id: curUser.id,
        email: curUser.email,
        full_name: (curUser.user_metadata && (curUser.user_metadata.full_name || curUser.user_metadata.name)) || curUser.email,
        role: "student"
      };
      ensureTopButtons();
    });
    sb.from("exam_attempts").select("*").eq("user_id", curUser.id).order("submitted_at", { ascending: false }).limit(100).then((res) => {
      if (!res || !Array.isArray(res.data) || res.data.length === 0) return;
      try {
        const sum = JSON.parse(localStorage.getItem("toan_thpt_exam_history_v1") || "{}") || {};
        const logs = JSON.parse(localStorage.getItem("toan_thpt_exam_detailed_logs_v1") || "[]") || [];
        const seen = new Set(logs.map((x) => `${x.examId}|${String(x.submittedAt || "").slice(0, 16)}`));
        res.data.forEach((r) => {
          const prev = sum[r.exam_id] || { bestScore: 0, attempts: 0 };
          sum[r.exam_id] = {
            bestScore: Math.max(Number(prev.bestScore || 0), Number(r.total_score || 0)),
            attempts: Math.max(Number(prev.attempts || 0), 1),
            lastAttemptAt: r.submitted_at
          };
          const key = `${r.exam_id}|${String(r.submitted_at || "").slice(0, 16)}`;
          if (!seen.has(key)) {
            seen.add(key);
            logs.push({
              attemptId: "cloud_" + r.id,
              examId: r.exam_id,
              examTitle: r.exam_title,
              grade: r.grade || 12,
              submittedAt: r.submitted_at,
              timeSpentSeconds: r.time_spent_seconds || 0,
              totalScore: Number(r.total_score || 0),
              partScores: { part1: Number(r.part1_score || 0), part2: Number(r.part2_score || 0), part3: Number(r.part3_score || 0), part4: Number(r.part4_score || 0) },
              wrongQuestions: Array.isArray(r.wrong_questions) ? r.wrong_questions : []
            });
          }
        });
        logs.sort((a, b) => new Date(b.submittedAt || 0) - new Date(a.submittedAt || 0));
        localStorage.setItem("toan_thpt_exam_history_v1", JSON.stringify(sum));
        localStorage.setItem("toan_thpt_exam_detailed_logs_v1", JSON.stringify(logs.slice(0, 200)));
        if (App.state.currentView === "home") App.renderExamList();
      } catch (e) {}
    });
  }

  function syncAttemptToCloud(payload) {
    const sb = getSupabase();
    if (!sb || !curUser || !payload || !payload.exam || !payload.gradingResult) return;
    const ex = payload.exam, gr = payload.gradingResult, ps = gr.partScores || {};
    const wrong = [];
    if (gr.details) {
      (gr.details.part1 || []).forEach((d, i) => { if (d.status !== "correct") wrong.push("P1-C" + (i + 1)); });
      (gr.details.part2 || []).forEach((d, i) => { if (d.status !== "correct") wrong.push("P2-C" + (i + 1)); });
      (gr.details.part3 || []).forEach((d, i) => { if (d.status !== "correct") wrong.push("P3-C" + (i + 1)); });
    }
    if (isStrictExamMode()) {
      wrong.push(`[Giám sát: Rời tab ${viol.tab} · Copy/DevTools ${viol.copy + viol.devtools}]`);
    }
    // P0-1 (v4.8): Chấm điểm & lưu kết quả hoàn toàn qua RPC phía Server (bỏ nhánh ghi thẳng điểm từ trình duyệt)
    const examMode = isStrictExamMode() ? "strict" : "practice";
    sb.rpc("grade_exam_attempt", {
      p_exam_id: ex.id,
      p_exam_title: ex.title || ex.id,
      p_grade: Number(ex.grade || 12),
      p_answers: App.state.userAnswers || {},
      p_time_spent_seconds: Number(payload.timeSpentSec || 0),
      p_exam_mode: examMode,
      p_fallback_total: examMode === "strict" ? 0 : Number(gr.totalScore || 0),
      p_fallback_p1: examMode === "strict" ? 0 : Number(ps.part1 || 0),
      p_fallback_p2: examMode === "strict" ? 0 : Number(ps.part2 || 0),
      p_fallback_p3: examMode === "strict" ? 0 : Number(ps.part3 || 0),
      p_fallback_p4: examMode === "strict" ? 0 : Number(ps.part4 || 0),
      p_wrong_questions: wrong
    }).then((rpcRes) => {
      if (rpcRes && rpcRes.error) {
        console.warn("[ServerGrading] Không thể lưu điểm lên máy chủ:", rpcRes.error.message || rpcRes.error);
        return;
      }
      if (rpcRes && rpcRes.data && rpcRes.data.graded_on_server) {
        const badgeHost = document.querySelector("#view-result .result-summary-card, #view-result .score-header");
        if (badgeHost && !document.getElementById("wl-server-graded-badge")) {
          const b = document.createElement("div");
          b.id = "wl-server-graded-badge";
          b.style.cssText = "margin-top:8px;display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;font-size:0.78rem;font-weight:600;background:rgba(16,185,129,0.16);color:#34d399;border:1px solid rgba(16,185,129,0.35);";
          b.textContent = "Đã chấm & xác thực điểm trên máy chủ: " + Number(rpcRes.data.total_score || 0).toFixed(2) + " / 10";
          badgeHost.appendChild(b);
        }
      }
    });
  }

  // 4. THANH CHUỖI NGÀY HỌC + BỘ CHUYỂN 2 CHẾ ĐỘ + LUYỆN NHANH TỪNG PHẦN
  function renderHomeEnhancements() {
    ensureTopButtons();
    renderStreakBar();
    renderModeSwitch();
    renderQuickPracticeBanner();
    updateExamCardButtons();
  }

  function renderStreakBar() {
    const toolbar = document.getElementById("exam-toolbar");
    if (!toolbar) return;
    let bar = document.getElementById("wl-streak-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "wl-streak-bar";
      bar.className = "wl-streak-bar";
      toolbar.parentNode.insertBefore(bar, toolbar);
    }
    let logs = [];
    try { logs = JSON.parse(localStorage.getItem("toan_thpt_exam_detailed_logs_v1") || "[]") || []; } catch (e) {}
    const daysSet = {};
    let sumScore = 0;
    logs.forEach((l) => {
      if (l && l.submittedAt) daysSet[String(l.submittedAt).slice(0, 10)] = 1;
      sumScore += Number((l && l.totalScore) || 0);
    });
    const avg = logs.length ? sumScore / logs.length : 0;
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i += 1) {
      const k = d.toISOString().slice(0, 10);
      if (daysSet[k]) { streak += 1; d.setDate(d.getDate() - 1); }
      else if (i === 0) { d.setDate(d.getDate() - 1); }
      else break;
    }
    let goal = Number(localStorage.getItem(GOAL_KEY) || "8.5");
    if (!goal || Number.isNaN(goal)) goal = 8.5;
    const pct = Math.max(0, Math.min(100, Math.round((avg / goal) * 100)));
    bar.innerHTML = `<div class="wl-streak-group"><span class="wl-streak-item">Chuỗi luyện tập: <strong>${streak} ngày</strong></span><span class="wl-streak-item">Đã hoàn thành: <strong>${logs.length} lượt</strong></span><span class="wl-streak-item">Điểm trung bình: <strong>${avg.toFixed(2)} / 10</strong></span></div><div class="wl-goal-wrap"><span style="color:var(--text-secondary)">Mục tiêu:</span><select id="wl-goal-sel" class="wl-goal-sel">${[7.5, 8.0, 8.5, 9.0, 9.5].map((v) => `<option value="${v}"${goal === v ? " selected" : ""}>${v.toFixed(1)}+</option>`).join("")}</select><div class="wl-goal-track"><div class="wl-goal-fill" style="width:${pct}%"></div></div><strong style="font-size:0.78rem">${pct}%</strong></div>`;
    document.getElementById("wl-goal-sel")?.addEventListener("change", (e) => {
      try { localStorage.setItem(GOAL_KEY, e.target.value); } catch (err) {}
      renderStreakBar();
    });
  }

  function renderModeSwitch() {
    const bar = document.getElementById("shuffle-settings-bar");
    if (!bar) return;
    let box = document.getElementById("wl-mode-switch-wrap");
    if (!box) {
      box = document.createElement("div");
      box.id = "wl-mode-switch-wrap";
      box.className = "wl-mode-switch-wrap";
      bar.insertBefore(box, bar.firstChild);
    }
    const isExam = isStrictExamMode();
    box.innerHTML = `<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span style="font-size:0.86rem;font-weight:600">Chế độ làm bài:</span><div class="wl-mode-switch"><button type="button" id="wl-m-practice" class="wl-mode-btn${isExam ? "" : " active"}">Luyện tập</button><button type="button" id="wl-m-exam" class="wl-mode-btn${isExam ? " exam-active" : ""}">Đi thi (Phòng thi thật)</button></div></div><span class="wl-mode-hint">${isExam ? "Khóa Sổ tay công thức, ẩn Xem đáp án, chống copy và tự nộp bài nếu rời màn hình 3 lần." : "Được mở Sổ tay công thức, xem đáp án từng câu và không giới hạn rời tab."}</span>`;
    document.getElementById("wl-m-practice")?.addEventListener("click", () => {
      try { localStorage.setItem(MODE_KEY, "practice"); } catch (e) {}
      renderModeSwitch();
      updateExamCardButtons();
    });
    document.getElementById("wl-m-exam")?.addEventListener("click", () => {
      try { localStorage.setItem(MODE_KEY, "exam"); } catch (e) {}
      renderModeSwitch();
      updateExamCardButtons();
    });
  }

  function updateExamCardButtons() {
    const isExam = isStrictExamMode();
    document.querySelectorAll("#exam-list .exam-card .btn-primary").forEach((btn) => {
      btn.textContent = isExam ? "Vào phòng thi" : "Vào luyện tập";
    });
  }

  function renderQuickPracticeBanner() {
    const listEl = document.getElementById("exam-list");
    if (!listEl || document.getElementById("wl-qp-box")) return;
    const sec = document.createElement("section");
    sec.id = "wl-qp-box";
    sec.className = "wl-qp-card";
    sec.innerHTML = `<div class="wl-qp-head"><div class="wl-qp-title">Luyện nhanh theo dạng bài</div><span style="font-size:0.79rem;color:var(--text-secondary)">Chọn khối lớp, phần thi và số câu để luyện phản xạ 8–20 phút</span></div><div class="wl-qp-grid"><label class="wl-qp-field"><span>Khối lớp</span><select id="wl-qp-grade" class="wl-qp-sel"><option value="all">Tất cả khối (Toán 11 &amp; 12)</option><option value="11">Toán 11 (Trường TP.HCM)</option><option value="12">Toán 12 (Chuẩn THPT)</option></select></label><label class="wl-qp-field"><span>Phần thi muốn luyện</span><select id="wl-qp-part" class="wl-qp-sel"><option value="part1">Phần I — Trắc nghiệm 4 lựa chọn</option><option value="part2">Phần II — Đúng / Sai 4 mệnh đề</option><option value="part3">Phần III — Trả lời ngắn</option><option value="mixed">Tổng hợp 3 phần (Mini-Test)</option></select></label><label class="wl-qp-field"><span>Số câu &amp; Thời gian</span><select id="wl-qp-cnt" class="wl-qp-sel"><option value="5">5 câu • 8 phút</option><option value="10" selected>10 câu • 15 phút</option><option value="15">15 câu • 20 phút</option></select></label></div><div class="wl-qp-foot"><label class="wl-qp-chk"><input type="checkbox" id="wl-qp-inst" checked /><span>Cho phép <b>xem đáp án và lời giải ngay sau mỗi câu</b></span></label><button type="button" id="wl-qp-go" class="wl-qp-btn">Bắt đầu luyện</button></div>`;
    listEl.parentNode.insertBefore(sec, listEl);
    document.getElementById("wl-qp-go")?.addEventListener("click", startQuickPractice);
  }

  function startQuickPractice() {
    const g = document.getElementById("wl-qp-grade")?.value || "all";
    const pt = document.getElementById("wl-qp-part")?.value || "part1";
    const cnt = Number(document.getElementById("wl-qp-cnt")?.value || 10);
    const exs = App.getExams().filter((e) => e && !String(e.id).startsWith("quick-practice-") && (g === "all" || String(e.grade || 11) === String(g)));
    const p1 = [], p2 = [], p3 = [];
    exs.forEach((e) => {
      const tag = ` <span style="font-size:0.76rem;opacity:0.75">[${App.escapeHtml(e.school || ("Toán " + (e.grade || 11)))}]</span>`;
      (e.questions?.part1 || []).forEach((q) => p1.push({ ...JSON.parse(JSON.stringify(q)), content: q.content + tag }));
      (e.questions?.part2 || []).forEach((q) => p2.push({ ...JSON.parse(JSON.stringify(q)), content: q.content + tag }));
      (e.questions?.part3 || []).forEach((q) => p3.push({ ...JSON.parse(JSON.stringify(q)), content: q.content + tag }));
    });
    let c1 = [], c2 = [], c3 = [];
    if (pt === "part1") c1 = fisherYatesShuffle(p1).slice(0, cnt);
    else if (pt === "part2") c2 = fisherYatesShuffle(p2).slice(0, Math.min(cnt, p2.length));
    else if (pt === "part3") c3 = fisherYatesShuffle(p3).slice(0, Math.min(cnt, p3.length));
    else {
      const n1 = Math.max(2, Math.round(cnt * 0.5)), n2 = Math.max(1, Math.round(cnt * 0.2)), n3 = Math.max(1, cnt - n1 - n2);
      c1 = fisherYatesShuffle(p1).slice(0, n1);
      c2 = fisherYatesShuffle(p2).slice(0, n2);
      c3 = fisherYatesShuffle(p3).slice(0, n3);
    }
    const tot = c1.length + c2.length + c3.length;
    if (!tot) { alert("Chưa có câu hỏi phù hợp trong bộ lọc này."); return; }
    const mins = cnt <= 5 ? 8 : cnt <= 10 ? 15 : 20;
    const custom = {
      id: "quick-practice-session",
      grade: g === "12" ? 12 : 11,
      school: "Luyện nhanh",
      examType: "Luyện phản xạ",
      title: `Luyện nhanh (${tot} câu • ${mins} phút)`,
      duration: mins,
      description: `Rút ngẫu nhiên ${tot} câu hỏi từ kho đề để rèn phản xạ nhanh.`,
      scoringConfig: {
        part1PointPerQuestion: c1.length && !c2.length && !c3.length ? Number((10 / c1.length).toFixed(4)) : 0.25,
        part2PointsMap: { 0: 0, 1: 0.25, 2: 0.5, 3: 0.75, 4: 1.0 },
        part3PointPerQuestion: c3.length && !c1.length && !c2.length ? Number((10 / c3.length).toFixed(4)) : 0.5
      },
      questions: { part1: c1, part2: c2, part3: c3, part4: [] }
    };
    stopTimer();
    App.state.currentExam = custom;
    App.state.userAnswers = { part1: {}, part2: {}, part3: {}, part4: {}, part4SelfScores: {} };
    App.state.timeLeft = mins * 60;
    App.state.isSubmitted = false;
    App.state.lastGradingResult = null;
    App.switchView("exam");
    renderExamSession(custom);
    startTimer();
  }

  // 5. CHỐNG GIAN LẬN ĐỒNG BỘ THỜI GIAN THỰC + BẢNG NHÁP + TOÀN MÀN HÌNH
  function showProctorToast(msg) {
    let el = document.getElementById("wl-proctor-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "wl-proctor-toast";
      el.className = "wl-proctor-toast hidden";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(window.__wlPtTimer);
    window.__wlPtTimer = setTimeout(() => el.classList.add("hidden"), 3500);
  }

  function registerViolation(kind, label) {
    if (!isExamActive() || !isStrictExamMode()) return;
    const now = Date.now();
    if (kind === "tab" && now - viol.lastTs < 2000) return;
    viol.lastTs = now;
    viol[kind] = (viol[kind] || 0) + 1;
    if (kind === "tab" && viol.tab >= 3 && !viol.autoSubmitted) {
      viol.autoSubmitted = true;
      showProctorToast("Vi phạm rời màn hình 3 lần trong Chế độ Đi thi — Hệ thống tự động nộp bài.");
      setTimeout(() => submitExam(true), 600);
      return;
    }
    showProctorToast(`Cảnh báo phòng thi: ${label} (${kind === "tab" ? `rời màn hình ${viol.tab}/3 lần` : `tổng cảnh báo: ${viol.tab + viol.copy + viol.devtools}`})`);
  }

  document.addEventListener("copy", (e) => {
    if (!isExamActive() || !isStrictExamMode()) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
    registerViolation("copy", "Không được sao chép đề thi");
  });
  document.addEventListener("contextmenu", (e) => {
    if (!isExamActive() || !isStrictExamMode()) return;
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")) return;
    e.preventDefault();
    registerViolation("copy", "Đã khóa chuột phải khi đang đi thi");
  });
  document.addEventListener("keydown", (e) => {
    if (!isExamActive() || !isStrictExamMode()) return;
    const k = String(e.key || "").toLowerCase();
    if (e.key === "F12" || (e.ctrlKey && e.shiftKey && (k === "i" || k === "j" || k === "c")) || (e.ctrlKey && k === "u")) {
      e.preventDefault();
      registerViolation("devtools", "Không được mở công cụ kiểm tra trang khi đang thi");
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isExamActive() && isStrictExamMode()) registerViolation("tab", "Phát hiện rời khỏi tab làm bài");
  });
  window.addEventListener("blur", () => {
    if (isExamActive() && isStrictExamMode()) {
      setTimeout(() => {
        if (!document.hasFocus() && isExamActive() && isStrictExamMode()) registerViolation("tab", "Phát hiện chuyển sang cửa sổ khác");
      }, 350);
    }
  });

  // Bảng nháp vẽ tay Canvas
  let scCtx = null, scDraw = false, scCol = "#3b82f6", scErase = false, scUndo = [];
  function ensureScratchpad() {
    let panel = document.getElementById("wl-scratch-panel");
    if (panel) return panel;
    panel = document.createElement("div");
    panel.id = "wl-scratch-panel";
    panel.className = "wl-scratch-panel hidden";
    panel.innerHTML = `<div class="wl-scratch-head"><div class="wl-scratch-tools"><strong style="font-size:0.82rem;margin-right:4px">Bảng nháp</strong><button type="button" class="wl-pen-dot active" data-col="#3b82f6" style="background:#3b82f6"></button><button type="button" class="wl-pen-dot" data-col="#f3f4f6" style="background:#f3f4f6"></button><button type="button" class="wl-pen-dot" data-col="#ef4444" style="background:#ef4444"></button><button type="button" id="wl-sc-erase" class="wl-scratch-btn">Tẩy</button><button type="button" id="wl-sc-undo" class="wl-scratch-btn">Hoàn tác</button><button type="button" id="wl-sc-clear" class="wl-scratch-btn">Xóa</button></div><button type="button" id="wl-sc-close" class="wl-scratch-btn">Thu gọn</button></div><canvas id="wl-scratch-canvas" class="wl-scratch-canvas" width="440" height="260"></canvas>`;
    document.body.appendChild(panel);
    const cv = document.getElementById("wl-scratch-canvas");
    scCtx = cv.getContext("2d");
    scCtx.lineCap = "round"; scCtx.lineJoin = "round";
    const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (cv.width / r.width), y: (e.clientY - r.top) * (cv.height / r.height) }; };
    cv.addEventListener("pointerdown", (e) => {
      scDraw = true;
      try { scUndo.push(cv.toDataURL()); if (scUndo.length > 15) scUndo.shift(); } catch (err) {}
      const p = pos(e);
      scCtx.beginPath(); scCtx.moveTo(p.x, p.y);
      cv.setPointerCapture(e.pointerId);
    });
    cv.addEventListener("pointermove", (e) => {
      if (!scDraw) return;
      const p = pos(e);
      scCtx.lineWidth = scErase ? 16 : 2.2;
      scCtx.globalCompositeOperation = scErase ? "destination-out" : "source-over";
      scCtx.strokeStyle = scCol;
      scCtx.lineTo(p.x, p.y); scCtx.stroke();
    });
    const stop = () => { scDraw = false; scCtx.globalCompositeOperation = "source-over"; };
    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);
    panel.querySelectorAll(".wl-pen-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        scErase = false; scCol = dot.getAttribute("data-col") || "#3b82f6";
        panel.querySelectorAll(".wl-pen-dot").forEach((d) => d.classList.remove("active"));
        dot.classList.add("active");
      });
    });
    document.getElementById("wl-sc-erase")?.addEventListener("click", () => { scErase = !scErase; });
    document.getElementById("wl-sc-clear")?.addEventListener("click", () => scCtx.clearRect(0, 0, cv.width, cv.height));
    document.getElementById("wl-sc-undo")?.addEventListener("click", () => {
      if (!scUndo.length) return;
      const img = new Image();
      img.onload = () => { scCtx.clearRect(0, 0, cv.width, cv.height); scCtx.drawImage(img, 0, 0); };
      img.src = scUndo.pop();
    });
    document.getElementById("wl-sc-close")?.addEventListener("click", () => panel.classList.add("hidden"));
    return panel;
  }

  // 6. CÂU HỎI: CẮM CỜ, XEM ĐÁP ÁN TỨC THÌ (CHẾ ĐỘ LUYỆN TẬP), ĐẾM GIỜ, BÁO LỖI
  function onAfterRenderExam(payload) {
    const ex = payload?.exam || App.state.currentExam;
    const cont = payload?.containerEl || document.getElementById("questions-container");
    if (!ex || !cont) return;

    viol = { tab: 0, copy: 0, devtools: 0, lastTs: 0, autoSubmitted: false };
    const strict = isStrictExamMode();
    document.body.classList.toggle("wl-exam-mode-strict", strict);
    document.body.classList.toggle("wl-exam-locked", strict);
    const tb = document.querySelector(".timer-badge");
    if (tb) tb.textContent = strict ? "PHÒNG THI NGHIÊM TÚC" : "ĐANG LUYỆN TẬP";

    // Nút Bảng nháp & Toàn màn hình trên thanh đồng hồ
    const tc = document.querySelector(".timer-controls");
    if (tc) {
      if (!document.getElementById("wl-btn-scratch")) {
        const bs = document.createElement("button");
        bs.type = "button"; bs.id = "wl-btn-scratch"; bs.className = "wl-exam-tool-btn";
        bs.textContent = "Bảng nháp";
        bs.addEventListener("click", () => ensureScratchpad().classList.toggle("hidden"));
        tc.insertBefore(bs, tc.firstChild);
      }
      if (!document.getElementById("wl-btn-fullscreen")) {
        const bf = document.createElement("button");
        bf.type = "button"; bf.id = "wl-btn-fullscreen"; bf.className = "wl-exam-tool-btn";
        bf.textContent = "Toàn màn hình";
        bf.addEventListener("click", () => {
          if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen?.().catch(() => {});
            bf.textContent = "Thoát toàn màn hình";
          } else {
            document.exitFullscreen?.().catch(() => {});
            bf.textContent = "Toàn màn hình";
          }
        });
        tc.insertBefore(bf, tc.firstChild);
      }
    }

    // Đếm giờ từng câu + Flag + Báo lỗi + Xem đáp án (khi luyện tập)
    if (qTimerId) clearInterval(qTimerId);
    qTimeMap = {};
    const cards = cont.querySelectorAll(".question-card");
    activeQId = cards.length ? cards[0].getAttribute("data-question-id") : null;
    cards.forEach((c) => {
      const qid = c.getAttribute("data-question-id");
      if (!qid) return;
      c.addEventListener("mouseenter", () => { activeQId = qid; });
      c.addEventListener("click", () => { activeQId = qid; });
      c.addEventListener("focusin", () => { activeQId = qid; });
    });
    qTimerId = setInterval(() => {
      if (!isExamActive() || !activeQId) return;
      qTimeMap[activeQId] = (qTimeMap[activeQId] || 0) + 1;
      const chip = document.getElementById("wl-qt-" + activeQId);
      if (chip) {
        chip.textContent = qTimeMap[activeQId] + "s";
        if (qTimeMap[activeQId] >= 120) chip.classList.add("slow");
      }
    }, 1000);

    attachCardControls(cont, ex, false);
    autoFixRawLatex(cont);
  }

  function attachCardControls(cont, ex, isResult) {
    const groups = [
      { list: ex.questions?.part1 || [], part: "part1" },
      { list: ex.questions?.part2 || [], part: "part2" },
      { list: ex.questions?.part3 || [], part: "part3" },
      { list: ex.questions?.part4 || [], part: "part4" }
    ];
    const allQs = [...groups[0].list, ...groups[1].list, ...groups[2].list, ...groups[3].list];
    const cards = cont.querySelectorAll(".question-card");
    cards.forEach((card, idx) => {
      const q = allQs[idx];
      if (!q) return;
      if (!card.getAttribute("data-question-id")) card.setAttribute("data-question-id", q.id);
      const lbl = card.querySelector(".question-label");
      if (lbl && !lbl.querySelector(".wl-qmeta-bar")) {
        const bar = document.createElement("span");
        bar.className = "wl-qmeta-bar";
        if (!isResult) {
          const flBtn = document.createElement("button");
          flBtn.type = "button"; flBtn.className = "wl-flag-btn"; flBtn.textContent = "Đánh dấu";
          flBtn.addEventListener("click", (ev) => {
            ev.stopPropagation();
            flBtn.classList.toggle("flagged");
            document.getElementById("palette-btn-" + q.id)?.classList.toggle("flagged");
          });
          bar.appendChild(flBtn);
        }
        const sec = Number(qTimeMap[q.id] || 0);
        const chip = document.createElement("span");
        chip.id = "wl-qt-" + q.id;
        chip.className = "wl-qtime-chip" + (sec >= 120 ? " slow" : "");
        chip.textContent = isResult ? (sec > 0 ? `${sec} giây` : "< 5 giây") : `${sec}s`;
        const repBtn = document.createElement("button");
        repBtn.type = "button"; repBtn.className = "wl-report-btn"; repBtn.textContent = "Báo lỗi";
        repBtn.addEventListener("click", (ev) => { ev.stopPropagation(); toggleReportBox(card, ex.id, q.id); });
        bar.appendChild(chip);
        bar.appendChild(repBtn);
        lbl.appendChild(bar);
      }
      if (!isResult && !isStrictExamMode() && card.querySelector("#solution-" + q.id) && !card.querySelector(".wl-inst-bar")) {
        const part = groups.find((g) => g.list.some((x) => x.id === q.id))?.part;
        if (part && part !== "part4") {
          const sol = card.querySelector("#solution-" + q.id);
          const ib = document.createElement("div"); ib.className = "wl-inst-bar";
          const btn = document.createElement("button"); btn.type = "button"; btn.className = "wl-inst-btn"; btn.textContent = "Xem đáp án";
          const msg = document.createElement("span"); msg.className = "wl-inst-msg";
          btn.addEventListener("click", () => checkOneInstant(q, part, sol, msg));
          ib.appendChild(btn); ib.appendChild(msg);
          card.insertBefore(ib, sol);
        }
      }
    });
  }

  function checkOneInstant(q, part, sol, msg) {
    const ans = App.state.userAnswers || {}, L = ["A", "B", "C", "D"];
    if (part === "part1") {
      const u = ans.part1?.[q.id], c = L[q.correctIndex] || "";
      if (typeof u !== "number") { msg.style.color = "#f59e0b"; msg.textContent = `Chưa chọn (Đáp án: ${c})`; }
      else if (u === q.correctIndex) { msg.style.color = "#10b981"; msg.textContent = `Chính xác (Đáp án ${c})`; }
      else { msg.style.color = "#ef4444"; msg.textContent = `Chưa đúng — Đáp án đúng là ${c}`; }
      sol.innerHTML = `<div class="solution-box-title"><strong>Đáp án đúng: ${c}</strong></div><div class="solution-box-body">${q.explanation || ""}</div>`;
    } else if (part === "part2") {
      const um = ans.part2?.[q.id] || {}, st = q.statements || [];
      let ok = 0; const arr = [];
      st.forEach((s) => { if (typeof um[s.id] === "boolean" && um[s.id] === s.isTrue) ok += 1; arr.push(`${s.id}) ${s.isTrue ? "Đúng" : "Sai"}`); });
      msg.style.color = ok === st.length ? "#10b981" : "#f59e0b";
      msg.textContent = `Đúng ${ok}/${st.length} ý (${arr.join(" · ")})`;
      sol.innerHTML = `<div class="solution-box-title"><strong>Đáp án: ${arr.join(" | ")}</strong></div><div class="solution-box-body">${q.explanation || ""}</div>`;
    } else if (part === "part3") {
      const ru = ans.part3?.[q.id];
      const eq = isShortAnswerEquivalent(ru, q.correctAnswer);
      if (!ru || !String(ru).trim()) { msg.style.color = "#f59e0b"; msg.textContent = `Chưa nhập (Đáp số: ${q.correctAnswer})`; }
      else if (eq) { msg.style.color = "#10b981"; msg.textContent = `Chính xác (${q.correctAnswer})`; }
      else { msg.style.color = "#ef4444"; msg.textContent = `Chưa khớp — Đáp số đúng: ${q.correctAnswer}`; }
      sol.innerHTML = `<div class="solution-box-title"><strong>Đáp số đúng: ${App.escapeHtml(q.correctAnswer)}</strong></div><div class="solution-box-body">${q.explanation || ""}</div>`;
    }
    sol.classList.remove("hidden");
    autoFixRawLatex(sol);
  }

  function toggleReportBox(card, examId, qid) {
    const old = card.querySelector(".wl-rep-box");
    if (old) { old.remove(); return; }
    const box = document.createElement("div");
    box.className = "wl-rep-box";
    box.innerHTML = `<div style="font-weight:700;color:#fb7185">Báo lỗi câu hỏi (${App.escapeHtml(qid)})</div><div class="wl-rep-row"><select class="wl-qp-sel wl-rep-type"><option value="Sai đáp án / lời giải">Sai đáp án hoặc lời giải</option><option value="Lỗi công thức LaTeX">Lỗi hiển thị công thức toán</option><option value="Hình vẽ chưa rõ">Hình vẽ chưa rõ / sai nhãn</option><option value="Đề thiếu dữ kiện">Đề bài thiếu dữ kiện</option></select><input type="text" class="wl-rep-inp" placeholder="Ghi chú thêm..."/></div><div class="wl-rep-row"><button type="button" class="wl-qp-btn wl-rep-send" style="padding:5px 12px;font-size:0.8rem">Gửi báo lỗi</button><button type="button" class="wl-inst-btn wl-rep-cancel" style="padding:4px 10px;font-size:0.78rem">Đóng</button><span class="wl-rep-ok" style="color:#34d399;font-weight:600"></span></div>`;
    card.appendChild(box);
    box.querySelector(".wl-rep-cancel").addEventListener("click", () => box.remove());
    box.querySelector(".wl-rep-send").addEventListener("click", () => {
      const tp = box.querySelector(".wl-rep-type").value;
      const note = box.querySelector(".wl-rep-inp").value.trim();
      const sb = getSupabase();
      if (sb && curUser) {
        sb.from("question_reports").insert({ user_id: curUser.id, user_email: curUser.email, exam_id: examId, question_id: qid, report_type: tp, note, status: "open" }).then(() => {});
      }
      box.querySelector(".wl-rep-ok").textContent = "Đã ghi nhận báo lỗi.";
    });
  }

  // 7. BIỂU ĐỒ RADAR 5 CHUYÊN ĐỀ + XUẤT ẢNH KẾT QUẢ PNG + PHIẾU GIÁM SÁT
  const TOPICS = [
    { id: "func", name: "Hàm số & Giới hạn", re: /đồng biến|nghịch biến|cực trị|tiệm cận|đồ thị|giới hạn|\\lim|liên tục|đạo hàm|lượng giác|\\sin|\\cos|\\tan/i },
    { id: "alg", name: "Mũ - Log & Dãy số", re: /\\log|\\ln|cấp số cộng|cấp số nhân|dãy số|khấu hao|lãi suất|làm lạnh|bất phương trình/i },
    { id: "calc", name: "Nguyên hàm & Tích phân", re: /nguyên hàm|tích phân|\\int|diện tích|thể tích|tròn xoay|parabol|elip/i },
    { id: "geo", name: "Hình không gian & Oxyz", re: /hình chóp|lăng trụ|tứ diện|hình hộp|giao tuyến|song song|vuông góc|Oxyz|mặt cầu|mặt phẳng|vectơ|trọng tâm/i },
    { id: "prob", name: "Xác suất & Thống kê", re: /xác suất|biến cố|ghép nhóm|tứ phân vị|trung bình|mốt|khảo sát|ngẫu nhiên|cách chọn|hạt thóc|bậc thang/i }
  ];

  function onAfterRenderResult(payload) {
    document.body.classList.remove("wl-exam-mode-strict", "wl-exam-locked");
    document.getElementById("wl-scratch-panel")?.classList.add("hidden");
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    if (qTimerId) { clearInterval(qTimerId); qTimerId = null; }

    const ex = payload?.exam || App.state.currentExam;
    const gr = payload?.gradingResult || App.state.lastGradingResult;
    const cont = payload?.solutionsContainer || document.getElementById("result-solutions-container");
    if (!ex || !gr || !cont) return;

    attachCardControls(cont, ex, true);
    autoFixRawLatex(cont);

    // Huy hiệu giám sát khi ở Chế độ Đi thi
    const bd = document.getElementById("result-breakdown");
    if (bd && isStrictExamMode()) {
      document.getElementById("wl-proctor-res-pill")?.remove();
      const totalV = viol.tab + viol.copy + viol.devtools;
      const pill = document.createElement("div");
      pill.id = "wl-proctor-res-pill";
      pill.className = "breakdown-pill";
      pill.innerHTML = totalV === 0
        ? 'Giám sát phòng thi: <span class="wl-integrity-ok">Trung thực (0 vi phạm)</span>'
        : `Giám sát phòng thi: <span class="wl-integrity-warn">${totalV} cảnh báo (Rời màn hình: ${viol.tab} · Copy/DevTools: ${viol.copy + viol.devtools})</span>`;
      bd.appendChild(pill);
    }

    // Nút tải ảnh kết quả PNG
    const actions = document.querySelector(".result-actions");
    if (actions && !document.getElementById("wl-btn-dl-png")) {
      const btn = document.createElement("button");
      btn.type = "button"; btn.id = "wl-btn-dl-png"; btn.className = "btn btn-secondary";
      btn.textContent = "Tải ảnh kết quả (.png)";
      btn.addEventListener("click", downloadResultPng);
      actions.appendChild(btn);
    }

    // Biểu đồ Radar 5 chuyên đề
    document.getElementById("wl-result-radar-box")?.remove();
    const buckets = {};
    TOPICS.forEach((t) => { buckets[t.id] = { earned: 0, max: 0, name: t.name }; });
    const classify = (txt) => (TOPICS.find((t) => t.re.test(String(txt || ""))) || TOPICS[0]).id;
    const p1u = ex.scoringConfig?.part1PointPerQuestion || 0.25;
    const p3u = ex.scoringConfig?.part3PointPerQuestion || 0.5;
    const m1 = new Map((gr.details?.part1 || []).map((d) => [d.questionId, d]));
    const m2 = new Map((gr.details?.part2 || []).map((d) => [d.questionId, d]));
    const m3 = new Map((gr.details?.part3 || []).map((d) => [d.questionId, d]));
    (ex.questions?.part1 || []).forEach((q) => { const tid = classify(q.content); buckets[tid].max += p1u; buckets[tid].earned += Number(m1.get(q.id)?.earnedScore || 0); });
    (ex.questions?.part2 || []).forEach((q) => { const tid = classify(q.content); buckets[tid].max += 1; buckets[tid].earned += Number(m2.get(q.id)?.earnedScore || 0); });
    (ex.questions?.part3 || []).forEach((q) => { const tid = classify(q.content); buckets[tid].max += p3u; buckets[tid].earned += Number(m3.get(q.id)?.earnedScore || 0); });
    const stats = TOPICS.map((t) => { const b = buckets[t.id]; return { name: t.name, pct: b.max > 0 ? Math.round((b.earned / b.max) * 100) : 100, earned: b.earned, max: b.max }; });
    const cx = 120, cy = 110, R = 72, n = stats.length;
    let grid = "", axes = ""; const pts = [];
    [0.33, 0.66, 1].forEach((lv) => {
      const gp = [];
      for (let i = 0; i < n; i += 1) { const a = -Math.PI / 2 + (2 * Math.PI * i) / n; gp.push(`${(cx + R * lv * Math.cos(a)).toFixed(1)},${(cy + R * lv * Math.sin(a)).toFixed(1)}`); }
      grid += `<polygon points="${gp.join(" ")}" fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.22"/>`;
    });
    const shortLabels = ["Hàm số", "Mũ-Log/Dãy", "Tích phân", "Hình/Oxyz", "XS-Thống kê"];
    for (let i = 0; i < n; i += 1) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      axes += `<line x1="${cx}" y1="${cy}" x2="${(cx + R * Math.cos(a)).toFixed(1)}" y2="${(cy + R * Math.sin(a)).toFixed(1)}" stroke="currentColor" stroke-width="0.8" opacity="0.28"/>`;
      axes += `<text x="${(cx + (R + 24) * Math.cos(a)).toFixed(1)}" y="${(cy + (R + 18) * Math.sin(a)).toFixed(1)}" fill="currentColor" font-size="9.5" text-anchor="middle">${shortLabels[i]} (${stats[i].pct}%)</text>`;
      const rv = R * Math.max(0.12, stats[i].pct / 100);
      pts.push(`${(cx + rv * Math.cos(a)).toFixed(1)},${(cy + rv * Math.sin(a)).toFixed(1)}`);
    }
    const svg = `<svg viewBox="0 0 240 220" width="235" height="215" style="display:block;margin:0 auto">${grid}${axes}<polygon points="${pts.join(" ")}" fill="rgba(37,99,235,0.25)" stroke="#2563eb" stroke-width="2"/></svg>`;
    const rowsHtml = stats.map((s) => {
      const col = s.pct >= 80 ? "#10b981" : s.pct >= 50 ? "#f59e0b" : "#ef4444";
      return `<div class="wl-topic-row"><div class="wl-topic-meta"><span><b>${s.name}</b></span><span>${s.max > 0 ? `${s.earned.toFixed(2)}/${s.max.toFixed(2)}đ (${s.pct}%)` : "Không có trong đề"}</span></div><div class="wl-topic-bar"><div class="wl-topic-fill" style="width:${s.pct}%;background:${col}"></div></div></div>`;
    }).join("");
    const box = document.createElement("div");
    box.id = "wl-result-radar-box"; box.className = "wl-radar-card";
    box.innerHTML = `<div><div class="wl-radar-title">Phân tích năng lực theo chuyên đề</div>${svg}</div><div>${rowsHtml}</div>`;
    cont.parentNode.insertBefore(box, cont);
  }

  function downloadResultPng() {
    const ex = App.state.currentExam, gr = App.state.lastGradingResult;
    if (!ex || !gr) return;
    const cv = document.createElement("canvas");
    cv.width = 1200; cv.height = 630;
    const ctx = cv.getContext("2d");
    ctx.fillStyle = "#111215"; ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = "#2a2e38"; ctx.lineWidth = 3; ctx.strokeRect(36, 36, 1128, 558);
    ctx.fillStyle = "#2563eb"; ctx.fillRect(36, 36, 10, 558);
    ctx.fillStyle = "#9ca3af"; ctx.font = "600 22px 'Be Vietnam Pro',sans-serif";
    ctx.fillText("KẾT QUẢ LUYỆN THI TOÁN THPT", 84, 104);
    ctx.fillStyle = "#f3f4f6"; ctx.font = "700 34px 'Be Vietnam Pro',sans-serif";
    const title = String(ex.title || "Đề luyện thi Toán THPT");
    ctx.fillText(title.length > 56 ? title.slice(0, 55) + "..." : title, 84, 162);
    ctx.fillStyle = "#2563eb"; ctx.font = "700 132px 'Be Vietnam Pro',sans-serif";
    ctx.fillText(Number(gr.totalScore || 0).toFixed(2), 84, 330);
    ctx.fillStyle = "#9ca3af"; ctx.font = "600 40px 'Be Vietnam Pro',sans-serif";
    ctx.fillText("/ 10 điểm", 400, 330);
    const ps = gr.partScores || {};
    ctx.fillStyle = "#181a1f"; ctx.fillRect(84, 380, 1020, 105);
    ctx.strokeStyle = "#2a2e38"; ctx.lineWidth = 1.5; ctx.strokeRect(84, 380, 1020, 105);
    ctx.fillStyle = "#f3f4f6"; ctx.font = "600 24px 'Be Vietnam Pro',sans-serif";
    ctx.fillText(`Phần I: ${Number(ps.part1 || 0).toFixed(2)}đ   |   Phần II: ${Number(ps.part2 || 0).toFixed(2)}đ   |   Phần III: ${Number(ps.part3 || 0).toFixed(2)}đ`, 114, 442);
    const userName = (curProfile && curProfile.full_name) || "Thí sinh";
    ctx.fillStyle = "#9ca3af"; ctx.font = "500 22px 'Be Vietnam Pro',sans-serif";
    ctx.fillText(`Thí sinh: ${userName}  ·  Ngày: ${new Date().toLocaleDateString("vi-VN")}`, 84, 548);
    ctx.fillStyle = "#60a5fa"; ctx.font = "600 22px 'Be Vietnam Pro',sans-serif";
    ctx.fillText("luyenthitoanthpt.netlify.app", 810, 548);
    const a = document.createElement("a");
    a.href = cv.toDataURL("image/png");
    a.download = "ket_qua_toan_thpt.png";
    a.click();
  }

  // 8. MODAL SỔ TAY CÔNG THỨC, BẢNG XẾP HẠNG & QUẢN TRỊ GIÁO VIÊN
  const FORMULAS = [
    { cat: "lg", title: "Công thức lượng giác cơ bản", body: "$\\sin^2 x + \\cos^2 x = 1$; $\\cos 2x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$; $\\sin 2x = 2\\sin x\\cos x$." },
    { cat: "lg", title: "Cấp số cộng & Cấp số nhân", body: "CSC: $u_n = u_1 + (n-1)d$; $S_n = \\frac{n(2u_1+(n-1)d)}{2}$.<br>CSN: $u_n = u_1 q^{n-1}$; lùi vô hạn ($|q|<1$): $S = \\frac{u_1}{1-q}$." },
    { cat: "hs", title: "Tiệm cận hàm phân thức", body: "$y = \\frac{ax+b}{cx+d}$ có TCĐ $x = -\\frac{d}{c}$, TCN $y = \\frac{a}{c}$; $y = ax + b + \\frac{k}{cx+d}$ có TCX $y = ax + b$." },
    { cat: "tp", title: "Ứng dụng Tích phân", body: "Diện tích: $S = \\int_a^b |f(x)-g(x)|dx$. Thể tích tròn xoay quanh $Ox$: $V = \\pi\\int_a^b [f(x)]^2 dx$." },
    { cat: "hh", title: "Khoảng cách & Mặt cầu Oxyz", body: "$d(M,(P)) = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$; thiết diện mặt cầu: $r = \\sqrt{R^2 - d^2}$." },
    { cat: "xs", title: "Xác suất Bayes & Mẫu ghép nhóm", body: "Bayes: $P(A|B) = \\frac{P(A)P(B|A)}{P(B)}$; Mốt: $M_o = u_m + \\frac{n_m-n_{m-1}}{(n_m-n_{m-1})+(n_m-n_{m+1})}(u_{m+1}-u_m)$." }
  ];

  function openFormulaModal() {
    let bd = document.getElementById("wl-formula-bd");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "wl-formula-bd"; bd.className = "wl-admin-backdrop hidden";
      bd.innerHTML = `<div class="wl-admin-modal"><div class="wl-admin-head"><div><h2 style="margin:0;font-size:1.1rem">Sổ tay Công thức Toán 11 &amp; 12</h2><span style="font-size:0.8rem;color:var(--text-secondary)">Tra cứu nhanh công thức trọng tâm</span></div><button type="button" id="wl-f-close" class="btn btn-secondary btn-sm">Đóng</button></div><div class="wl-admin-tabs"><input type="search" id="wl-f-search" class="wl-f-search" placeholder="Tìm nhanh công thức..."/></div><div id="wl-f-body" class="wl-admin-body"></div></div>`;
      document.body.appendChild(bd);
      document.getElementById("wl-f-close").addEventListener("click", () => bd.classList.add("hidden"));
      bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.add("hidden"); });
      document.getElementById("wl-f-search").addEventListener("input", renderFormulas);
    }
    bd.classList.remove("hidden");
    renderFormulas();
  }

  function renderFormulas() {
    const body = document.getElementById("wl-f-body");
    const q = (document.getElementById("wl-f-search")?.value || "").trim().toLowerCase();
    const list = FORMULAS.filter((f) => !q || (f.title + " " + f.body).toLowerCase().includes(q));
    body.innerHTML = list.length ? `<div class="wl-f-grid">${list.map((f) => `<div class="wl-f-card"><h4>${f.title}</h4><p>${f.body}</p></div>`).join("")}</div>` : "<p>Không tìm thấy công thức phù hợp.</p>";
    App.renderLatex(body);
  }

  function openLeaderboardModal() {
    let bd = document.getElementById("wl-lb-bd");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "wl-lb-bd"; bd.className = "wl-admin-backdrop hidden";
      bd.innerHTML = `<div class="wl-admin-modal" style="max-width:780px"><div class="wl-admin-head"><div><h2 style="margin:0;font-size:1.1rem">Bảng xếp hạng luyện thi</h2><span style="font-size:0.8rem;color:var(--text-secondary)">Top điểm cao nhất và thời gian nhanh nhất</span></div><button type="button" id="wl-lb-close" class="btn btn-secondary btn-sm">Đóng</button></div><div class="wl-admin-tabs" style="align-items:center"><select id="wl-lb-exam" class="wl-qp-sel" style="max-width:460px"></select></div><div id="wl-lb-body" class="wl-admin-body">Đang tải...</div></div>`;
      document.body.appendChild(bd);
      document.getElementById("wl-lb-close").addEventListener("click", () => bd.classList.add("hidden"));
      bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.add("hidden"); });
      document.getElementById("wl-lb-exam").addEventListener("change", loadLeaderboardData);
    }
    const sel = document.getElementById("wl-lb-exam");
    sel.innerHTML = '<option value="all">Tất cả các đề thi</option>' + App.getExams().map((e) => `<option value="${App.escapeHtml(e.id)}">${App.escapeHtml(e.title)}</option>`).join("");
    bd.classList.remove("hidden");
    loadLeaderboardData();
  }

  function loadLeaderboardData() {
    const body = document.getElementById("wl-lb-body");
    const examId = document.getElementById("wl-lb-exam")?.value || "all";
    const sb = getSupabase();
    if (!sb) { body.innerHTML = "<p>Đang kết nối máy chủ...</p>"; return; }
    sb.rpc("get_exam_leaderboard", { p_exam_id: examId === "all" ? null : examId }).then((res) => {
      const rows = (res && !res.error && Array.isArray(res.data)) ? res.data : [];
      if (!rows.length) { body.innerHTML = "<p>Chưa có bài nộp nào trên bảng xếp hạng.</p>"; return; }
      body.innerHTML = `<table class="wl-admin-tbl"><thead><tr><th>Hạng</th><th>Thí sinh</th><th>Đề thi</th><th>Điểm</th><th>Thời gian</th></tr></thead><tbody>${rows.map((r, i) => {
        const rk = i + 1, cls = rk <= 3 ? `r${rk}` : "", s = Number(r.time_spent_seconds || 0);
        return `<tr><td><span class="wl-lb-rank ${cls}">${rk}</span></td><td><b>${App.escapeHtml(r.full_name || "Thí sinh")}</b></td><td>${App.escapeHtml(r.exam_title || "")}</td><td><b>${Number(r.total_score || 0).toFixed(2)} / 10</b></td><td>${Math.floor(s / 60)}p ${s % 60}s</td></tr>`;
      }).join("")}</tbody></table>`;
    });
  }

  function openTeacherModal() {
    let bd = document.getElementById("wl-admin-backdrop");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "wl-admin-backdrop"; bd.className = "wl-admin-backdrop hidden";
      bd.innerHTML = `<div class="wl-admin-modal"><div class="wl-admin-head"><div><h2 style="margin:0;font-size:1.12rem">Quản trị Giáo viên</h2><span style="font-size:0.8rem;color:var(--text-secondary)">Bảng điểm học sinh, danh sách tài khoản và báo lỗi câu hỏi</span></div><button type="button" id="wl-admin-close" class="btn btn-secondary btn-sm">Đóng</button></div><div class="wl-admin-tabs"><button type="button" class="wl-admin-tab active" data-tab="scores">Bảng điểm học sinh</button><button type="button" class="wl-admin-tab" data-tab="users">Danh sách tài khoản</button><button type="button" class="wl-admin-tab" data-tab="reports">Báo lỗi câu hỏi</button></div><div id="wl-admin-body" class="wl-admin-body">Đang tải...</div></div>`;
      document.body.appendChild(bd);
      document.getElementById("wl-admin-close").addEventListener("click", () => bd.classList.add("hidden"));
      bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.add("hidden"); });
      bd.querySelectorAll(".wl-admin-tab").forEach((btn) => {
        btn.addEventListener("click", () => {
          bd.querySelectorAll(".wl-admin-tab").forEach((x) => x.classList.remove("active"));
          btn.classList.add("active");
          adminTab = btn.getAttribute("data-tab") || "scores";
          renderAdminBody();
        });
      });
    }
    bd.classList.remove("hidden");
    const sb = getSupabase();
    if (!sb) return;
    Promise.all([
      sb.from("exam_attempts").select("*, profiles(full_name,email)").order("submitted_at", { ascending: false }).limit(200),
      sb.from("profiles").select("*").order("created_at", { ascending: false }).limit(200),
      sb.from("question_reports").select("*").order("created_at", { ascending: false }).limit(200)
    ]).then((res) => {
      adminCache.attempts = res[0]?.data || [];
      adminCache.profiles = res[1]?.data || [];
      adminCache.reports = res[2]?.data || [];
      renderAdminBody();
    });
  }

  function renderAdminBody() {
    const body = document.getElementById("wl-admin-body");
    if (!body) return;
    if (adminTab === "scores") {
      const atts = adminCache.attempts;
      const avg = atts.length ? (atts.reduce((s, x) => s + Number(x.total_score || 0), 0) / atts.length).toFixed(2) : "0.00";
      body.innerHTML = `<div class="wl-admin-stats"><div class="wl-admin-stat"><span>Tổng lượt nộp bài</span><strong>${atts.length}</strong></div><div class="wl-admin-stat"><span>Tổng tài khoản</span><strong>${adminCache.profiles.length}</strong></div><div class="wl-admin-stat"><span>Điểm trung bình</span><strong>${avg} / 10</strong></div></div><div class="wl-admin-toolbar"><span style="font-size:0.83rem;color:var(--text-secondary)">200 lượt gần nhất</span><button type="button" id="wl-export-csv" class="btn btn-secondary btn-sm">Xuất bảng điểm (.csv)</button></div>${atts.length ? `<table class="wl-admin-tbl"><thead><tr><th>Học sinh</th><th>Đề thi</th><th>Điểm</th><th>Ngày nộp</th></tr></thead><tbody>${atts.map((a) => `<tr><td><b>${App.escapeHtml(a.profiles?.full_name || "Học sinh")}</b><br><span style="font-size:0.76rem;color:var(--text-secondary)">${App.escapeHtml(a.profiles?.email || "")}</span></td><td>${App.escapeHtml(a.exam_title || a.exam_id)}</td><td><b>${Number(a.total_score || 0).toFixed(2)}</b></td><td>${a.submitted_at ? new Date(a.submitted_at).toLocaleString("vi-VN") : ""}</td></tr>`).join("")}</tbody></table>` : "<p>Chưa có lượt nộp bài nào.</p>"}`;
      document.getElementById("wl-export-csv")?.addEventListener("click", () => {
        const rows = [["Hoc sinh", "Email", "De thi", "Diem", "Thoi gian (s)", "Ngay nop"], ...atts.map((a) => [a.profiles?.full_name || "", a.profiles?.email || "", a.exam_title || a.exam_id, a.total_score, a.time_spent_seconds, a.submitted_at])];
        const csv = "\uFEFF" + rows.map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" })); a.download = "bang_diem_webluyenthi.csv"; a.click();
      });
    } else if (adminTab === "users") {
      body.innerHTML = `<table class="wl-admin-tbl"><thead><tr><th>Họ tên</th><th>Email</th><th>Vai trò</th><th>Ngày tham gia</th></tr></thead><tbody>${adminCache.profiles.map((u) => `<tr><td><b>${App.escapeHtml(u.full_name || "")}</b></td><td>${App.escapeHtml(u.email || "")}</td><td>${u.role === "teacher" ? '<span class="wl-role-tag">Giáo viên</span>' : '<span class="wl-role-tag student">Học sinh</span>'}</td><td>${u.created_at ? new Date(u.created_at).toLocaleDateString("vi-VN") : ""}</td></tr>`).join("")}</tbody></table>`;
    } else {
      const reps = adminCache.reports;
      body.innerHTML = reps.length ? `<table class="wl-admin-tbl"><thead><tr><th>Câu hỏi</th><th>Nội dung</th><th>Trạng thái</th><th>Thao tác</th></tr></thead><tbody>${reps.map((r) => `<tr><td><b>${App.escapeHtml(r.question_id)}</b><br><span style="font-size:0.76rem;color:var(--text-secondary)">${App.escapeHtml(r.exam_id)}</span></td><td><b>${App.escapeHtml(r.report_type)}</b><br>${App.escapeHtml(r.note || "")}</td><td>${r.status === "resolved" ? '<span class="wl-status-done">Đã xử lý</span>' : '<span class="wl-status-open">Đang mở</span>'}</td><td>${r.status === "resolved" ? "—" : `<button type="button" class="btn btn-secondary btn-sm wl-resolve-rep" data-id="${App.escapeHtml(r.id)}">Đánh dấu đã sửa</button>`}</td></tr>`).join("")}</tbody></table>` : "<p>Chưa có báo lỗi nào.</p>";
      body.querySelectorAll(".wl-resolve-rep").forEach((btn) => {
        btn.addEventListener("click", () => {
          const rid = btn.getAttribute("data-id");
          getSupabase()?.from("question_reports").update({ status: "resolved" }).eq("id", rid).then(() => {
            const t = adminCache.reports.find((x) => x.id === rid);
            if (t) t.status = "resolved";
            renderAdminBody();
          });
        });
      });
    }
  }

  // Khởi tạo Auth khi DOM + SDK sẵn sàng
  document.addEventListener("DOMContentLoaded", () => {
    const sb = getSupabase();
    if (sb) {
      sb.auth.onAuthStateChange((event, session) => {
        curUser = session ? session.user : null;
        if (!curUser) { curProfile = null; ensureTopButtons(); }
        else { authErr = ""; ensureTopButtons(); fetchUserProfileAndCloudHistory(); }
      });
      sb.auth.getSession().then((res) => {
        const u = res?.data?.session?.user || null;
        if (u) { curUser = u; authErr = ""; ensureTopButtons(); fetchUserProfileAndCloudHistory(); }
        else ensureTopButtons();
      });
    }
    renderHomeEnhancements();
  });

  App.registerHook("afterRenderHome", renderHomeEnhancements);
  App.registerHook("afterRenderExam", onAfterRenderExam);
  App.registerHook("afterSubmitExam", syncAttemptToCloud);
  App.registerHook("afterRenderResult", onAfterRenderResult);
})(window.WebluyenthiApp);


// ================= WEBLUYENTHI v4.3: LEITNER BOX, CLASSROOM LINK, MOBILE DRAWER & TREND CHART =================
(function (App) {
  "use strict";
  const LEITNER_KEY = "toan_thpt_leitner_box_v1";
  const CLASS_KEY = "toan_thpt_student_class_v1";

  function loadLeitner() {
    try { return JSON.parse(localStorage.getItem(LEITNER_KEY) || "{}") || {}; } catch (e) { return {}; }
  }
  function saveLeitner(data) {
    try { localStorage.setItem(LEITNER_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function recordLeitnerFromSubmit(payload) {
    if (!payload || !payload.exam || !payload.gradingResult || !payload.gradingResult.details) return;
    const store = loadLeitner();
    const ex = payload.exam, det = payload.gradingResult.details;
    const allDetails = [...(det.part1 || []), ...(det.part2 || []), ...(det.part3 || [])];
    allDetails.forEach((d) => {
      if (!d || !d.questionId) return;
      const cur = store[d.questionId];
      if (d.status === "correct") {
        if (cur) {
          cur.box = Math.min(3, Number(cur.box || 1) + 1);
          cur.lastReviewedAt = new Date().toISOString();
          if (cur.box >= 3) delete store[d.questionId];
        }
      } else {
        store[d.questionId] = {
          questionId: d.questionId,
          examId: ex.id,
          examTitle: ex.title || ex.id,
          box: 1,
          wrongCount: Number((cur && cur.wrongCount) || 0) + 1,
          lastWrongAt: new Date().toISOString()
        };
      }
    });
    saveLeitner(store);
    updateLeitnerButton();
  }

  function updateLeitnerButton() {
    const topBar = document.querySelector(".top-utility-bar");
    if (!topBar) return;
    const store = loadLeitner();
    const count = Object.keys(store).length;
    let btn = document.getElementById("wl-btn-leitner-v43");
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "wl-btn-leitner-v43";
      btn.className = "wl-pro-btn";
      btn.addEventListener("click", openLeitnerModal);
      const histBtn = document.getElementById("btn-open-history");
      if (histBtn) topBar.insertBefore(btn, histBtn);
      else topBar.appendChild(btn);
    }
    btn.innerHTML = `Ôn câu đã sai <span class="wl-leitner-badge">${count}</span>`;

    // Nút mã lớp cho học sinh
    let clsBtn = document.getElementById("wl-btn-class-code");
    if (!clsBtn) {
      clsBtn = document.createElement("button");
      clsBtn.type = "button";
      clsBtn.id = "wl-btn-class-code";
      clsBtn.className = "wl-class-pill";
      clsBtn.addEventListener("click", () => {
        const cur = localStorage.getItem(CLASS_KEY) || "";
        const next = prompt("Nhập mã lớp học của bạn (VD: 12A1, 11A3 — để trống nếu tự do):", cur);
        if (next === null) return;
        try { localStorage.setItem(CLASS_KEY, next.trim().toUpperCase()); } catch (e) {}
        updateLeitnerButton();
      });
      const authWrap = document.getElementById("wl-auth-wrap");
      if (authWrap) topBar.insertBefore(clsBtn, authWrap);
      else topBar.appendChild(clsBtn);
    }
    const savedClass = localStorage.getItem(CLASS_KEY) || "";
    clsBtn.textContent = savedClass ? `Lớp: ${savedClass}` : "Nhập mã lớp";
  }

  function openLeitnerModal() {
    let bd = document.getElementById("wl-leitner-bd");
    if (!bd) {
      bd = document.createElement("div");
      bd.id = "wl-leitner-bd";
      bd.className = "wl-admin-backdrop hidden";
      bd.innerHTML = `<div class="wl-admin-modal" style="max-width:760px"><div class="wl-admin-head"><div><h2 style="margin:0;font-size:1.1rem">Hộp ôn tập câu đã sai (Leitner Box)</h2><span style="font-size:0.8rem;color:var(--text-secondary)">Lặp lại ngắt quãng các câu từng làm sai — làm đúng 2 lần liên tiếp sẽ tự động tốt nghiệp khỏi hộp</span></div><button type="button" id="wl-l-close" class="btn btn-secondary btn-sm">Đóng</button></div><div id="wl-l-body" class="wl-admin-body"></div></div>`;
      document.body.appendChild(bd);
      document.getElementById("wl-l-close").addEventListener("click", () => bd.classList.add("hidden"));
      bd.addEventListener("click", (e) => { if (e.target === bd) bd.classList.add("hidden"); });
    }
    const store = loadLeitner();
    const items = Object.values(store);
    const b1 = items.filter((x) => Number(x.box || 1) === 1);
    const b2 = items.filter((x) => Number(x.box || 1) === 2);
    const body = document.getElementById("wl-l-body");
    body.innerHTML = `
      <div class="wl-leitner-grid">
        <div class="wl-leitner-card"><strong>Hộp 1 — Cần ôn ngay (${b1.length} câu)</strong><span>Các câu mới làm sai hoặc sai nhiều lần</span></div>
        <div class="wl-leitner-card"><strong>Hộp 2 — Đang củng cố (${b2.length} câu)</strong><span>Đã làm đúng 1 lần, đúng thêm 1 lần nữa là thuộc</span></div>
      </div>
      ${items.length ? `<div style="margin-bottom:14px"><button type="button" id="wl-start-leitner-session" class="btn btn-primary">Luyện lại ngay ${Math.min(15, items.length)} câu trong hộp</button></div>` : `<p style="color:var(--text-secondary)">Chưa có câu sai nào trong hộp. Khi bạn làm đề và nộp bài, các câu chưa đúng sẽ tự động được lưu vào đây để ôn lại.</p>`}
    `;
    document.getElementById("wl-start-leitner-session")?.addEventListener("click", () => {
      bd.classList.add("hidden");
      startLeitnerPractice(items.slice(0, 15));
    });
    bd.classList.remove("hidden");
  }

  function startLeitnerPractice(items) {
    const exams = App.getExams();
    const p1 = [], p2 = [], p3 = [];
    const wanted = new Set(items.map((x) => x.questionId));
    exams.forEach((ex) => {
      (ex.questions?.part1 || []).forEach((q) => { if (wanted.has(q.id)) p1.push(JSON.parse(JSON.stringify(q))); });
      (ex.questions?.part2 || []).forEach((q) => { if (wanted.has(q.id)) p2.push(JSON.parse(JSON.stringify(q))); });
      (ex.questions?.part3 || []).forEach((q) => { if (wanted.has(q.id)) p3.push(JSON.parse(JSON.stringify(q))); });
    });
    const tot = p1.length + p2.length + p3.length;
    if (!tot) { alert("Không tìm thấy dữ liệu câu hỏi tương ứng trong kho hiện tại."); return; }
    const custom = {
      id: "leitner-review-session",
      grade: 12,
      school: "Ôn tập Leitner",
      examType: "Ôn câu sai",
      title: `Ôn tập câu từng làm sai (${tot} câu)`,
      duration: Math.max(10, tot * 2),
      description: "Làm đúng các câu trong hộp để đẩy sang hộp tiếp theo và xóa khỏi danh sách câu sai.",
      scoringConfig: { part1PointPerQuestion: 0.25, part2PointsMap: { 0: 0, 1: 0.25, 2: 0.5, 3: 0.75, 4: 1.0 }, part3PointPerQuestion: 0.5 },
      questions: { part1: p1, part2: p2, part3: p3, part4: [] }
    };
    stopTimer();
    App.state.currentExam = custom;
    App.state.userAnswers = { part1: {}, part2: {}, part3: {}, part4: {}, part4SelfScores: {} };
    App.state.timeLeft = custom.duration * 60;
    App.state.isSubmitted = false;
    App.state.lastGradingResult = null;
    App.switchView("exam");
    renderExamSession(custom);
    startTimer();
  }

  // Nút Copy link giao đề trực tiếp (dành cho Giáo viên / chia sẻ nhóm lớp)
  function attachShareExamLinks() {
    const cards = document.querySelectorAll("#exam-list .exam-card");
    const exams = App.getExams();
    cards.forEach((card) => {
      const btn = card.querySelector(".btn-primary");
      if (!btn || card.querySelector(".wl-share-exam-btn")) return;
      const onclickStr = btn.getAttribute("onclick") || "";
      const m = onclickStr.match(/startExam\('([^']+)'\)/);
      if (!m) return;
      const examId = m[1];
      const shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.className = "wl-share-exam-btn";
      shareBtn.textContent = "Copy link giao đề";
      shareBtn.title = "Sao chép đường link để học sinh bấm vào là mở thẳng đề này ở Chế độ Đi thi";
      shareBtn.addEventListener("click", () => {
        const url = `${window.location.origin}${window.location.pathname}?exam=${encodeURIComponent(examId)}&mode=exam`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(() => {
            shareBtn.textContent = "Đã sao chép link";
            setTimeout(() => { shareBtn.textContent = "Copy link giao đề"; }, 2000);
          });
        } else {
          prompt("Copy đường link giao đề:", url);
        }
      });
      btn.parentNode.appendChild(shareBtn);
    });
  }

  // Hỗ trợ mở thẳng đề từ đường link giao đề (?exam=...&mode=exam)
  function checkDirectExamUrl() {
    try {
      const q = new URLSearchParams(window.location.search);
      const exId = q.get("exam");
      const md = q.get("mode");
      if (md === "exam" || md === "practice") {
        localStorage.setItem("toan_thpt_study_mode_v1", md);
      }
      if (exId && !window.__wl_direct_opened) {
        const found = App.getExams().find((e) => e.id === exId);
        if (found) {
          window.__wl_direct_opened = true;
          App.startExam(exId);
        }
      }
    } catch (e) {}
  }

  // Mobile Bottom Sheet Drawer cho bảng câu hỏi trên màn hình nhỏ
  function ensureMobileFab() {
    let fab = document.getElementById("wl-mobile-fab");
    if (!fab) {
      fab = document.createElement("button");
      fab.type = "button";
      fab.id = "wl-mobile-fab";
      fab.className = "wl-mobile-fab";
      fab.textContent = "Bảng câu hỏi";
      fab.addEventListener("click", () => {
        document.querySelector(".exam-sidebar")?.classList.toggle("wl-drawer-open");
      });
      document.body.appendChild(fab);
    }
  }

  // Biểu đồ xu hướng điểm số SVG trong Modal Lịch sử làm bài
  function injectHistoryTrendChart() {
    const overview = document.getElementById("history-stats-overview");
    if (!overview) return;
    document.getElementById("wl-history-trend-box")?.remove();
    let logs = [];
    try { logs = JSON.parse(localStorage.getItem("toan_thpt_exam_detailed_logs_v1") || "[]") || []; } catch (e) {}
    if (logs.length < 2) return;
    const recent = logs.slice(0, 10).reverse();
    const W = 540, H = 135, pad = 26;
    const pts = recent.map((l, i) => {
      const x = pad + (i * (W - pad * 2)) / Math.max(1, recent.length - 1);
      const y = H - pad - (Math.max(0, Math.min(10, Number(l.totalScore || 0))) / 10) * (H - pad * 2);
      return { x, y, s: Number(l.totalScore || 0).toFixed(1) };
    });
    const path = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
    const dots = pts.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#2563eb"/><text x="${p.x.toFixed(1)}" y="${(p.y - 8).toFixed(1)}" fill="currentColor" font-size="9.5" text-anchor="middle">${p.s}</text>`).join("");
    const box = document.createElement("div");
    box.id = "wl-history-trend-box";
    box.className = "wl-trend-box";
    box.innerHTML = `<div class="wl-trend-title">Xu hướng điểm số (${recent.length} lượt gần nhất)</div><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-height:145px;display:block"><line x1="${pad}" y1="${H - pad}" x2="${W - pad}" y2="${H - pad}" stroke="currentColor" opacity="0.2"/><path d="${path}" fill="none" stroke="#2563eb" stroke-width="2.2"/>${dots}</svg>`;
    overview.parentNode.insertBefore(box, overview.nextSibling);
  }

  document.getElementById("btn-open-history")?.addEventListener("click", () => setTimeout(injectHistoryTrendChart, 40));

  App.registerHook("afterRenderHome", () => {
    document.body.classList.remove("wl-in-exam");
    document.querySelector(".exam-sidebar")?.classList.remove("wl-drawer-open");
    updateLeitnerButton();
    attachShareExamLinks();
    checkDirectExamUrl();
  });
  App.registerHook("afterRenderExam", () => {
    document.body.classList.add("wl-in-exam");
    ensureMobileFab();
  });
  App.registerHook("afterSubmitExam", recordLeitnerFromSubmit);
  App.registerHook("afterRenderResult", () => {
    document.body.classList.remove("wl-in-exam");
    document.querySelector(".exam-sidebar")?.classList.remove("wl-drawer-open");
    updateLeitnerButton();
  });
  document.addEventListener("DOMContentLoaded", () => {
    updateLeitnerButton();
    setTimeout(checkDirectExamUrl, 400);
  });
})(window.WebluyenthiApp);
