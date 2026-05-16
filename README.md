# BookLeaf Author Support Portal

## Features

- User Login Authentication
- JWT Protected Routes
- Books Dashboard
- Ticket Management System
- AI Ticket Categorization
- AI Generated Admin Responses

## Tech Stack

Frontend:

- React
- Axios
- React Router

Backend:

- Node.js
- Express.js
- MongoDB
- JWT Authentication

## Setup Instructions

### Backend

cd server

npm install

npm run dev

### Frontend

cd client

npm install

npm run dev


# Setup Instructions

## Prerequisites

Make sure the following are installed on your system:

* Node.js
* MongoDB Compass / MongoDB Community Server
* Git
* VS Code

---

# Clone Repository

```bash
git clone https://github.com/vishalsinghrajput05/bookleaf-portal.git
```

Open project folder:

```bash
cd bookleaf-portal
```

---

# Backend Setup

Open terminal:

```bash
cd server
```

Install dependencies:

```bash
npm install
```

Create `.env` file inside `server` folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bookleaf
JWT_SECRET=mysecretkey
OPENAI_API_KEY=your_openai_api_key
```

Start backend server:

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

---

# Seed Database

Open new terminal:

```bash
cd server
node seed/seedData.js
```

This will add sample users, books, and tickets into MongoDB.

---

# Frontend Setup

Open new terminal:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start frontend:

```bash
npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

(or another port shown in terminal)

---

# Login Credentials

## Author Login

```text
Email: priya.sharma@email.com
Password: password123
```

## Admin Login

```text
Email: admin@bookleaf.com
Password: admin123
```

---

# Features

* JWT Authentication
* Author Dashboard
* Books Management
* Ticket Management
* AI Ticket Categorization
* AI Generated Admin Responses
* Protected Routes
* MongoDB Integration

---

# Tech Stack

Frontend:

* React
* Axios
* React Router

Backend:

* Node.js
* Express.js
* MongoDB
* JWT Authentication

AI:

* OpenAI API Integration

