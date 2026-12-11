# Users and Posts

An Express and React app that shows how one Mongoose schema refers to another.
Each post saves the id of its user, and `populate` brings the user's name and email.

## How to run

Backend:

1. Copy `.env.example`, rename it to `.env` and put your MongoDB link in it.
2. Run `npm install`
3. Run `npm start`

Frontend (in a second terminal):

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## Routes

| Method | URL | Work |
|---|---|---|
| POST | /users | add a user (name, email) |
| GET | /users | list users for the dropdown |
| POST | /posts | add a post (title, content, user id) |
| GET | /posts | all posts with user information |

After hosting, set `VITE_API_URL` in the frontend to your backend link.
