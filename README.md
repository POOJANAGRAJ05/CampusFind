# CampusFind

### Lost something? Found something? Let's reunite it.

CampusFind is a campus-based lost and found platform that helps students report lost belongings and share found items, making it easier for the campus community to reconnect people with their belongings.

## Features

- Report lost and found items
- Browse and search reported items
- Filter items by type, category, and location
- Upload item images
- Mark items as returned
- Delete item reports
- Responsive and user-friendly interface

## Tech Stack

**Frontend**
- React
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Other Tools**
- Axios
- Multer
- Git & GitHub

## Project Structure

```text
CampusFind/
├── client/
│   ├── src/
│   ├── public/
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
└── .gitignore
```

## Getting Started

### Prerequisites

- Node.js
- MongoDB
- npm

### 1. Clone the repository

```bash
git clone https://github.com/POOJANAGRAJ05/CampusFind.git
cd CampusFind
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/campusfind
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite.

## Future Enhancements

- User authentication
- Personal report management
- Item claiming workflow
- Notifications

## Author

**Pooja Nagraj**

[GitHub](https://github.com/POOJANAGRAJ05)

---

*Find what's lost. Return what's found. CampusFind.*

