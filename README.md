🚀 Resume SaaS Premium (ATS Score Generator)

A full-stack web application that helps users create professional resumes and analyze them using an ATS (Applicant Tracking System) score. This tool allows job seekers to improve their resumes based on job descriptions and industry standards.

---

✨ Features

- 📄 Resume Builder
- 📊 ATS Score Generator
- 🧠 Skill Matching with Job Description
- ⚡ Real-time Analysis
- 🎯 Improves chances of resume shortlisting

---

🛠️ Tech Stack

Frontend:

- React.js
- Axios
- HTML, CSS

Backend:

- Node.js
- Express.js
- CORS

---

📂 Project Structure

Resume-saas-premium
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── server.js
│   └── .env
│
└── README.md

---

⚙️ Installation & Setup

1️⃣ Clone the repository

git clone https://github.com/Laxmipaswan/resume-saas-premium.git
cd resume-saas-premium

---

2️⃣ Install dependencies

For frontend:

cd frontend
npm install

For backend:

cd backend
npm install

---

3️⃣ Run the project

Start backend:

cd backend
node server.js

Start frontend:

cd frontend
npm start

---

🌐 API Endpoint

POST /api/resume/analyze

Request Body:

{
  "skills": "JavaScript, React",
  "jobDescription": "Looking for a frontend developer..."
}

---

📌 Future Improvements

- 🔐 User Authentication
- 📥 Resume Upload (PDF parsing)
- 🤖 AI-based suggestions
- 🌍 Deployment (Vercel + Render)

---

👩‍💻 Author

Laxmi Paswan
GitHub: https://github.com/Laxmipaswan

---

⭐ Support

If you like this project, give it a ⭐ on GitHub!
