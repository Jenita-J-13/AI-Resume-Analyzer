# AI Resume Analyzer

A full-stack MERN application that helps students and job seekers evaluate their resumes against job descriptions, identify skill gaps and receive actionable recommendations.

Developed as part of the Frigga Cloud Software Developer Internship Technical Challenge.

## Problem Statement

Job seekers often struggle to determine whether their resumes match specific job requirements. Manually comparing resumes with job descriptions is time-consuming.

This application simplifies the process through automated text extraction, rule-based skill matching and personalized resume improvement recommendations.

## Key Features

- User registration and login
- JWT-based authentication
- PDF and DOCX resume upload
- Resume text extraction
- Job description analysis
- Skill-based match score
- Matched and missing skills identification
- Resume improvement recommendations
- Analysis history
- View and delete previous analyses
- User-specific data access
- Input validation and error handling
- Security headers and authentication rate limiting

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| File Handling | Multer, pdf-parse, Mammoth |
| Security | Helmet, express-rate-limit |
| Development Tools | VS Code, Git, GitHub, Code0 |

## System Architecture

```mermaid
flowchart TD
    A[User] --> B[React Frontend]
    B --> C[Express REST API]
    C --> D[Authentication Middleware]
    D --> E[Resume Controller]
    E --> F[Resume Text Extraction]
    F --> G[Skill Matching Engine]
    G --> H[Recommendation Engine]
    E --> I[(MongoDB)]
    H --> B
    C --> I
```

## Application Workflow

1. Register or log in to the application.
2. Upload a resume in PDF or DOCX format.
3. Enter the target job description.
4. The backend extracts resume text.
5. The matching engine compares recognized skills.
6. The application displays a match score, matched skills, missing skills and recommendations.
7. Analysis results are stored in MongoDB.
8. Users can access or delete previous analyses.

## Project Structure

```text
AI-Resume-Analyzer/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   └── package.json
├── screenshots/
├── .gitignore
├── CODE0_EXPERIENCE.md
├── TESTING.md
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### Clone the Repository

```bash
git clone https://github.com/Jenita-J-13/AI-Resume-Analyzer.git
cd AI-Resume-Analyzer
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

On Windows PowerShell, use `npm.cmd` if npm script execution is restricted.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/health | Server health check |
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Authenticate user |
| GET | /api/auth/me | Retrieve authenticated user |
| POST | /api/resume/upload | Analyze resume |
| GET | /api/resume/history | Retrieve analysis history |
| DELETE | /api/resume/history/:id | Delete analysis |

Protected endpoints require a valid JWT bearer token.

## Application Screenshots

### Login

![Login](screenshots/login.png)

### Registration

![Registration](screenshots/register.png)

### Dashboard

![Dashboard](screenshots/dashboard.png)

### Resume Analysis

![Analysis Result](screenshots/analysis-result.png)

### Recommendations

![Recommendations](screenshots/recommendations.png)

### Analysis History

![History](screenshots/history.png)

## AI-Assisted Development Using Code0

Code0 was used as an AI-assisted development tool during the project.

### Activity 1: Architecture Review

Reviewed the frontend, backend, API structure and database integration. Identified improvement opportunities related to maintainability, security and functionality.

### Activity 2: Analysis History Implementation

Implemented the analysis history interface, API integration, previous analysis details and deletion functionality.

### Activity 3: Security and Validation

Improved backend request validation, added security headers and introduced authentication rate limiting.

### Activity 4: Testing and Debugging

Reviewed application source code, identified malformed-input handling issues, executed development checks and prepared testing documentation. The review also identified differences between development branches, which were subsequently integrated.

### Independent Verification

Code0-generated changes were reviewed through Git diffs, branch integration and source inspection. Automated development checks were performed, with live integration checks documented separately according to their actual execution status.

Detailed development experience is available in [CODE0_EXPERIENCE.md](CODE0_EXPERIENCE.md).

## Testing

Development checks performed during Code0 activities included:

- Backend JavaScript syntax checks
- Frontend production build
- Frontend lint checks
- Git diff validation
- Dependency vulnerability audits

Refer to [TESTING.md](TESTING.md) for detailed results, limitations and integration testing status.

## Challenges and Solutions

| Challenge | Solution |
|---|---|
| Extracting text from different resume formats | PDF and DOCX parsing libraries |
| Identifying relevant skills | Rule-based skill dictionary and matching |
| Protecting user information | JWT authentication and user-scoped queries |
| Handling invalid inputs | Backend validation and error handling |
| Managing AI-assisted development changes | Git branches and merge conflict resolution |

## Known Limitations

- Skill matching is rule-based rather than an LLM-based or trained machine learning system.
- Match scores are indicative and do not guarantee ATS selection.
- Scanned PDF documents without extractable text are not supported.
- Authentication sessions are not persisted across page refreshes.
- The frontend currently uses a local backend API address.
- Backend dependency auditing identified moderate vulnerabilities through a development dependency.

## Future Enhancements

- Semantic resume matching using NLP
- OCR support for scanned resumes
- Configurable API URLs
- Persistent authentication sessions
- Expanded automated integration testing
- Cloud deployment

## Developer

**Jenita J**

Third Year B.Tech Information Technology Student  
Kumaraguru College of Technology, Coimbatore

GitHub: https://github.com/Jenita-J-13

---

Developed for the Frigga Cloud Software Developer Internship Technical Challenge.