const GOOGLE_SHEET_ID = "1axIRRFYm_CP2mTeHewP-jrt2y_Ry3G_yOubBDBwLZAc";
const SHEET_CACHE_KEY = "toan_thpt_sheet_exams_cache_v1";
const APPCODE_CACHE_KEY = "toan_thpt_appcode_patches_v1";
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
  if (btnMain) btnMain.textContent = next === "dark" ? "☀️ Chế độ Sáng" : "🌙 Chế độ Tối";
  if (btnSticky) btnSticky.textContent = next === "dark" ? "☀️ Sáng" : "🌙 Tối";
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
  hydrateCachedAppCode();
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
  if (label) label.textContent = text;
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

async function syncExamsFromGoogleSheet(isManual = false) {
  if (!GOOGLE_SHEET_ID) return;
  if (isManual) {
    setSheetSyncStatus("☁️ Đang đồng bộ Đề & AppCode từ Google Sheets...");
  }
  try {
    const [examsTable, questionsTable, appCodeTable] = await Promise.all([
      loadGvizSheetJsonp("Exams"),
      loadGvizSheetJsonp("Questions"),
      loadGvizSheetJsonp("AppCode").catch(() => null)
    ]);
    const examRows = gvizTableToObjects(examsTable);
    const questionRows = gvizTableToObjects(questionsTable);
    const builtExams = buildExamsFromSheetTables(examRows, questionRows);

    mergeSheetExamsIntoData(builtExams);
    try {
      localStorage.setItem(SHEET_CACHE_KEY, JSON.stringify(builtExams));
    } catch (e) {}

    let patchInfo = { activeCount: 0, latestVersion: "" };
    if (appCodeTable) {
      const patchRows = gvizTableToObjects(appCodeTable);
      patchInfo = applyAppCodePatches(patchRows);
      try {
        localStorage.setItem(APPCODE_CACHE_KEY, JSON.stringify(patchRows));
      } catch (e) {}
    }

    const totalNow = typeof EXAMS_DATA !== "undefined" ? EXAMS_DATA.length : builtExams.length;
    const patchBadge =
      patchInfo.activeCount > 0
        ? ` • ⚡ AppCode ${patchInfo.latestVersion || ("+" + patchInfo.activeCount)}`
        : "";
    setSheetSyncStatus(`☁️ Đã đồng bộ Sheets (${totalNow} đề${patchBadge})`, "synced");
    if (appState.currentView === "home") {
      renderExamList();
    }
  } catch (err) {
    setSheetSyncStatus("☁️ Chế độ offline (bật Chia sẻ công khai trên Sheet để tự cập nhật)", "offline");
  }
}


// ================= HỆ THỐNG TỰ CẬP NHẬT CODE QUA GOOGLE SHEETS (TAB APPCODE) =================
const __wlHooks = {
  afterRenderHome: [],
  afterRenderExam: [],
  afterRenderResult: [],
  afterSubmitExam: []
};
const __appliedAppCodeHashes = new Map();

window.WebluyenthiApp = {
  version: "3.1-shell",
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

function simpleCodeHash(str) {
  let h = 0;
  const s = String(str || "");
  for (let i = 0; i < s.length; i += 1) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return String(h);
}

function isPatchEnabled(val) {
  if (val === true || val === 1) return true;
  const s = String(val || "").trim().toUpperCase();
  return s === "TRUE" || s === "1" || s === "YES" || s === "ON";
}

function applyAppCodePatches(patchRows) {
  if (!Array.isArray(patchRows)) return { activeCount: 0, latestVersion: "" };
  let activeCount = 0;
  let latestVersion = "";

  patchRows.forEach((row) => {
    const patchId = String(row.patchId || "").trim();
    const type = String(row.type || "").trim().toLowerCase();
    const code = String(row.code || "").trim();
    const version = String(row.version || "").trim();
    if (!patchId || !code || !isPatchEnabled(row.enabled)) return;

    activeCount += 1;
    if (version) latestVersion = version;

    const hash = simpleCodeHash(type + "|" + code);
    if (__appliedAppCodeHashes.get(patchId) === hash) {
      return; // Đã nạp đúng phiên bản bản vá này rồi
    }

    try {
      if (type === "css") {
        let styleEl = document.getElementById("wl-appcode-" + patchId);
        if (!styleEl) {
          styleEl = document.createElement("style");
          styleEl.id = "wl-appcode-" + patchId;
          document.head.appendChild(styleEl);
        }
        styleEl.textContent = code;
        __appliedAppCodeHashes.set(patchId, hash);
      } else if (type === "js") {
        const runner = new Function("App", code);
        runner(window.WebluyenthiApp);
        __appliedAppCodeHashes.set(patchId, hash);
      }
    } catch (err) {
      console.error("[AppCode Patch Error]", patchId, err);
    }
  });

  return { activeCount, latestVersion };
}

function hydrateCachedAppCode() {
  try {
    const raw = localStorage.getItem(APPCODE_CACHE_KEY);
    if (!raw) return;
    const cached = JSON.parse(raw);
    if (Array.isArray(cached) && cached.length > 0) {
      applyAppCodePatches(cached);
    }
  } catch (err) {}
}
