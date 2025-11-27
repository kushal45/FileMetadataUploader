1. Problem Statement
Build a file analysis system where users can upload files via a frontend UI, with the backend processing these files asynchronously to extract metadata, perform a mock virus scan, and generate a final analysis report.
2. Functional Requirements
Your solution should include:
• Web UI for file uploads and viewing report status.
• Backend API to accept multipart uploads.
• File storage (Local folder or S3).
• Asynchronous background processing using a queue system.
• Metadata extraction:
   – EXIF extraction for images.
   – OCR text extraction for PDFs or images.
• Simulated virus scanning (introduce a delay + random pass/fail).
• Generate a final JSON-based 'File Analysis Report'.
• Webhook endpoint that the backend calls when processing is complete.
• UI must show uploaded files, status, and final report.
3. Technical Requirements
Your implementation must include:
• Backend: Node.js/Express
• Frontend: React / Vue.
• Queue worker for async tasks.
• Database of your choice (MongoDB/Postgres/MySQL).
• The backend should expose:
   – POST /upload
   – GET /analysis/:id
   – POST /webhook
• Store status transitions in DB (UPLOADED → PROCESSING → COMPLETED/FAILED).
• Code must be structured, modular, and production-like.
4. Deliverables
Submit the following:
• Source code (GitHub repository preferred).
• README with setup instructions.
• Architecture overview (short explanation).
• Screenshots or screen recording of the working UI.
5. Expectations
Your solution should demonstrate clarity in design, proper use of async background processing, clean APIs, frontend usability, and an understanding of real-world backend processing flows.
