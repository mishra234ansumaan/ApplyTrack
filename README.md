# ApplyTrack – Job Application Tracker

ApplyTrack is a full-stack job application management system that helps users organize, track, and manage their job and internship applications in one place.

It provides a centralized dashboard to monitor application progress, manage application details, and keep track of career opportunities.

## Features

### Authentication
- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Protected routes
- User-specific application data

### Application Management
- Create new job and internship applications
- View all saved applications
- Update application details
- Delete applications
- Search by company name or job title
- Filter applications by status
- Sort applications by application date

### Dashboard
- Overview of all applications
- Application statistics
- Status-wise application tracking

### User Interface
- Responsive dashboard layout
- User profile panel
- Light and dark themes
- Theme preference persistence
- Settings page

## Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcrypt

**Development Tools**
- VS Code
- Postman
- Git and GitHub

## Application Statuses

ApplyTrack currently supports five application statuses:

- Applied
- Assessment
- Interview
- Selected
- Rejected

## Project Structure

```text
ApplyTrack/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── db/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── index.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── package-lock.json
│
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the repository

```bash
git clone https://github.com/mishra234ansumaan/ApplyTrack.git
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd ApplyTrack/backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend development server:

```bash
npm run dev
```

The backend server will run at:

```text
http://localhost:5000
```

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd ApplyTrack/frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Vite will display the local frontend address in the terminal.

## API Endpoints

Base URL:

```text
http://localhost:5000/api/v1
```

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users/register` | Register a new user |
| POST | `/users/login` | Login user |
| GET | `/users/profile` | Get authenticated user information |

### Applications

All application endpoints require JWT authentication.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/applications` | Create an application |
| GET | `/applications` | Retrieve applications |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |
| GET | `/applications/stats` | Retrieve dashboard statistics |

## Authentication

ApplyTrack uses JSON Web Tokens (JWT) to secure protected API routes.

After successful login, the server returns an authentication token.

The token must be included in the Authorization header when accessing protected endpoints:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Future Improvements

- Resume upload functionality
- Deployment and production configuration
- Additional application tracking features

## Author

Developed as a personal full-stack development project.