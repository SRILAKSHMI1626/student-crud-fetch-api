# Student CRUD Fetch API

A practice project demonstrating **CRUD operations** (`GET`, `POST`, `PATCH`, `PUT`, `DELETE`) on student records using the JavaScript **`fetch()`** API and **`json-server`** as a local REST API.

---

## Project Structure

* `db.json` — Mock database containing the `student` array (`id`, `name`, `email`).
* `index.html` — HTML page that loads `script.js` and runs in the browser.
* `script.js` — JavaScript file containing `fetch()` requests for `GET`, `POST`, `PATCH`, `PUT`, and `DELETE`.

---

## How We Built & Tested This Project

1. **Created Mock Data (`db.json`):** Added student records (`id`, `name`, `email`) under the `"student"` array.
2. **Started JSON Server:** Ran `json-server` on port `3000` so `/student` acts as a REST endpoint (`http://localhost:3000/student`).
3. **Tested `GET`:** Fetched all student records using `fetch(URL, { method: "GET" })` and parsed JSON with `.then(res => res.json())`.
4. **Tested `POST`:** Added a new student record by passing `Content-Type: application/json` in `headers` and `JSON.stringify({ id, name, email })` in `body`.
5. **Tested `PATCH` (Partial Update):**
   * Used a specific record ID in the URL (`http://localhost:3000/student/1`).
   * Fixed `"methods"` typo to `"method": "PATCH"`.
   * Sent only the field to update (e.g., `name`) in `body`.
6. **Tested `PUT` (Full Replacement):** Sent a `PUT` request to `/student/<id>` with the complete object (`id`, `name`, `email`) to replace an existing record.
7. **Tested `DELETE`:** Sent a `DELETE` request to `/student/<id>` to remove a specific student record from `db.json`.
8. **Prevented Accidental Duplicate / Repeated Calls During Live Reload:** Commented (`//`) active `POST` / `PATCH` / `PUT` / `DELETE` blocks after testing so Live Server reloads would not re-run mutations unintentionally.
9. **Pushed to GitHub:** Initialized Git, committed `db.json`, `index.html`, and `script.js`, synced with the remote repository, and pushed to `main`.

---

## How to Run & Test Step-by-Step

### Step 1: Start JSON Server
Open a terminal in the project folder and start `json-server`:

```bash
npx json-server --watch db.json --port 3000
