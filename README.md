# NCE Alarm Viewer

A full-stack application for viewing network alarms, built with Next.js (Frontend) and FastAPI (Backend).

## Features
- **Login**: Simple authentication (Demo mode).
- **Dashboard**: Quick access to alarm views.
- **All Alarms**: View a list of all simulated network alarms.
- **Power Alarms**: Filtered view for power-related alarms.
- **Report**: Generate a plain-text alarm report.

## Tech Stack
- **Frontend**: Next.js 14+ (App Router), TypeScript, Tailwind CSS
- **Backend**: Python FastAPI, Uvicorn

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- Python (v3.8 or later)

### 1. Setup Backend
Open a terminal and navigate to the `backend` directory:

```bash
cd backend
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

The API will run at `http://localhost:8001`.

### 2. Setup Frontend
Open a new terminal and navigate to the `frontend` directory:

```bash
cd frontend
npm install
npm run dev
```

The frontend will run at `http://localhost:3000`.

## Usage

1. Open `http://localhost:3000` in your browser.
2. Login with the demo credentials:
   - **Username**: `demo`
   - **Password**: `demo123`
3. Use the dashboard to navigate between views.

## Project Structure
```
.
├── backend/            # FastAPI Backend
│   ├── app.py          # Main application file
│   └── requirements.txt
└── frontend/           # Next.js Frontend
    ├── app/            # App Router pages
    ├── public/         # Static assets
    └── next.config.ts  # Next.js Config
```
