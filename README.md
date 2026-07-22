# 🚀 CareerGPT AI – Intelligent Career Assistant

> An AI-powered career assistant that helps students and professionals analyze resumes, improve ATS scores, prepare for interviews, generate cover letters, identify skill gaps, and receive personalized career guidance.

![Node.js](https://img.shields.io/badge/Node.js-20+-green)
![Express](https://img.shields.io/badge/Express.js-Backend-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![Docker](https://img.shields.io/badge/Docker-Containerized-blue)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![License](https://img.shields.io/badge/License-MIT-blue)

---

# 📖 Overview

CareerGPT AI is a full-stack AI web application designed to assist students and job seekers throughout their career journey.

It leverages **Generative AI**, **Groq LLM**, **MongoDB**, and **Docker** to provide intelligent career guidance and automate common job application tasks.

---

# ✨ Features

### 🤖 AI Career Chat
- Ask career-related questions
- Get AI-generated guidance
- Personalized responses

### 📄 Resume Analyzer
- Upload PDF resumes
- Resume analysis using AI
- Professional improvement suggestions

### 📊 ATS Resume Checker
- ATS compatibility score
- Missing keywords
- Resume optimization tips

### 🎯 Skill Gap Analysis
- Detect missing technical skills
- Suggest learning roadmap
- Career recommendations

### 📝 AI Cover Letter Generator
- Generates professional cover letters
- Customized for job roles

### 🎤 Interview Preparation
- Technical interview questions
- HR interview questions
- AI-generated practice questions

### 🛣 Career Roadmap
- Personalized learning path
- Recommended technologies
- Career progression guidance

### 📚 Learning Resources
- AI-curated learning resources
- Books
- Courses
- Documentation

### 🔐 Authentication
- User Registration
- Login
- JWT Authentication
- Password Hashing (bcrypt)

---

# 🏗 Architecture

```
                Browser
                   │
                   ▼
            Frontend (HTML/CSS/JS)
                   │
          REST API Requests
                   │
                   ▼
          Node.js + Express Backend
                   │
     ┌─────────────┼─────────────┐
     ▼             ▼             ▼
 MongoDB      Groq AI API    PDF Analyzer
```

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Nginx

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Multer
- pdf-parse
- Groq SDK

## DevOps

- Docker
- Docker Compose
- AWS EC2 (Deployment Ready)

## CI/CD Test

- GitHub Actions deployment is working.
- CI/CD Pipeline Test 2

---

# 📂 Project Structure

```
CareerGPT/

│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   ├── package.json
│   └── Dockerfile
│
├── frontend/
│   ├── js/
│   ├── index.html
│   ├── style.css
│   └── Dockerfile
│
├── docker-compose.yml
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Adarshxchaudhary/CareerGPT.git

cd CareerGPT
```

---

# 🔑 Environment Variables

Create:

```
backend/.env
```

Example:

```env
PORT=3000

MONGO_URI=your_mongodb_connection

JWT_SECRET=your_secret

GROQ_API_KEY=your_groq_api_key
```

---

# 🐳 Docker Setup

## Build Images

```bash
docker compose build --no-cache
```

## Start Containers

```bash
docker compose up
```

Frontend

```
http://localhost:8080
```

Backend

```
http://localhost:3000
```

---

# 📸 Screenshots

## Home Page

> *(Add screenshot after deployment)*

---

## Resume Analyzer

> *(Add screenshot after deployment)*

---

## AI Career Chat

> *(Add screenshot after deployment)*

---

## ATS Score

> *(Add screenshot after deployment)*

---

# 📡 API Modules

| Module | Description |
|----------|-------------|
| Authentication | Register/Login |
| Career Chat | AI Chat |
| Resume Analyzer | Resume Analysis |
| ATS Checker | ATS Score |
| Cover Letter | AI Cover Letter |
| Interview | Interview Questions |
| Roadmap | Career Roadmap |
| Skill Gap | Skill Analysis |
| Learning Resources | AI Recommendations |

---

# 🔒 Security

- JWT Authentication
- Password Hashing (bcrypt)
- Environment Variables
- Protected Routes

---

# ☁ Deployment

The application is containerized with Docker and can be deployed on:

- AWS EC2
- Docker
- Docker Compose
- MongoDB Atlas

---

# 🚀 Future Enhancements

- AI Voice Interview
- Resume Builder
- LinkedIn Profile Analyzer
- Job Recommendation System
- Company-specific Interview Preparation
- Admin Dashboard
- Analytics Dashboard
- Email Notifications
- Multi-language Support

---

# 📈 Project Highlights

- Full Stack AI Application
- REST API Architecture
- Dockerized Deployment
- Authentication System
- Resume Processing
- PDF Parsing
- AI Integration
- Production Ready
- AWS Ready

---

# 👨‍💻 Author

**Adarsh Chaudhary**

GitHub:
https://github.com/Adarshxchaudhary

Linkedin:
www.linkedin.com/in/adarshxchaudhary

Live Website:
https://carrergpt.online 

Email:
adarshchaudhary669@gmail.com

---

# ⭐ Show Your Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps others discover the project and motivates future improvements.
