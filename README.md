# Smart Waste Management System

A MERN-stack application that allows citizens to report garbage-filled areas and municipal administrators to manage waste collection requests.

## Live Deployment

The application is deployed and accessible online.
- Live Application: https://smart-waste-management-frontend-dgfc.onrender.com
- Backend API Health Check: https://smart-waste-management-3f61.onrender.com/api/health

**Deployment Technologies:**
- Frontend: Render Static Site
- Backend: Render Web Service
- Database: MongoDB Atlas

## Features

### Citizen
- Register, log in and log out.
- Create waste reports with area, landmark, description and waste type.
- View their own reports and current status.
- Edit or delete their own reports while the status is `Reported`.

### Admin
- View all citizens' reports.
- Filter reports by status.
- Update report status: `Reported` -> `In Progress` -> `Collected`.
- Delete reports.
- View counts for each report status.

## Technologies Used

- React + Vite
- React Router
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT authentication
- bcryptjs password hashing
- Fetch API

## Project Structure

```text
Smart-Waste-Management/
|-- client/
|-- server/
|-- documentation/
|-- screenshots/
|-- .gitignore
\-- README.md
```

## Requirements

- Node.js 20.19+ or 22.12+
- MongoDB Community Server running locally, or MongoDB Atlas
- npm

## Installation and Setup

### 1. Backend Setup

Open a terminal inside the `server` directory.

Install dependencies:

```bash
npm install
```

Create a `.env` file using `.env.example` as a reference.

Configure the following environment variables:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/SmartWasteDB
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=Municipal Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_secure_admin_password
```

Create the initial administrator account:

```bash
npm run seed:admin
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

API base URL: `http://localhost:5000/api`

Health check: `http://localhost:5000/api/health`

### 2. Frontend Setup

Open another terminal inside the `client` directory.

Install dependencies:

```bash
npm install
```

Create a `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the URL printed by Vite, normally:

`http://localhost:5173`

## API Endpoints

All report endpoints require JWT authentication.

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Register a citizen |
| POST | `/api/auth/login` | Public | Log in |
| GET | `/api/auth/me` | Authenticated | Get current account |
| POST | `/api/reports` | User | Create a report |
| GET | `/api/reports/my` | User | View own reports |
| PUT | `/api/reports/:id` | User | Edit own Reported report |
| DELETE | `/api/reports/:id` | User/Admin | Delete permitted report |
| GET | `/api/reports` | Admin | View all reports |
| PATCH | `/api/reports/:id/status` | Admin | Update report status |
| GET | `/api/reports/stats` | Admin | View report statistics |

The Admin reports endpoint also supports status filtering using a query parameter, for example:

`GET /api/reports?status=Reported`

### Example Registration Body

```json
{
  "name": "Anita Kumar",
  "email": "anita@example.com",
  "password": "Anita123"
}
```

### Example Login Body

```json
{
  "email": "anita@example.com",
  "password": "Anita123"
}
```

### Example Create Report Body

```json
{
  "area": "Anna Nagar",
  "landmark": "Near community park",
  "description": "Garbage has been accumulating beside the park for three days.",
  "wasteType": "Household"
}
```

### Example Status Update Body

```json
{
  "status": "In Progress"
}
```

## Test Accounts

- **Admin:** `admin@example.com`
- **User:** Create an account through the registration page.

The Admin password is configured through the backend environment variables. Use private test credentials when demonstrating the application.

Do not commit real passwords, JWT tokens or environment secrets to a public repository.

## Postman API Testing

The Postman collection is available at:

`documentation/Smart Waste Management API.postman_collection.json`

Import this collection into Postman to test the API endpoints.

Log in as a User or Admin and use the returned JWT token as a Bearer Token when testing protected endpoints.

The API tests cover authentication, report creation, viewing, editing, deletion, status updates and role-based access restrictions.

## AI Tools and Responsible Use

AI tools were used to assist with project planning, code generation and debugging.

Refer to `documentation/AI-Prompts.md` for the prompts and verification notes.

Generated code was reviewed and tested before being used in the application.

## Deployment

The application is deployed using MongoDB Atlas, Render Web Services and Render Static Sites.

The following environment variables are configured for deployment.

**Backend:**
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`
- `CLIENT_URL`
- `ADMIN_NAME`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

**Frontend:**
- `VITE_API_URL`

Never upload `.env` files, credentials or `node_modules` to GitHub.

## Testing

The deployed application was tested for:

- User registration and login.
- Waste report creation.
- Viewing personal reports.
- Admin authentication and dashboard access.
- Viewing and filtering all reports.
- Updating report statuses.
- React page navigation and direct page refresh.

## Screenshots

The `screenshots/` folder contains screenshots demonstrating the application's main features.

