# ✈️ FlightOps AI – Frontend

A modern and responsive frontend for the FlightOps AI Decision Support Platform, designed to help airline operations teams monitor flights, analyze operational data, and make intelligent decisions using Artificial Intelligence.

Built with React.js, vite, and Tailwind CSS, this application provides a professional Operations Control Center (OCC) dashboard with a clean, enterprise-grade user experience.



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



#🔗 Backend Integration

The frontend connects to a Flask REST API.

Main authentication endpoints:

```http
POST /api/auth/register
POST /api/auth/login
```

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



## 📈 Future Enhancements

Planned features include:

- PDF OFP Upload
- ICAO NOTAM Parser
- Interactive Flight Map
- AI Decision Engine
- Weather API Integration
- Route Conflict Detection
- Flight Delay Prediction
- Fuel Optimization
- Operational Risk Scoring
- Live Flight Tracking
- Role-Based Access Control
- PostgreSQL Production Database
- Deployment to Vercel and Render

---

## 📌 Project Status

Current Status:

- ✅ Frontend architecture completed
- ✅ Responsive dashboard completed
- ✅ Navigation system implemented
- ✅ Login interface completed
- ✅ Backend authentication integration in progress

Upcoming Milestones:

- Connect frontend login to Flask backend
- JWT authentication
- OFP Parser
- NOTAM Parser
- AI Decision Engine
- Flight Map
- Reports
- Deployment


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


