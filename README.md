# File Analysis System

A comprehensive file analysis system built with **NestJS** and **React** that processes uploaded files asynchronously to extract metadata, perform OCR text extraction, conduct virus scanning, and generate detailed analysis reports.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white)
![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat&logo=redis&logoColor=white)

## ✨ Features

- 📤 **File Upload**: Drag-and-drop interface with multi-format support (images, PDFs, text files)
- 🔄 **Async Processing**: Background job queue using Bull and Redis for reliable processing
- 📊 **Metadata Extraction**:
  - EXIF data extraction from images (camera info, GPS, settings)
  - OCR text extraction from images and PDFs using Tesseract.js
- 🛡️ **Virus Scanning**: Mock virus scanner with simulated detection
- 📝 **Analysis Reports**: Comprehensive JSON-based reports with all extracted data
- 🔔 **Webhooks**: Automatic notifications when processing completes
- 💎 **Premium UI**: Modern dark theme with glassmorphism, gradients, and smooth animations
- 📱 **Responsive**: Mobile-friendly design

## 🏗️ Architecture

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   React     │◀─HTTP──▶│   NestJS     │◀────────│  PostgreSQL │
│  Frontend   │         │   Backend    │         │  Database   │
└─────────────┘         └──────────────┘         └─────────────┘
                              │
                              │ Queue Jobs
                              ▼
                        ┌──────────────┐
                        │    Redis     │
                        │  Job Queue   │
                        └──────────────┘
                              │
                              │
                              ▼
                        ┌──────────────┐
                        │  Processing  │
                        │   Workers    │
                        └──────────────┘
                         EXIF │ OCR │ Virus
```

### Data Flow

1. **Upload**: User uploads file via React UI → POST /upload
2. **Storage**: File saved to disk, record created in DB with UPLOADED status
3. **Queue**: Processing job added to Bull queue
4. **Process**: Worker picks up job, updates status to PROCESSING
   - Extracts EXIF metadata (images only)
   - Performs OCR text extraction (images/PDFs)
   - Runs mock virus scan
5. **Complete**: Status updated to COMPLETED/FAILED, webhook triggered
6. **Display**: UI polls for updates, displays final report

## 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)
- **PostgreSQL** (v15 or higher)
- **Redis** (v7 or higher)

### Quick Setup with Docker

For easy setup of PostgreSQL and Redis:

```bash
docker-compose up -d
```

## 📦 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd FileMetadataUploader
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Edit .env with your database credentials

# Start the backend
npm run start:dev
```

The backend will run on **http://localhost:3001**

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env
# Verify VITE_API_URL points to your backend

# Start the frontend
npm run dev
```

The frontend will run on **http://localhost:5173**

## ⚙️ Configuration

### Backend (.env)

```env
# Database Configuration
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=file_analysis

# Redis Configuration
REDIS_HOST=localhost
REDIS_PORT=6379

# Application Configuration
PORT=3001
NODE_ENV=development

# File Storage
UPLOAD_DIR=./uploads

# Webhook Configuration
WEBHOOK_URL=http://localhost:3001/webhook
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3001
```

## 🔌 API Endpoints

### Upload File
```http
POST /upload
Content-Type: multipart/form-data

Body: { file: <binary> }

Response: {
  "id": "uuid",
  "filename": "file-123456.jpg",
  "originalName": "photo.jpg",
  "size": 1234567,
  "mimeType": "image/jpeg",
  "status": "UPLOADED",
  "uploadedAt": "2024-01-01T00:00:00.000Z",
  "message": "File uploaded successfully and queued for processing"
}
```

### Get Analysis by ID
```http
GET /analysis/:id

Response: {
  "id": "uuid",
  "filename": "file-123456.jpg",
  "originalName": "photo.jpg",
  "mimeType": "image/jpeg",
  "size": 1234567,
  "status": "COMPLETED",
  "analysisReport": {
    "exifData": { ... },
    "ocrResult": { ... },
    "virusScan": { ... },
    "processedAt": "2024-01-01T00:00:00.000Z"
  },
  "uploadedAt": "2024-01-01T00:00:00.000Z",
  "processedAt": "2024-01-01T00:00:00.000Z"
}
```

### Get All Analyses
```http
GET /analysis

Response: [ { ... }, { ... } ]
```

### Webhook Endpoint
```http
POST /webhook

Body: {
  "fileId": "uuid",
  "status": "COMPLETED",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "summary": { ... }
}
```

## 🎨 UI Features

### File Upload
- Drag-and-drop zone with visual feedback
- File type validation (images, PDFs, text)
- Real-time upload progress indicator
- 50MB file size limit

### File List
- Grid layout with animated cards
- Status badges with icons:
  - 🔵 UPLOADED (blue)
  - 🟡 PROCESSING (yellow with spinner)
  - 🟢 COMPLETED (green with checkmark)
  - 🔴 FAILED (red with X)
- Auto-refresh every 3s for processing files
- File metadata preview

### Report Viewer
- Modal display with sections:
  - File Information
  - Virus Scan Results (Pass/Fail indicator)
  - EXIF Metadata (table format)
  - OCR Text (with copy-to-clipboard)
- Responsive design for mobile/desktop

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test              # Unit tests
npm run test:e2e      # End-to-end tests
npm run test:cov      # Coverage report
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🛠️ Development

### Backend Development

The backend uses NestJS with:
- **TypeORM** for database operations
- **Bull** for job queuing
- **Multer** for file uploads
- **Exifr** for EXIF extraction
- **Tesseract.js** for OCR
- **Axios** for webhook calls

Project structure follows NestJS module pattern:
```
src/
├── modules/
│   ├── upload/       # File upload handling
│   ├── analysis/     # Analysis retrieval
│   ├── processing/   # Background workers
│   └── webhook/      # Webhook notifications
├── common/
│   ├── enums/        # Status enums
│   └── interfaces/   # Shared interfaces
└── config/           # Configuration files
```

### Frontend Development

The frontend uses React with:
- **Vite** for fast development
- **TypeScript** for type safety
- **Axios** for API calls
- **Custom hooks** for polling

Component structure:
```
src/
├── components/
│   ├── FileUpload.tsx    # Upload interface
│   ├── FileList.tsx      # File grid display
│   ├── FileItem.tsx      # Individual file card
│   └── ReportViewer.tsx  # Analysis modal
├── services/
│   └── api.ts            # API client
├── hooks/
│   └── usePolling.ts     # Polling hook
└── types/
    └── index.ts          # TypeScript types
```

## 🐛 Troubleshooting

### PostgreSQL Connection Error
- Ensure PostgreSQL is running: `pg_isready`
- Check credentials in `.env`
- Verify database exists: `psql -U postgres -l`

### Redis Connection Error
- Ensure Redis is running: `redis-cli ping`
- Check Redis host/port in `.env`

### File Upload Fails
- Check `uploads/` directory exists and has write permissions
- Verify file size is under 50MB
- Ensure file type is supported

### Processing Stuck at UPLOADED
- Check Redis is running
- Verify backend logs for queue errors
- Restart backend to reinitialize worker

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- NestJS framework
- React and Vite teams
- OCR engine
- Bull queue library

## 📧 Support

For issues or questions, please create an issue in the repository.

---
