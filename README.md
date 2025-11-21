# Prac Chatbot

A full-stack RAG (Retrieval-Augmented Generation) chatbot application that allows users to upload PDF documents and chat with them using AI.

## 🚀 Features

-   **PDF Upload**: Upload PDF documents to be processed.
-   **Document Processing**: Automatically splits, chunks, and embeds PDF content.
-   **Vector Search**: Uses Qdrant for efficient similarity search.
-   **AI Chat**: Uses OpenAI to answer questions based on the uploaded documents.
-   **Queue System**: Uses BullMQ (Redis) for background processing of large files.

## 🛠️ Tech Stack

### Backend (`/server`)
-   **Runtime**: Node.js
-   **Framework**: Express.js
-   **AI/ML**: LangChain, OpenAI API
-   **Database**: Qdrant (Vector DB)
-   **Queue**: BullMQ (Redis)
-   **File Handling**: Multer

### Frontend (`/client`)
-   **Framework**: React (Vite)
-   **Styling**: Tailwind CSS
-   **Icons**: Lucide React
-   **Routing**: React Router DOM

### Infrastructure
-   **Docker**: Used for running Redis and Qdrant services.

## 📂 Project Structure

```
prac-chatbot/
├── client/                 # React Frontend
│   ├── src/
│   └── ...
├── server/                 # Express Backend
│   ├── config/             # Configuration (DB, OpenAI, Queue)
│   ├── controllers/        # Route logic
│   ├── routes/             # API Routes
│   ├── workers/            # Background workers
│   ├── uploads/            # Temporary storage for uploads
│   ├── index.js            # Server entry point
│   └── worker.js           # Worker entry point
└── docker-compose.yml      # Docker services (Redis, Qdrant)
```

## 🏁 Getting Started

### Prerequisites
-   Node.js (v18+)
-   Docker & Docker Compose
-   OpenAI API Key

### 1. Start Infrastructure
Start the required services (Redis and Qdrant) using Docker:
```bash
docker-compose up -d
```

### 2. Backend Setup
Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```env
PORT=5000
OPENAI_API_KEY=your_openai_api_key_here
```

Start the API server:
```bash
npm run dev
```

Start the Worker process (in a separate terminal):
```bash
npm run dev:worker
```

### 3. Frontend Setup
Navigate to the client directory and install dependencies:
```bash
cd ../client
npm install
```

Start the development server:
```bash
npm run dev
```

## 🔌 API Endpoints

### `POST /upload/pdf`
Uploads a PDF file for processing.
-   **Body**: `form-data` with key `pdf` (File)
-   **Response**: Job ID and status.

### `GET /chat`
Queries the chatbot.
-   **Query Params**: (Currently hardcoded in controller for demo purposes, can be extended)
-   **Response**: AI generated answer based on uploaded documents.

## 📜 License
ISC
