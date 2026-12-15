# CampusFind

### Lost something? Found something? Let's reunite it.

CampusFind is a campus-based Lost and Found web application that helps students report misplaced belongings and share found items. It allows users to search, filter, and manage item reports, making it easier for the campus community to reconnect people with their belongings.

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

### 1. Clone the Repository

```bash
git clone https://github.com/POOJANAGRAJ05/CampusFind.git
cd CampusFind
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campusfind
```

For MongoDB Atlas, use your own Atlas connection string.

### 3. Start the Backend

```bash
npm run dev
```

The backend runs at:

`http://localhost:5000`

### 4. Setup and Start Frontend

Open another terminal from the project root:

```bash
cd client
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Ensure MongoDB is running before starting the backend.

## Screenshots and Demonstration

### Home Page

Add a screenshot of the CampusFind home page here.

### Lost and Found Reports

Add a screenshot showing reported items and filtering functionality.

### Report an Item

Add a screenshot of the item reporting form.

### Demo

**GitHub Repository:** [CampusFind](https://github.com/POOJANAGRAJ05/CampusFind)

**Live Demo:** Coming soon.

## AI-Assisted Development Experience

Code0 was used as an AI-assisted development tool during the development of CampusFind to support implementation, problem-solving, and debugging.

### Tasks Assisted by Code0

1. **React Frontend Development:** Assistance with component structure, state management, and implementing UI functionality.
2. **Search and Filtering:** Guidance in implementing search, Lost/Found filters, category filters, location filters, and label normalization.
3. **Backend API Development:** Assistance understanding Express routes, controllers, CRUD operations, and MongoDB integration.
4. **Image Upload Functionality:** Guidance on Multer configuration, handling multipart form data, and displaying uploaded images.
5. **Debugging and Documentation:** Assistance troubleshooting development issues and preparing project documentation and setup instructions.

AI-generated suggestions were reviewed, modified, and tested while integrating them into the application.

## Future Enhancements

- User authentication and authorization.
- Personal reports dashboard.
- Item claiming and ownership verification.
- Notifications for matching lost and found items.
- Public deployment.

## Author

**Pooja Nagraj**

GitHub: [POOJANAGRAJ05](https://github.com/POOJANAGRAJ05)

## Repository

[https://github.com/POOJANAGRAJ05/CampusFind](https://github.com/POOJANAGRAJ05/CampusFind)

---

*Find what's lost. Return what's found. CampusFind.*
