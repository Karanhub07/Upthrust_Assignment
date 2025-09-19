# Upthrust_Assignment – Mini Workflow Automation

## 🎯 Objective
Build a simple full-stack application where users can define and run a 2-step workflow powered by an AI agent and a third-party API.

---

## 🛠 Features

- **Backend (Node.js + Express)**
  - `POST /run-workflow`: Runs workflow with AI + API (Weather, GitHub, News)  
  - `GET /history`: Returns last 10 workflow runs  
  - Mock responses for AI & APIs included (replace with real APIs if desired)  
  - CORS enabled  

- **Frontend (React + Vite)**
  - Input field for prompt  
  - Dropdown to select API  
  - Submit button to run workflow  
  - Display area for latest result  
  - History section showing last 10 workflow runs  

---

## 💻 Technologies Used
- **Backend:** Node.js, Express, Axios, Cors  
- **Frontend:** React, Vite  
- **Dev Tools:** Nodemon, Jest, Supertest (for optional testing)  
- **Environment Variables:** `.env` file  

---

## 🚀 Setup Instructions

### 1️⃣ Backend
1. Navigate to backend folder:
```bash
cd Upthrust_Assignment/backend

1.Install dependencies:

npm install


2.Create a .env file in backend/:

# Optional if using real APIs
OPENWEATHER_KEY=your_openweathermap_key
NEWS_KEY=your_newsapi_key


3.Start backend server:

npm run dev


Server runs on: http://localhost:5000

2️⃣ Frontend

1.Navigate to frontend folder:

cd Upthrust_Assignment/frontend


2.Install dependencies:

npm install


3.Create a .env file in frontend/:

VITE_BACKEND_URL=http://localhost:5000


4.Start frontend:

npm run dev


Open the browser at the URL shown (usually http://localhost:5173)

**Usage**

Enter a prompt in the input field (e.g., "Write a tweet about today’s weather")

Select an API: Weather, GitHub, or News

Click Run Workflow

Latest result will appear

Last 10 workflow runs appear in the history section
