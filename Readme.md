# 📝 Personal Notes API

> A RESTful API for creating, reading, updating, and deleting personal notes. Built with Express.js and Node.js following best practices and clean architecture principles.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![REST API](https://img.shields.io/badge/REST-API-FF6B6B?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## ✨ Features

- ✅ **Create Notes** — Add new notes with title, content, tags, and pin status
- ✅ **Read Notes** — Retrieve all notes or a specific note by ID
- ✅ **Update Notes** — Partially update notes with new information
- ✅ **Delete Notes** — Remove notes permanently
- ✅ **Filter & Search** — Filter by tags, pinned status, or search by title/content
- ✅ **Pin Toggle** — Quickly toggle the pinned status of any note
- ✅ **Input Validation** — Server-side validation using Joi schemas
- ✅ **Centralized Error Handling** — Consistent error responses across all endpoints
- ✅ **Clean Architecture** — Separation of concerns with MVC pattern
- ✅ **In-Memory Storage** — Fast, lightweight data persistence during runtime

---

## 🚀 Tech Stack

| Technology | Purpose |
|-----------|---------|
| **Node.js** | JavaScript runtime |
| **Express.js** | Web framework for routing and middleware |
| **Joi** | Schema validation library |
| **dotenv** | Environment variable management |
| **ES6+** | Modern JavaScript features |

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** v14.0.0 or higher
- **npm** v6.0.0 or higher
- **Git** (optional, for cloning)
- **Postman** or similar API client (for testing)

Check your versions:
```bash
node --version
npm --version
```

---

## ⚙️ Installation & Setup

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/notes-api.git
cd notes-api
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- `express` — Web server framework
- `joi` — Input validation
- `dotenv` — Environment configuration

### Step 3: Configure Environment Variables

Create a `.env` file in the project root:
```bash
cp .env.example .env
```

Edit `.env` and set your port (default is 3000):
```
PORT=3000
```

### Step 4: Start the Server

**Development mode:**
```bash
npm start
# or
node src/index.js
```

**With auto-restart (optional, requires nodemon):**
```bash
npm install --save-dev nodemon
npm run dev
```

You should see:
```
Server is running on port: 3000
```

---

## 📁 Project Structure

```
notes-api/
├── src/
│   ├── controllers/
│   │   └── notes.controller.js       # Request handling logic
│   ├── services/
│   │   └── notes.service.js          # Business logic
│   ├── routes/
│   │   └── notes.routes.js           # API route definitions
│   ├── middlewares/
│   │   ├── errorHandler.js           # Centralized error handling
│   │   └── validate.js               # Request validation middleware
│   ├── validations/
│   │   └── notes.validation.js       # Joi validation schemas
│   ├── data/
│   │   └── notes.data.js             # In-memory data store
│   ├── utils/
│   │   └── AppError.js               # Custom error class
│   └── index.js                      # Application entry point
├── postman/
│   └── Notes_API.postman_collection.json  # Postman collection
├── .env                              # Environment variables (not committed)
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore rules
├── package.json                      # Project metadata
└── README.md                         # This file
```

### Architecture Overview

```
Request
  ↓
Route (notes.routes.js)
  ↓
Validation Middleware (validate.js)
  ↓
Controller (notes.controller.js)
  ↓
Service Layer (notes.service.js)
  ↓
Data Layer (notes.data.js)
  ↓
Response / Error Handler (errorHandler.js)
```

---

## 🔌 API Endpoints

All endpoints return responses in this format:

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message"
}
```

---

### 1️⃣ GET /api/notes — Retrieve All Notes

Get all notes with optional filtering.

**Method:** `GET`  
**URL:** `http://localhost:3000/api/notes`  
**Status:** `200 OK`

**Query Parameters (all optional):**

| Parameter | Type | Description | Example |
|-----------|------|-------------|---------|
| `tag` | string | Filter by tag | `?tag=work` |
| `pinned` | boolean | Filter by pinned status | `?pinned=true` |
| `search` | string | Search in title or content | `?search=meeting` |

**Examples:**

```bash
# Get all notes
GET http://localhost:3000/api/notes

# Filter by tag
GET http://localhost:3000/api/notes?tag=work

# Filter by pinned status
GET http://localhost:3000/api/notes?pinned=true

# Search by keyword
GET http://localhost:3000/api/notes?search=meeting

# Combine filters
GET http://localhost:3000/api/notes?tag=work&pinned=true&search=project
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "title": "My first note",
      "content": "Testing the API",
      "tags": ["work", "urgent"],
      "pinned": false,
      "createdAt": "2026-06-13T05:08:07.631Z",
      "updatedAt": "2026-06-13T05:08:07.631Z"
    },
    {
      "id": 2,
      "title": "Meeting notes",
      "content": "Discuss project timeline",
      "tags": ["work", "meeting"],
      "pinned": true,
      "createdAt": "2026-06-13T05:13:37.155Z",
      "updatedAt": "2026-06-13T05:13:37.155Z"
    }
  ]
}
```

---

### 2️⃣ GET /api/notes/:id — Retrieve a Specific Note

Get a single note by its ID.

**Method:** `GET`  
**URL:** `http://localhost:3000/api/notes/1`  
**Status:** `200 OK` | `404 Not Found`

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Note ID |

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "My first note",
    "content": "Testing the API",
    "tags": ["work", "urgent"],
    "pinned": false,
    "createdAt": "2026-06-13T05:08:07.631Z",
    "updatedAt": "2026-06-13T05:08:07.631Z"
  }
}
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "Note with id 999 not found"
}
```

---

### 3️⃣ POST /api/notes — Create a New Note

Create a new note with the provided data.

**Method:** `POST`  
**URL:** `http://localhost:3000/api/notes`  
**Status:** `201 Created` | `400 Bad Request`

**Content-Type:** `application/json`

**Request Body:**

| Field | Type | Required | Constraints | Default |
|-------|------|----------|-------------|---------|
| `title` | string | ✅ Yes | Min 1, Max 100 chars | — |
| `content` | string | ✅ Yes | Min 1 character | — |
| `tags` | array | ❌ No | Array of strings | `[]` |
| `pinned` | boolean | ❌ No | true or false | `false` |

**Example Request:**
```bash
POST http://localhost:3000/api/notes
Content-Type: application/json

{
  "title": "Project Planning",
  "content": "Need to finalize the project scope and timeline",
  "tags": ["work", "planning"],
  "pinned": true
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "id": 3,
    "title": "Project Planning",
    "content": "Need to finalize the project scope and timeline",
    "tags": ["work", "planning"],
    "pinned": true,
    "createdAt": "2026-06-13T10:30:00.000Z",
    "updatedAt": "2026-06-13T10:30:00.000Z"
  }
}
```

**Validation Errors:**
```json
{
  "success": false,
  "error": "\"title\" is required"
}
```

---

### 4️⃣ PATCH /api/notes/:id — Update a Note

Partially update an existing note. Only send the fields you want to change.

**Method:** `PATCH`  
**URL:** `http://localhost:3000/api/notes/1`  
**Status:** `200 OK` | `400 Bad Request` | `404 Not Found`

**Content-Type:** `application/json`

**Request Body (all optional, but at least one required):**

```json
{
  "title": "Updated title",
  "content": "Updated content",
  "tags": ["updated", "tags"],
  "pinned": false
}
```

**Important:** The `updatedAt` timestamp is automatically set by the server. You cannot modify it.

**Example Request:**
```bash
PATCH http://localhost:3000/api/notes/1
Content-Type: application/json

{
  "title": "Updated First Note",
  "tags": ["work", "urgent", "important"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "Updated First Note",
    "content": "Testing the API",
    "tags": ["work", "urgent", "important"],
    "pinned": false,
    "createdAt": "2026-06-13T05:08:07.631Z",
    "updatedAt": "2026-06-13T10:35:22.142Z"
  }
}
```

**Empty Body Error:**
```json
{
  "success": false,
  "error": "\"value\" must contain at least 1 key"
}
```

---

### 5️⃣ DELETE /api/notes/:id — Delete a Note

Delete a note permanently.

**Method:** `DELETE`  
**URL:** `http://localhost:3000/api/notes/1`  
**Status:** `204 No Content` | `404 Not Found`

**Example Request:**
```bash
DELETE http://localhost:3000/api/notes/1
```

**Response (Success):**
```
HTTP/1.1 204 No Content
(No response body)
```

**Response (Not Found):**
```json
{
  "success": false,
  "error": "Note with id 999 not found"
}
```

---

### 6️⃣ PATCH /api/notes/:id/pin — Toggle Pin Status

Toggle the pinned status of a note. If pinned, unpin it. If unpinned, pin it.

**Method:** `PATCH`  
**URL:** `http://localhost:3000/api/notes/1/pin`  
**Status:** `200 OK` | `404 Not Found`

**Example Request:**
```bash
PATCH http://localhost:3000/api/notes/1/pin
```

**Response (Currently unpinned, will be pinned):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "My first note",
    "content": "Testing the API",
    "tags": ["work", "urgent"],
    "pinned": true,
    "createdAt": "2026-06-13T05:08:07.631Z",
    "updatedAt": "2026-06-13T10:40:15.500Z"
  }
}
```

**Call again to unpin:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "title": "My first note",
    "content": "Testing the API",
    "tags": ["work", "urgent"],
    "pinned": false,
    "createdAt": "2026-06-13T05:08:07.631Z",
    "updatedAt": "2026-06-13T10:41:30.200Z"
  }
}
```

---

## 🧪 Testing with Postman

### Import the Collection

1. Open Postman
2. Click **Import** (top-left)
3. Select **Upload Files**
4. Choose `postman/Notes_API.postman_collection.json`
5. Click **Import**

### Organize Your Requests

The collection is organized into folders:

- **CRUD Operations** — Create, Read, Update, Delete
- **Filtering & Search** — Test various filter combinations
- **Pin Operations** — Toggle pin status
- **Error Cases** — Test 400 and 404 responses

### Run Tests

1. Select a request from the collection
2. Click **Send**
3. Review the response in the **Body** tab
4. Check the **Status** code (top-right)

---

## 📊 Data Model

Each note contains the following fields:

```javascript
{
  id: Number,              // Auto-generated by server
  title: String,           // 1-100 characters
  content: String,         // At least 1 character
  tags: String[],          // Array of tag strings
  pinned: Boolean,         // true or false
  createdAt: ISO8601,      // Set by server at creation
  updatedAt: ISO8601       // Updated by server on every change
}
```

### Field Details

| Field | Type | Generated | Mutable | Description |
|-------|------|-----------|---------|-------------|
| `id` | Number | Server | ❌ No | Unique identifier, auto-incremented |
| `title` | String | Client | ✅ Yes | Note title, 1-100 characters |
| `content` | String | Client | ✅ Yes | Note body, min 1 character |
| `tags` | Array | Client | ✅ Yes | Labels/categories, defaults to [] |
| `pinned` | Boolean | Client | ✅ Yes | Bookmarked status, defaults to false |
| `createdAt` | ISO8601 | Server | ❌ No | Creation timestamp, never changes |
| `updatedAt` | ISO8601 | Server | ❌ No | Last modified timestamp, auto-updated |

---

## 🔍 Common Use Cases

### Create a note with all fields
```bash
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Meeting Notes",
    "content": "Discussed Q3 roadmap",
    "tags": ["work", "meetings"],
    "pinned": true
  }'
```

### Filter by tag
```bash
curl http://localhost:3000/api/notes?tag=work
```

### Search for keyword
```bash
curl http://localhost:3000/api/notes?search=meeting
```

### Get only pinned notes
```bash
curl http://localhost:3000/api/notes?pinned=true
```

### Update only the title
```bash
curl -X PATCH http://localhost:3000/api/notes/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "New Title"}'
```

### Toggle pin status
```bash
curl -X PATCH http://localhost:3000/api/notes/1/pin
```

---

## ⚠️ Error Handling

The API returns consistent error responses. Always check the `success` field.

### HTTP Status Codes

| Status | Meaning | Example |
|--------|---------|---------|
| 200 | Success | GET, PATCH operations |
| 201 | Created | POST creates a new note |
| 204 | No Content | DELETE successful |
| 400 | Bad Request | Validation failure, empty PATCH body |
| 404 | Not Found | Note ID doesn't exist |
| 500 | Server Error | Unexpected error |

### Error Response Format

```json
{
  "success": false,
  "error": "Descriptive error message"
}
```

### Common Errors

**Missing required field:**
```json
{
  "success": false,
  "error": "\"title\" is required"
}
```

**Invalid field type:**
```json
{
  "success": false,
  "error": "\"pinned\" must be a boolean"
}
```

**Field exceeds max length:**
```json
{
  "success": false,
  "error": "\"title\" length must be less than or equal to 100 characters"
}
```

**Note not found:**
```json
{
  "success": false,
  "error": "Note with id 999 not found"
}
```

**Empty PATCH body:**
```json
{
  "success": false,
  "error": "\"value\" must contain at least 1 key"
}
```

---

## 🏗️ Architecture & Design Patterns

### Separation of Concerns

This project follows the **MVC (Model-View-Controller)** pattern with clear layer separation:

- **Routes** — HTTP mapping only
- **Controllers** — Request/response handling
- **Services** — Business logic
- **Data Layer** — Data storage and retrieval
- **Middlewares** — Cross-cutting concerns

### Why This Matters

✅ **Testability** — Each layer can be tested independently  
✅ **Maintainability** — Changes to one layer don't affect others  
✅ **Scalability** — Easy to add database or authentication later  
✅ **Readability** — Clear responsibility for each file  

### Error Flow

```
Service throws AppError
       ↓
Controller catches in try/catch
       ↓
Calls next(error)
       ↓
Error Handler middleware processes
       ↓
Consistent response to client
```

---

## 🔒 Input Validation

All requests are validated using **Joi** before reaching the service layer:

- Invalid data is rejected at the middleware level
- Type checking — Strings must be strings, booleans must be booleans
- Length constraints — Titles max 100 chars, content min 1 char
- Array validation — Tags must be an array of strings
- Unknown fields are silently stripped

---

## 🚦 What This Project Demonstrates

- ✅ Clean code architecture and best practices
- ✅ Proper REST API design and naming conventions
- ✅ Comprehensive input validation
- ✅ Centralized, consistent error handling
- ✅ Meaningful Git commits and documentation
- ✅ Professional project structure
- ✅ Self-testing via Postman

---

## 📈 Future Enhancements

Potential improvements for production:

- [ ] Add MongoDB/PostgreSQL database integration
- [ ] Implement user authentication (JWT)
- [ ] Add rate limiting
- [ ] Implement pagination for large datasets
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Unit and integration tests with Jest
- [ ] Docker containerization
- [ ] CI/CD pipeline (GitHub Actions)
- [ ] Cache layer (Redis)
- [ ] Request logging and monitoring

---

## 🤝 Contributing

This is a learning project. Feel free to fork, modify, and use it as a reference.

---

## 📄 License

This project is licensed under the MIT License — see the LICENSE file for details.

---

## 👨‍💻 Author

Created as a backend learning project demonstrating professional Node.js/Express API development.

---

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Change PORT in .env
PORT=3001

# Or kill the process
lsof -ti:3000 | xargs kill -9
```

### Dependencies Not Installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Module Not Found Errors
Ensure all imports use the correct relative paths:
```javascript
// Correct
const notes = require('../data/notes.data');

// Incorrect
const notes = require('./notes.data');
```

---

## 📞 Support

If you encounter issues:
1. Check the error message carefully
2. Verify your `.env` file exists and has `PORT=3000`
3. Ensure Node.js and npm are properly installed
4. Try restarting the server
5. Check that port 3000 is not already in use

---

## 🎯 Summary

This API provides a complete, production-grade foundation for note management with:
- Clean architecture
- Proper validation
- Error handling
- REST conventions
- Testable code structure

Perfect for interviews, portfolios, or as a starting point for larger projects! 🚀

---

**Happy Coding! 💻**