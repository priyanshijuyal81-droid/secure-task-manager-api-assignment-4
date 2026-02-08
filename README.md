Setup Instructions
1. Prerequisites

Make sure you have installed:

Node.js

MongoDB (Local)

2. Install Dependencies

Open Command Prompt inside the project folder and run:

npm install

3. Environment Setup

Create a .env file in the root directory and add:

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskdb

Run Instructions
Start the Server
npm run dev


or

node server.js

Successful Output
MongoDB Connected Successfully
Server running on http://localhost:5000

API Endpoints

POST /api/tasks – Create a task

GET /api/tasks – Get all tasks

GET /api/tasks/:id – Get task by ID

PUT /api/tasks/:id – Update a task

DELETE /api/tasks/:id – Delete a task

Advanced Features

Filtering: /api/tasks?completed=true

Pagination: /api/tasks?page=1&limit=5

Sorting: /api/tasks?sort=title

API Testing

Tested using Postman and Command Prompt (curl)

Postman collection file included:
Task-Manager-API.postman_collection.json

Author

priyanshi
B.Tech CSE Student
