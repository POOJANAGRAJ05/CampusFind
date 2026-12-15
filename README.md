# CampusFind

### Lost something? Found something? Let's reunite it.

CampusFind is a campus-based Lost and Found web application that helps students report misplaced belongings and share found items. It enables users to search, filter, and manage item reports, making it easier for the campus community to reconnect people with their belongings.

## Features

- Report lost and found items.
- Browse all reported items.
- Search items by title, description, category, and location.
- Filter reports by Lost/Found status.
- Filter by category and campus location.
- Upload item images.
- Mark items as returned.
- Delete item reports.
- Responsive and user-friendly interface.

## Technologies Used

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Image Upload | Multer |
| API Communication | Axios |
| Development Tools | Git, GitHub, VS Code |

## Application Architecture

CampusFind follows a client-server architecture.

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Axios API Requests]
    C --> D[Express REST API]
    D --> E[Mongoose]
    E --> F[(MongoDB)]
    D --> G[Multer Image Upload]
    G --> H[Uploads Directory]
    D --> B
```

- **Frontend:** Displays item reports, search, filters, and forms.
- **Backend:** Handles REST API requests and item CRUD operations.
- **Database:** MongoDB stores item details and report status.
- **Image Upload:** Multer handles uploaded item images.

## Project Structure

```text
CampusFind/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB installed locally or a MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/POOJANAGRAJ05/CampusFind.git
cd CampusFind
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campusfind
```

For MongoDB Atlas, use your Atlas connection string instead.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs on:

`http://localhost:5000`

### 4. Configure and Start the Frontend

Open a separate terminal:

```bash
cd client
npm install
npm run dev
```

Open the Vite development URL displayed in your terminal, usually:

`http://localhost:5173`

Ensure MongoDB is running before starting the backend.

## Screenshots and Demonstration

Screenshots demonstrating the application's interface and functionality will be included here.

Suggested screenshots:
- CampusFind home page
- Lost and Found reports
- Search and filter functionality
- Report item form
- Item image upload

**Live Demo:** To be added

## AI-Assisted Development Experience

AI assistance through Code0 was intended to support development, improve implementation clarity, and help troubleshoot issues during the development process.

Areas where AI assistance was used:

1. **Frontend Development:** Assistance with React component structure, state management, and implementing user interface functionality.
2. **Search and Filtering:** Help understanding and refining search logic, category filters, location filters, and consistent label formatting.
3. **Backend Development:** Guidance on Express routes, controllers, MongoDB integration, and CRUD operations.
4. **Image Upload Integration:** Assistance understanding Multer configuration, multipart form data, and serving uploaded images.
5. **Debugging and Documentation:** Troubleshooting development issues and preparing project setup instructions and documentation.

AI suggestions were reviewed and adapted during implementation and testing.

## Future Enhancements

- User authentication and authorization.
- Personal reports dashboard.
- Item claiming and ownership verification.
- Notifications for item matches.
- Deployment for public access.

## Author

**Pooja Nagraj**

GitHub: [POOJANAGRAJ05](https://github.com/POOJANAGRAJ05)

## Repository

[CampusFind on GitHub](https://github.com/POOJANAGRAJ05/CampusFind)

*Find what's lost. Return what's found. CampusFind.*
