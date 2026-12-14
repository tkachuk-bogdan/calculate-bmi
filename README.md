# Assignment 1: BMI Calculator with Routing in Node.js

**Student:** Bogdan Tkachuk  
**Group:** SE-2511

## Objective
Build a simple BMI (Body Mass Index) calculator web service using Node.js and Express that accepts user weight (kg) and height (m) via HTTP `POST`, validates input on both client and server sides, calculates BMI, and displays the categorized result with color-coded visual feedback.

## Project Structure
- `server.js` — Express server setup, middleware configuration (`express.urlencoded`, `express.static`), and routes (`GET /`, `POST /calculate-bmi`).
- `utils/bmi.js` — Input validation and BMI calculation/categorization logic.
- `views/page.js` — HTML template rendering and client-side form validation script.
- `public/styles.css` — Responsive styling and color-coded result cards.
- `screenshots/` — Step-by-step screenshots of the implementation.
- `package.json` — Project metadata and Express dependency.

## Step-by-Step Implementation & Screenshots

### Step 1: Project Initialization and Express Installation
Initialized the Node.js project with `npm init -y`, verified `express` via `npm list express`, and installed dependencies using `npm install express`.

![Step 1a: Project Initialization and Express Check](screenshots/Screenshot%20(2993).png)

![Step 1b: Express Installation](screenshots/Screenshot%20(2994).png)

### Step 2: Express Server Setup, Middleware, and Modular Structure
Implemented modular BMI validation and calculation logic in `utils/bmi.js`, configured Express middleware and routes in `server.js`, and started the server on `http://localhost:3000`.

![Step 2: BMI Logic and Running Server](screenshots/Screenshot%20(2996).png)

### Step 3: Input Validation (Client-Side and Server-Side)
Tested invalid inputs (negative values for weight and height) to verify client-side and server-side validation (`Number.isFinite` and values strictly greater than `0`).

![Step 3a: Invalid Weight Validation](screenshots/Screenshot%20(2982).png)

![Step 3b: Invalid Height Validation](screenshots/Screenshot%20(2984).png)

### Step 4: BMI Calculation and Color-Coded Result Display (`POST /calculate-bmi`)
Tested BMI calculation using `BMI = weight (kg) / height^2 (m)` across categories with color-coded result cards: green for **Normal weight**, yellow for **Overweight**, and red for **Obese**.

![Step 4a: Normal Weight Result](screenshots/Screenshot%20(2981).png)

![Step 4b: Overweight Result](screenshots/Screenshot%20(2985).png)

![Step 4c: Obese Result](screenshots/Screenshot%20(2986).png)

## How to Run Locally
1. Clone the repository and open the project directory (`bmi-calculator`).
2. Run `npm install` to install dependencies.
3. Run `node server.js` to start the server on port `3000`.
4. Open `http://localhost:3000` in your browser.

## Summary & Reflection
During this assignment, I practiced setting up an Express server, configuring URL-encoded body parsing middleware, and organizing routes and helper modules cleanly. Implementing both client-side and server-side validation reinforced why backend checks are essential even when browser-level validation is present.