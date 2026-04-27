# Content Broadcasting System (Backend)

A robust Node.js backend for educational content delivery. This system allows teachers to upload subject-specific content, principals to review and approve submissions, and students to access live "on-air" broadcasting based on a stateless modulo rotation algorithm.

## 🚀 Tech Stack
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: Sequelize
- **Authentication**: JWT (JSON Web Tokens) with RBAC (Role-Based Access Control)
- **Validation**: Joi
- **Storage**: Local Disk (Multer)

## ✨ Key Features
- **Stateless Broadcasting**: Uses a mathematical modulo rotation logic to determine live content at runtime, eliminating the need for complex background jobs or CRON services.
- **Strict Validation**: All inputs (auth, uploads, approvals) are strictly validated using Joi schemas.
- **Granular RBAC**: Distinguished workflows for `Teacher` and `Principal` roles.
- **Advanced Filtering & Pagination**: Optimized query performance with database indexing and standardized pagination.
- **Standardized Responses**: Consistent JSON response structure across all endpoints.

## 🛠️ Setup Instructions

### 1. Prerequisites
- Node.js (v14+)
- MySQL Server

### 2. Installation
```bash
git clone <repository-url>
cd Assigment_backend
npm install
```

### 3. Environment Configuration
Create a `.env` file in the root directory (or use the existing one) and configure your credentials:
```env
PORT=3000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASS=YourPasswordHere
DB_NAME=broadcast_db
DB_DIALECT=mysql
JWT_SECRET=your_jwt_secret_key
UPLOAD_PATH=uploads/
```

### 4. Database Setup
The system will automatically create the tables on its first run using Sequelize's `sync` feature.

### 5. Running the Application
```bash
# Start the server
node src/server.js

# Seed test data (Optional)
node src/utils/seed.js
```

## 📖 API Documentation

### Authentication
- `POST /api/auth/register`: Create a new user (`principal` or `teacher`).
- `POST /api/auth/login`: Authenticate and receive a JWT.

### Teacher Flow
- `POST /api/teacher/content`: Upload content (Multipart form-data: `file`, `title`, `subject`, `start_time`, `end_time`, `duration`).
- `GET /api/teacher/content/status`: View status of uploaded content (with pagination).

### Principal Flow
- `GET /api/principal/content/pending`: View content awaiting approval.
- `GET /api/principal/content`: View all content with filters (`subject`, `teacherId`, `status`) and pagination.
- `POST /api/principal/content/:id/approve`: Approve a piece of content.
- `POST /api/principal/content/:id/reject`: Reject content with a `reason`.

### Student/Public Flow
- `GET /api/content/live/:teacherId`: Get the currently broadcasting item for a specific teacher. Supports optional `?subject=Name` filter.

## 🧪 Testing
- **Automated Tests**: Run `node test_apis.js` to perform an end-to-end verification of the system logic.
- **Postman**: Import the `Content_Broadcasting_System.postman_collection.json` file located in the root directory for manual testing.

## 📁 Project Structure
```text
src/
├── config/      # Database configuration
├── controllers/ # Request handlers
├── middlewares/ # Auth, RBAC, Validation, Multer
├── models/      # Sequelize definitions
├── routes/      # API route definitions
├── services/    # Business & Broadcasting logic
├── utils/       # Helpers, Validators, Custom Error
└── app.js       # App setup
```
