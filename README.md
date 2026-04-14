# Quiz System

A full-stack quiz application with user login, timed quiz, scoring, and leaderboard.

## Features

- User authentication (login/register)
- Timed quiz (60 seconds)
- Multiple choice questions
- Automatic score calculation
- Leaderboard display

## Tech Stack

Frontend:
- HTML
- CSS
- JavaScript

Backend:
- Node.js
- Express.js

Database:
- MongoDB (Mongoose)

## Project Structure

quiz-system/
│
├── frontend/
│   ├── login.html
│   ├── quiz.html
│
├── backend/
│   ├── server.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Question.js
│   │   ├── Result.js
│   ├── package.json
│
├── README.md

## How to Run

### Backend

cd backend  
npm install  
node server.js  

### Frontend

Open login.html in browser

## API Endpoints

- POST /register → Register user  
- POST /login → Login user  
- GET /questions → Fetch quiz questions  
- POST /submit → Submit answers  
- GET /leaderboard → Get top scores  

## Future Improvements

- Password hashing (bcrypt)
- JWT authentication
- Better UI/UX
- Deployment (Render / Vercel)

## Author

Surianandhan Sridhar
