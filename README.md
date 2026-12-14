# BlogHub

A small blogging web app built as a backend practice project (mini hackathon). Visitors can read public posts. Registered users can write, edit and delete **their own** posts.

Server-rendered with Express and EJS, data stored in MongoDB with Mongoose.

## Features

- Register, login and logout (session based authentication)
- Passwords hashed with bcryptjs
- Create, read, update and delete posts
- Only the owner of a post can edit or delete it (checked on the server)
- Public "All Posts" page with pagination (5 posts per page) and title search
- "My Posts" dashboard with pagination
- Server-side validation on every form (express-validator), with the user's input kept when validation fails
- Flash messages for actions (created, updated, deleted, login required)
- Custom 404 and error pages

## Tech stack

| Part | Technology |
|---|---|
| Server | Node.js, Express |
| Database | MongoDB, Mongoose |
| Views | EJS |
| Auth and sessions | express-session, connect-mongo (sessions stored in MongoDB), bcryptjs |
| Validation | express-validator |
| Pagination | mongoose-paginate-v2 |
| Config | dotenv |
| Dev tool | nodemon |

## Getting started

### Requirements

- Node.js 18 or newer
- A running MongoDB (local, or a free MongoDB Atlas cluster)

### Setup

```bash
# 1. Clone the repo
git clone https://github.com/waseem-saleem813/Blog-Hub-Backend-Project.git
cd bloghub

# 2. Install dependencies
npm install

# 3. Create your .env file from the example and fill in the values
cp .env.example .env

# 4. Start the app in development mode
npm run dev
```

Open http://localhost:3000

On Windows (Command Prompt) use `copy .env.example .env` instead of `cp`.

### Environment variables

| Variable | Description | Example |
|---|---|---|
| `PORT` | Port the server listens on | `3000` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/bloghub` |
| `SESSION_SECRET` | Long random string used to sign session cookies | (generate your own, at least 32 characters) |

Never commit your real `.env` file. It is listed in `.gitignore`.

### Scripts

| Command | What it does |
|---|---|
| `npm run start` | Starts the server with nodemon (auto restart) |
| `npm start` | Starts the server with node |

## Project structure

```
bloghub/
|-- server.js                 connects to MongoDB, starts the server
|-- app.js                    Express app: middleware, session, routes, error handlers
|-- models/
|   |-- User.js
|   `-- post.model.js
|-- routes/
|   |-- auth.routes.js
|   `-- post.routes.js
|-- middleware/
|   |-- auth.js               isLoggedIn, isGuest
|   `-- post.js               loadOwnedPost (id check, find post, ownership check)
|-- validators/
|   |-- auth.validator.js
|   `-- post.validator.js
|-- views/                    EJS templates (pages and partials)
`-- public/css/               stylesheet
```

## Routes

| Method | URL | Access | Description |
|---|---|---|---|
| GET | `/` | Public | Redirects to `/posts` |
| GET | `/auth/register` | Guests only | Register form |
| POST | `/auth/register` | Guests only | Create account |
| GET | `/auth/login` | Guests only | Login form |
| POST | `/auth/login` | Guests only | Log in |
| POST | `/auth/logout` | Logged in | Log out |
| GET | `/posts` | Public | All posts (pagination, `?q=` search) |
| GET | `/posts/new` | Logged in | New post form |
| POST | `/posts` | Logged in | Create post |
| GET | `/posts/mine` | Logged in | My posts |
| GET | `/posts/:id` | Public | Post details |
| GET | `/posts/:id/edit` | Owner only | Edit form |
| POST | `/posts/:id/update` | Owner only | Update post |
| POST | `/posts/:id/delete` | Owner only | Delete post |

## Security notes

- Passwords are hashed with bcryptjs and never stored in plain text.
- The session cookie is `httpOnly`, and sessions are stored in MongoDB.
- Login errors use one generic message so attackers cannot find out which emails exist.
- Ownership is checked on the server for edit, update and delete, not only by hiding buttons.
- Update only copies `title`, `category` and `content` from the request body, so a user cannot change a post's `author`.
- EJS output uses `<%= %>` (HTML escaped) for user content.
- The search text is escaped before it is used in a regular expression.

## Screenshots

### Register
![Register page](screenshots/register.png)

### All Posts
![All posts with pagination](screenshots/all-posts.png)

### My Posts
![My posts dashboard](screenshots/my-posts.png)

### show Post
![Edit post form](screenshots/show-post.png)

### Edit Post
![Edit post form](screenshots/edit-post.png)

## What I learned

Through this project I learned how a real-world project is built, from planning and
structuring folders and files to writing clean, readable code. I practiced writing
routes, validating user input with express-validator, and using modules to split code
across files. I also learned the DRY principle by moving repeated checks into
reusable middleware. I tested even small features carefully, and I improved my
problem-solving by reading error messages and fixing bugs step by step.