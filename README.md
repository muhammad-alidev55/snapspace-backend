# SnapSpace Backend

A RESTful backend for **SnapSpace**, a social media application where users can share posts with images and descriptions.

Built with Node.js and Express, this project provides API endpoints for creating and retrieving posts, stores post data in MongoDB, and uses ImageKit for image storage.

## Features

- **Create Posts:** Upload an image with a text description.
- **Retrieve Posts:** Fetch posts from the database.
- **Image Uploads:** Handle file uploads using Multer and ImageKit.
- **Database Integration:** Store and retrieve post information using MongoDB and Mongoose.
- **Environment Configuration:** Manage sensitive configuration through environment variables.
- **Cross-Origin Support:** Configure cross-origin requests using CORS.

## Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js 5 | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| Multer | File upload handling |
| ImageKit | Image storage and delivery |
| dotenv | Environment variable management |
| CORS | Cross-origin resource sharing |

## Project Structure

```text
snapspace-backend/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── db/
│   └── app.js
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

*Note: The structure above illustrates the intended organization; check the actual `src` folders in the repository for exact filenames.*

## Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/muhammad-alidev55/snapspace-backend.git
```

### 2. Navigate to the project directory

```bash
cd snapspace-backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory and add the configuration required by your application.

Example:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

Make sure the variable names match those used in your source code.

**Important:** Never share or commit your `.env` file or private credentials.

### 5. Start the server

```bash
node server.js
```

The server is configured to listen on port `3000`.

## API Endpoints

Base URL:

```text
http://localhost:3000
```

| Method | Endpoint | Description |
|---|---|---|
| POST | `/create-post` | Create a post with an image and description |
| GET | `/posts` | Retrieve available posts |

### Create a Post

**Endpoint:** `POST /create-post`

Send a `multipart/form-data` request containing:

| Field | Type | Description |
|---|---|---|
| `image` | File | Image to upload |
| `description` | Text | Description of the post |

### Get All Posts

**Endpoint:** `GET /posts`

Returns the posts retrieved from the database.

## Security

- Keep database credentials and API keys in environment variables.
- Exclude `.env` and `node_modules` from version control.
- Do not expose private ImageKit credentials in frontend code.

## Future Improvements

- User authentication and authorization
- User profiles
- Like and comment functionality
- Post editing and deletion
- Pagination and search
- Input validation and improved error handling

## Author

**Muhammad Ali**

- GitHub: [@muhammad-alidev55](https://github.com/muhammad-alidev55)
- Backend Repository: [SnapSpace Backend](https://github.com/muhammad-alidev55/snapspace-backend)
- Frontend Repository: [SnapSpace Frontend](https://github.com/muhammad-alidev55/snapspace-frontend)

---
