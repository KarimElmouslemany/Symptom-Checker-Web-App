# Symptom-Checker-Web-App

A full-stack web application built with **HTML, Tailwind CSS and JavaScript** for the frontend and Node.js and Express.js for the backend. The application allows users to browse symptom information, assess symptom severity and receive guidance through an AI-powered chatbot.

Symptom information is collected from the NHS and MedlinePlus, while the Groq API generates conversational responses using relevant healthcare data. User authentication is implemented using PostgreSQL for account storage and retrieval, bcrypt for secure password hashing, and express-session to manage login sessions.

## Live Application
[View the Symptom Checker](https://symptom-checker-karim-22562295.onrender.com)

## ✨ Features

- User registration and login
- Browse symptom information
- AI-powered symptom chatbot
- Weighted symptom assessment system
- Guidance based on symptom severity
- Session-based authentication

## ⚙️ Technologies

- HTML
- CSS / Tailwind CSS
- JavaScript
- Node.js
- Express.js
- PostgreSQL
- bcrypt 
- express-session
- Groq API
- NHS API
- MedlinePlus API
- JSON
- Render
- Git / GitHub

# ⚒️ How It Works

**Symptom Data Collection**

The application uses a Node.js script to retrieve symptom information from external healthcare APIs.

Symptom names are collected from NHS API, while descriptions are retrieved from MedlinePlus API. The information is cleaned and stored in JSON so it can be used consistently throughout the application.

**AI Chatbot**

The chatbot is built using Express.js and separates user interface management, request routing and AI processing across three JavaScript files.

When a user enters a message, the backend identifies relevant symptom information and provides it as context to the AI model through the Groq API. The generated response is then returned to the frontend and displayed to the user.

**<ins>Key technical functionality:</ins>**

- Conversation history: Maintains previous messages to provide context for ongoing conversations.

- Symptom matching: Uses case-insensitive keyword matching to identify relevant symptom information from the JSON dataset.

- Dynamic prompt construction: Combines symptom information, conversation history and system instructions to generate context-aware responses.

- Prompt engineering: Defines instructions for natural conversation, UK-specific health guidance and appropriate medical safety boundaries.

- Error handling: Provides fallback messages when chatbot requests fail.

**Symptom Scoring:**

The application includes a symptom assessment system that allows users to answer health-related questions covering six different areas of the body.

The assessment contains 21 questions and uses a weighted scoring approach, where answers are assigned numerical values according to the severity of the reported symptoms. This allows more serious symptoms to have a greater influence on the assessment outcome.

The system evaluates the user's responses and calculates a score, which determines one of four recommended actions based on the reported symptoms.

The purpose of this feature is to help users understand the potential urgency of their symptoms and provide guidance on what action to take next, rather than provide a medical diagnosis.

**Authentication:**

PostgreSQL, bcrypt and express-session are used to implement
user authentication and account management, including:

1. User registration and login
2. User account storage and retrieval using PostgreSQL
3. Secure password hashing and verification using bcrypt
4. Input validation for user accounts
5. User session management using express-session
6. Authentication checks that redirect unauthenticated users to the login page

## Project Motivation

I created this project to develop my full-stack web development skills while exploring how generative AI can be integrated into a practical application.

The project gave me experience working with external APIs, backend development, authentication, data processing, AI integration and application deployment.

# Running the Project

#### Clone the repository:

git clone <repository-url>

#### Navigate into the project:

cd Symptom-Checker-Web-App

#### Getting the project to work:  

1. Install the dependencies  — open a terminal in the project folder and run:

   npm install

2. Build the Tailwind CSS — in the same terminal run:

   npm run build-css

3. Start the server — run:

   npm start
This starts server.js and all other server-related logic.


4. then go to the  browser and past this http://localhost:3000/index.html this will take you to the login page

## ✅ Completed

The core functionality of the application is complete, including symptom browsing, user authentication, symptom scoring and the AI-powered chatbot. Further updates may be made for maintenance, small improvements or model changes.

## Disclaimer

This application is a personal software development project and is not intended to provide a medical diagnosis or replace professional medical advice.

Author

Karim Elmouslemany

Computer Science Graduate
[LinkedIn](https://www.linkedin.com/in/karimelmouslemany/)
