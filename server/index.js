const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json({ limit: "5mb" }));

// ── Paths ──
const DATA_DIR = path.join(__dirname, "..", "data");
const LOGINS_FILE = path.join(DATA_DIR, "logins.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

// Create default logins.json if not exists
if (!fs.existsSync(LOGINS_FILE)) {
  const defaultLogins = {
    users: [
      { username: "shivansh", password: "changeme123", displayName: "Shivansh" },
      { username: "divansh", password: "changeme456", displayName: "Divansh" }
    ]
  };
  fs.writeFileSync(LOGINS_FILE, JSON.stringify(defaultLogins, null, 2));
  console.log("Created default logins.json — CHANGE PASSWORDS BEFORE DEPLOYING!");
}

// ── Helper: Read logins ──
function getLogins() {
  return JSON.parse(fs.readFileSync(LOGINS_FILE, "utf-8"));
}

// ── Helper: Progress file path for a user ──
function progressPath(username) {
  // Sanitize username to prevent path traversal
  const safe = username.replace(/[^a-zA-Z0-9_-]/g, "");
  return path.join(DATA_DIR, `${safe}_progress.json`);
}

// ══════════════════════════════════════════
// POST /api/login
// Body: { username, password }
// Returns: { success, displayName, hasProgress }
// ══════════════════════════════════════════
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ success: false, error: "Username and password required" });
  }

  const { users } = getLogins();
  const user = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase() && u.password === password
  );

  if (!user) {
    return res.status(401).json({ success: false, error: "Invalid credentials" });
  }

  // Check if progress file exists
  const pPath = progressPath(user.username);
  const hasProgress = fs.existsSync(pPath);

  // If no progress file, create an empty one
  if (!hasProgress) {
    const initial = {
      username: user.username,
      displayName: user.displayName,
      createdAt: new Date().toISOString(),
      lastSaved: new Date().toISOString(),
      progress: {},
    };
    fs.writeFileSync(pPath, JSON.stringify(initial, null, 2));
    console.log(`Created progress file for ${user.username}`);
  }

  res.json({
    success: true,
    username: user.username,
    displayName: user.displayName,
    hasProgress,
  });
});

// ══════════════════════════════════════════
// GET /api/progress/:username
// Returns the user's progress data
// ══════════════════════════════════════════
app.get("/api/progress/:username", (req, res) => {
  const { username } = req.params;
  const pPath = progressPath(username);

  if (!fs.existsSync(pPath)) {
    return res.status(404).json({ error: "No progress found" });
  }

  const data = JSON.parse(fs.readFileSync(pPath, "utf-8"));
  res.json(data);
});

// ══════════════════════════════════════════
// POST /api/progress/:username
// Body: { progress } — the checked items map
// Saves progress to {username}_progress.json
// ══════════════════════════════════════════
app.post("/api/progress/:username", (req, res) => {
  const { username } = req.params;
  const { progress } = req.body;

  if (!progress || typeof progress !== "object") {
    return res.status(400).json({ error: "Invalid progress data" });
  }

  const pPath = progressPath(username);

  // Read existing or create new
  let existing = {};
  if (fs.existsSync(pPath)) {
    existing = JSON.parse(fs.readFileSync(pPath, "utf-8"));
  }

  const updated = {
    ...existing,
    username,
    lastSaved: new Date().toISOString(),
    progress,
  };

  fs.writeFileSync(pPath, JSON.stringify(updated, null, 2));
  res.json({ success: true, lastSaved: updated.lastSaved });
});

// ══════════════════════════════════════════
// POST /api/import/:username
// Body: full JSON (from export or another user)
// Overwrites current user's progress
// ══════════════════════════════════════════
app.post("/api/import/:username", (req, res) => {
  const { username } = req.params;
  const importData = req.body;

  if (!importData || !importData.progress) {
    return res.status(400).json({ error: "Invalid import data — must contain 'progress' field" });
  }

  const pPath = progressPath(username);
  const updated = {
    username,
    displayName: importData.displayName || username,
    createdAt: importData.createdAt || new Date().toISOString(),
    lastSaved: new Date().toISOString(),
    importedFrom: importData.username || "unknown",
    importedAt: new Date().toISOString(),
    progress: importData.progress,
  };

  fs.writeFileSync(pPath, JSON.stringify(updated, null, 2));
  res.json({ success: true, lastSaved: updated.lastSaved });
});

// ══════════════════════════════════════════
// DELETE /api/progress/:username
// Resets user progress (empties the file)
// ══════════════════════════════════════════
app.delete("/api/progress/:username", (req, res) => {
  const { username } = req.params;
  const pPath = progressPath(username);

  const reset = {
    username,
    createdAt: new Date().toISOString(),
    lastSaved: new Date().toISOString(),
    progress: {},
  };

  fs.writeFileSync(pPath, JSON.stringify(reset, null, 2));
  res.json({ success: true });
});

// ══════════════════════════════════════════
// GET /api/export/:username
// Returns the raw progress file for download
// ══════════════════════════════════════════
app.get("/api/export/:username", (req, res) => {
  const { username } = req.params;
  const pPath = progressPath(username);

  if (!fs.existsSync(pPath)) {
    return res.status(404).json({ error: "No progress found" });
  }

  const data = fs.readFileSync(pPath, "utf-8");
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Content-Disposition", `attachment; filename="${username}_progress.json"`);
  res.send(data);
});

// ── Serve React build in production ──
const clientBuild = path.join(__dirname, "..", "client", "build");
if (fs.existsSync(clientBuild)) {
  app.use(express.static(clientBuild));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientBuild, "index.html"));
  });
}

// ── Start ──
const PORT = process.env.PORT || 4000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`\n✅ Roadmap Tracker API running on port ${PORT}`);
  console.log(`   Data directory: ${DATA_DIR}`);
  console.log(`   Logins file:    ${LOGINS_FILE}\n`);
});
