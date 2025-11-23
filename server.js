const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());

const DATA_FILE = "./urls.json";

// Read URLs file
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

// Write URLs file
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Generate simple short code
function generateCode() {
  return Math.random().toString(36).substring(2, 7); // 5 characters
}

// POST: Create short URL
app.post("/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: "URL is required" });

  const data = readData();
  const code = generateCode();

  data[code] = url;
  writeData(data);

  res.json({
    shortUrl: `http://localhost:3000/${code}`,
    code,
    originalUrl: url
  });
});

// GET: Redirect to original URL
app.get("/:code", (req, res) => {
  const code = req.params.code;
  const data = readData();

  if (!data[code]) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.redirect(data[code]);
});

// Start server
app.listen(3000, () => {
  console.log("URL Shortener running on http://localhost:3000");
});
