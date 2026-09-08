# ✈️ FlightOps AI – frontend 
# FlightOps AI – Frontend

A modern, responsive frontend for the **FlightOps AI Decision Support Platform**, designed for airline operations teams to monitor flight operations, review operational data, and support decision-making through AI-assisted workflows.

Built with **React.js, Vite, and Tailwind CSS**, the application provides an enterprise-style **Operations Control Center (OCC)** interface with modular components for flight monitoring, fleet status, weather information, airport status, NOTAM analysis, operational alerts, reporting, and AI operations.



# Features

- Secure Login Interface
- Modern Operations Dashboard
- Responsive Sidebar Navigation
- Flight Operations Overview
- Fleet Status Monitoring
- Weather Information Panel
- Airport Status Monitoring
- Recent Operational Alerts
- NOTAM Overview Panel
- Flight Statistics Dashboard
- AI Operations Workspace (UI)
- Reports & Analytics Interface
- Settings Page
- Responsive Design for Desktop and Tablet

---


🛠️ Tech Stack

| Technology | Purpose |
|----....-----|----....-|
| React.js | Frontend Framework |
| Vite | Fast Development Build Tool |
| JavaScript (ES6+) | Application Logic |
| Tailwind CSS | Styling |
| React Router | Client-side Routing |
| Axios | API Communication |
| Lucide React | Icons |
| CSS3 | Additional Styling |

## 🏗️ System Architecture

The FlightOps frontend follows a component-based React architecture and communicates with the Flask backend through REST APIs.

```text
                 Flight Operations User
                          │
                          ▼
                  React.js Frontend
                          │
          ┌───────────────┼────────────────┐
          │               │                │
          ▼               ▼                ▼
      Dashboard       Flight Ops       AI Operations
          │               │                │
          └───────────────┼────────────────┘
                          │
                     Axios / REST
                          │
                          ▼
                   Flask REST API
                          │
             ┌────────────┼────────────┐
             ▼            ▼            ▼
          Database      OFP/NOTAM    AI Services
                         Processing

## 📁 Project Structure

```text
flightops-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── DashboardCards.jsx
│   │   ├── FlightMap.jsx
│   │   ├── FlightStatistics.jsx
│   │   ├── FlightTable.jsx
│   │   ├── FleetStatus.jsx
│   │   ├── NotamPanel.jsx
│   │   ├── RecentAlerts.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TopBar.jsx
│   │   ├── WeatherPanel.jsx
│   │   └── AirportStatus.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Login.jsx
│   │   ├── Flights.jsx
│   │   ├── Reports.jsx
│   │   ├── Settings.jsx
│   │   ├── OFPParser.jsx
│   │   ├── NotamParser.jsx
│   │   └── AIOperations.jsx
│   │
│   ├── layouts/
│   │   └── Layout.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
└── README.md




## 🎨 User Interface

The frontend is designed to replicate a modern airline Operations Control Center (OCC), providing aviation personnel with a clean, intuitive interface for monitoring operational activities.

Current interface includes:

- Professional dashboard layout
- Responsive navigation sidebar
- Operations KPI cards
- Weather monitoring
- Fleet status overview
- Airport status panel
- Flight statistics
- Recent operational alerts
- AI Operations workspace
- Reports section
- Settings page


## 🔐 Authentication

The frontend includes a secure login interface that communicates with the Flask backend using JWT (JSON Web Tokens).

Authentication flow:

1. User enters credentials.
2. Login request is sent to the backend API.
3. Backend validates credentials.
4. JWT access token is returned.
5. Token is stored securely.
6. User is redirected to the dashboard.



markdown

## 🔗 Backend Integration

The frontend communicates with a Flask REST API using HTTP/JSON requests.

### Authentication Endpoints

```http

POST /api/auth/register

POST /api/auth/login

Future endpoints include:

```http
GET /api/dashboard
GET /api/flights
GET /api/notams
POST /api/ofp/upload
POST /api/notam/upload
GET /api/reports
```

# Installation

Clone the repository:

 bash
git clone https://github.com/modupeolakareem11/flightops-frontend.git
```

Navigate into the project:

```bash
cd flightops-frontend
```

Install dependencies:

```bash
npm install


Start the development server:

```bash
npm run dev


The application will be available at:

text
http://localhost:5173
```

to:

```markdown

## 📌 Project Status

### Completed

- Frontend architecture

- Responsive OCC dashboard

- Navigation system

- Login interface

- Dashboard component structure

- Weather panel

- Fleet status monitoring

- Airport status panel

- Flight statistics

- Recent operational alerts

- AI Operations workspace UI

- Reports interface

- Settings interface

### In Progress

- Frontend/backend authentication integration

### Planned

- OFP Parser integration

- ICAO NOTAM Parser integration

- AI Decision Engine

- Interactive Flight Map

- Weather API integration

- Route Conflict Detection

- Flight Delay Prediction

- Fuel Optimization

- Operational Risk Scoring

- Live Flight Tracking

- Role-Based Access Control

- Production database integration

- Cloud deployment

 👩‍💻 Author

*Modupeola Kareem*

AI Engineer | Full-Stack Developer | Doctoral student (DBA)

Specializing in:

- Artificial Intelligence
- Flight Operations Systems
- Decision Support Platforms
- Large Language Models (LLMs)
- Retrieval-Augmented Generation (RAG)
- React.js
- Flask
- Python


