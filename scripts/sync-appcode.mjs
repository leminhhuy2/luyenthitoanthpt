// Tự động đồng bộ bản vá CSS/JS (từ v4.2 trở lên) từ Google Sheet AppCode về file tĩnh trên GitHub
// Chạy bởi GitHub Actions (.github/workflows/auto-sync.yml)
import fs from "node:fs";
import { execSync } from "node:child_process";

const SHEET_ID = "1axIRRFYm_CP2mTeHewP-jrt2y_Ry3G_yOubBDBwLZAc";
const SHEET_NAME = "AppCode";
const MIN_VERSION = 4.2;

const URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(SHEET_NAME)}&headers=1`;

function parseVersion(v) {
  const m = String(v || "").match(/(\d+(?:\.\d+)?)/);
  return m ? parseFloat(m[1]) : 0;
}

function isEnabled(val) {
  if (val === true) return true;
  const s = String(val ?? "").trim().toUpperCase();
  return s === "TRUE" || s === "1" || s === "YES";
}

function parseGvizJson(rawText) {
  const start = rawText.indexOf("{");
  const end = rawText.lastIndexOf("}");
  if (start === -1 || end === -1) {
    throw new Error("Không phân tích được phản hồi JSON từ Google Sheets.");
  }
  return JSON.parse(rawText.slice(start, end + 1));
}

async function main() {
  console.log(`Đang tải tab ${SHEET_NAME} từ Google Sheets...`);
  const res = await fetch(URL, { headers: { "User-Agent": "Webluyenthi-AutoSync/1.0" } });
  if (!res.ok) throw new Error(`HTTP ${res.status} khi tải Google Sheets`);
  const text = await res.text();
  const data = parseGvizJson(text);

  const cols = (data.table?.cols || []).map((c) => String(c.label || "").trim().toLowerCase());
  const idx = {
    patchId: cols.indexOf("patchid"),
    version: cols.indexOf("version"),
    enabled: cols.indexOf("enabled"),
    type: cols.indexOf("type"),
    description: cols.indexOf("description"),
    code: cols.indexOf("code"),
  };

  if (idx.patchId === -1 || idx.code === -1) {
    throw new Error("Không tìm thấy đủ cột patchId/code trong tab AppCode.");
  }

  const rows = data.table?.rows || [];
  const cssParts = [];
  const jsParts = [];
  const applied = [];

  for (const row of rows) {
    const cells = row.c || [];
    const get = (i) => (i >= 0 && cells[i] ? (cells[i].v ?? "") : "");

    const patchId = String(get(idx.patchId)).trim();
    const versionStr = String(get(idx.version)).trim();
    const enabled = isEnabled(get(idx.enabled));
    const type = String(get(idx.type)).trim().toLowerCase();
    const description = String(get(idx.description)).trim();
    const code = String(get(idx.code)).trim();

    if (!patchId || !code || !enabled) continue;
    if (parseVersion(versionStr) < MIN_VERSION) continue;

    if (type === "css") {
      cssParts.push(`/* === ${patchId} (${versionStr}) — ${description} === */\n${code}`);
      applied.push(`${patchId} (${versionStr}, css)`);
    } else if (type === "js") {
      jsParts.push(
        `/* === ${patchId} (${versionStr}) — ${description} === */\n` +
        `try {\n${code}\n} catch (wlErr) { console.warn("[Webluyenthi Patch Error: ${patchId}]", wlErr); }`
      );
      applied.push(`${patchId} (${versionStr}, js)`);
    }
  }

  const banner = `/* Auto-synced from Google Sheets (AppCode >= v${MIN_VERSION}) — ${applied.length} patches */\n`;
  const nextCss = banner + cssParts.join("\n\n") + "\n";
  const nextJs = banner + jsParts.join("\n\n") + "\n";

  // Kiểm tra cú pháp JS trước khi ghi đè file chính
  const tmpJs = ".patches.tmp.js";
  fs.writeFileSync(tmpJs, nextJs, "utf8");
  try {
    execSync(`node --check ${tmpJs}`, { stdio: "inherit" });
  } finally {
    if (fs.existsSync(tmpJs)) fs.unlinkSync(tmpJs);
  }

  fs.writeFileSync("patches.css", nextCss, "utf8");
  fs.writeFileSync("patches.js", nextJs, "utf8");
  console.log(`Đã đồng bộ thành công ${applied.length} bản vá:\n - ` + applied.join("\n - "));
}

main().catch((err) => {
  console.error("Lỗi đồng bộ AppCode:", err);
  process.exit(1);
});
