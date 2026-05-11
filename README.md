# 🔗 URL Shortener API

A lightweight RESTful API built with **Node.js** and **Express.js** that shortens long URLs and redirects users via unique short codes. Simple, fast, and file-based — no database required.

---

## 📌 Features

- Generate short codes for any long URL
- Redirect users from short URL to original URL
- Persistent storage using a local JSON file
- Lightweight with no external database dependency
- Clean REST API design

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework / routing |
| File System (fs) | JSON-based URL persistence |

---

## 📁 Project Structure

```
url-shortener-api/
├── index.js        # Main server file
├── urls.json       # Persistent URL storage
├── package.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or above)
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/bhoomi-wadhwani/url-checker-api.git

# Navigate to project directory
cd url-checker-api

# Install dependencies
npm install
```

### Run the Server

```bash
node index.js
```

Server runs at: `http://localhost:3000`

---

## 📡 API Endpoints

### 1. Shorten a URL

**POST** `/shorten`

**Request Body:**
```json
{
  "url": "https://www.example.com/very/long/url/here"
}
```

**Response:**
```json
{
  "shortUrl": "http://localhost:3000/ab3f9",
  "code": "ab3f9",
  "originalUrl": "https://www.example.com/very/long/url/here"
}
```

---

### 2. Redirect to Original URL

**GET** `/:code`

Automatically redirects the browser to the original URL associated with the short code.

**Example:**
```
GET http://localhost:3000/ab3f9
→ Redirects to https://www.example.com/very/long/url/here
```

**Error Response (code not found):**
```json
{
  "error": "Short URL not found"
}
```

---

## 💾 How Storage Works

All shortened URLs are stored in `urls.json` as a simple key-value map:

```json
{
  "ab3f9": "https://www.example.com/very/long/url/here",
  "x72kp": "https://www.another-example.com"
}
```

This file is auto-created and updated on every new URL shortening request.

---

## 📌 Example Usage (with curl)

```bash
# Shorten a URL
curl -X POST http://localhost:3000/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.google.com"}'

# Visit the short URL in browser
http://localhost:3000/<code>
```

---

## 🔮 Future Improvements

- [ ] Add a frontend UI for easy URL shortening
- [ ] Add custom alias support (e.g. `/my-link`)
- [ ] Add click tracking / analytics
- [ ] Integrate a real database (MongoDB / MySQL)
- [ ] Add URL expiration feature
- [ ] Deploy to cloud (Render / Railway / Vercel)

---

## 👩‍💻 Author

**Bhoomi Wadhwani**  
BSc.IT Student | KC College, Bombay  
[GitHub](https://github.com/bhoomi-wadhwani) | [LinkedIn](https://www.linkedin.com/in/bhoomi-wadhwani-85789728b/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
