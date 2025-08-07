# Excel Analytics Platform

A web-based platform for uploading, analyzing, and visualizing Excel data with interactive charts, user authentication, notifications, and more.

## Features
- Upload and parse Excel files
- Interactive data visualization (Bar, Line, Pie, Area, Radar, Bubble, Gauge, TreeMap charts)
- User authentication (Auth0)
- Save and manage chart history
- User profile management
- Notification system
- Export charts

## Getting Started

### Prerequisites
- Node.js (v16 or higher recommended)
- pnpm (or npm/yarn)

### Installation
```bash
# Install dependencies (frontend & backend)
pnpm install
cd server
pnpm install

Environment Variables
Create a .env file in the root directory with the following:

VITE_AUTH0_DOMAIN=your-auth0-domain
VITE_AUTH0_CLIENT_ID=your-auth0-client-id
VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback
VITE_API_URL=http://localhost:3001