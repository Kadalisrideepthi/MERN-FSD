# Meeting Scheduling Management System

## Overview
The Meeting Scheduling Management System is a web-based application developed using Node.js, Express.js, MongoDB, and HTML, CSS, and JavaScript. It helps organizers schedule meetings and manage participants while preventing scheduling conflicts.

## Features
- User registration and login
- JWT-based authentication
- Role-based access control
- Organizer and Participant roles
- Create and manage meetings
- Assign participants to meetings
- View scheduled meetings
- Detect participant meeting time conflicts
- MongoDB database integration
- REST API architecture

## Technologies Used
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JWT
- Password Security: bcryptjs
- API Testing: Postman

## Project Structure
```text
meeting-scheduler/
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── middleware/
│   ├── routes/
│   ├── controller/
│   ├── service/
│   ├── index.js
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd meeting-scheduler
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Environment Variables
Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/meetingScheduler
JWT_SECRET=your_secret_key
```

### 4. Start the Backend
```bash
npm run dev
```

Backend runs at:
`http://localhost:5000`

### 5. Run the Frontend
Open `frontend/index.html` using VS Code Live Server.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register user |
| POST | /api/users/login | Login user |
| POST | /api/meetings | Create meeting |
| GET | /api/meetings | View meetings |
| POST | /api/meetings/:id/participants | Assign participant |

## Meeting Conflict Prevention
The system checks whether a participant already has a meeting during the requested time interval. If an overlap is detected, the assignment is rejected with an appropriate error message.

## User Roles

### Organizer
- Create meetings
- Assign participants
- View organized meetings

### Participant
- View assigned meetings
- Access meeting information

## Testing
The REST APIs are tested using Postman, including authentication, meeting creation, participant assignment, and meeting conflict validation.

## Future Enhancements
- Email meeting notifications
- Calendar integration
- Meeting reminders
- Advanced meeting search
- Deployment to cloud platforms

## Author
Student Project – Meeting Scheduling Management System
