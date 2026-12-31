# CyberShield – Cybersecurity Incident Management System

## 1. Project Overview

CyberShield is a web-based cybersecurity incident management application designed to help monitor, manage, and analyse security incidents through a centralized dashboard.

The application provides an interface for tracking incidents, monitoring network status, viewing analytics, and reviewing incident activity.

The project is deployed using Docker containers on an AWS EC2 instance, with an automated CI/CD pipeline implemented using GitHub Actions.

## 2. Key Features

- **Dashboard:** Overview of incident statistics and security status.
- **Incident Management:** Create, view, and update cybersecurity incidents.
- **Network Monitoring:** Visual representation of network devices and their status.
- **Analytics:** Visual summaries of incident data.
- **Activity Log:** Displays incident-related activity based on available timestamps.
- **Settings:** Application settings interface.
- **Responsive Interface:** Modern cybersecurity-themed user interface.

## 3. Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Backend | Node.js |
| Backend Framework | Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Containerization | Docker |
| Web Server | Nginx |
| Cloud Deployment | AWS EC2 |
| CI/CD | GitHub Actions |
| Source Code Management | Git and GitHub |
| Container Registry | Docker Hub |

## 4. Project Structure

```text
Cybersecurity-Incident-Management/
│
├── .github/
│   └── workflows/
│       └── deploy.yml
│
├── backend/
│   ├── models/
│   │   └── Incident.js
│   ├── routes/
│   │   └── incidentRoutes.js
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── pages/
│   │   │   ├── ActivityLog.jsx
│   │   │   ├── Analytics.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Incidents.jsx
│   │   │   ├── Network.jsx
│   │   │   └── Settings.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## 5. Prerequisites

Install the following tools before running the project locally:

- Node.js and npm
- Git
- Docker Desktop
- MongoDB Atlas account
- Visual Studio Code (recommended)

## 6. Local Installation and Execution

### Clone the Repository

```bash
git clone https://github.com/arya8848/Cybersecurity-Incident-Management.git
cd Cybersecurity-Incident-Management
```

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend development server:

```bash
npm run dev
```

The backend runs on port 5000.

### Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite starts the frontend development server. Open the local URL displayed in the terminal.

## 7. Docker Containerization

Docker is used to package the frontend and backend into separate containers.

### Build Backend Image

```bash
docker build -t cybershield-backend ./backend
```

### Build Frontend Image

```bash
docker build -t cybershield-frontend ./frontend
```

### Run Containers

The application uses a Docker network to allow communication between its containers.

```bash
docker network create cybershield-network
```

Backend:

```bash
docker run -d \
  --name cybershield-backend \
  --network cybershield-network \
  --env-file ./backend/.env \
  cybershield-backend
```

Frontend:

```bash
docker run -d \
  --name cybershield-frontend \
  --network cybershield-network \
  -p 80:80 \
  cybershield-frontend
```

## 8. Docker Hub

The Docker images are published to Docker Hub:

- Backend: `aryaarya48/cybershield-backend:latest`
- Frontend: `aryaarya48/cybershield-frontend:latest`

## 9. CI/CD Pipeline Using GitHub Actions

The project uses GitHub Actions to automate the deployment process.

The workflow is configured in:

```text
.github/workflows/deploy.yml
```

### Pipeline Workflow

1. A code change is pushed to the GitHub repository.
2. GitHub Actions automatically triggers the deployment workflow.
3. The workflow builds the backend and frontend Docker images.
4. The images are pushed to Docker Hub.
5. GitHub Actions connects to the AWS EC2 instance through SSH.
6. The latest images are pulled onto the EC2 instance.
7. The application containers are restarted with the updated images.
8. The deployed application becomes available through the EC2 public IP.

Sensitive credentials are configured through GitHub repository secrets and are not stored in the source code.

## 10. AWS EC2 Deployment

The application is deployed on an AWS EC2 Ubuntu server.

**Deployment URL:** http://13.239.26.129

The EC2 instance hosts the Docker containers:

- `cybershield-frontend`
- `cybershield-backend`

The frontend is accessible through HTTP on port 80. The backend communicates with MongoDB Atlas.

## 11. Testing and Verification

The following areas were tested:

- Application accessibility.
- Incident creation and updates.
- Incident severity and status changes.
- Dashboard statistics.
- Analytics updates.
- Activity Log updates.
- Navigation across application pages.
- Docker container deployment.
- Automated GitHub Actions workflow execution.
- Live application availability on AWS EC2.

## 12. Project Limitations

- The Network page provides an illustrative network monitoring interface and does not represent data collected from live network sensors.
- The Activity Log displays incident-related timestamp information and is not a complete historical audit-trail system.

## 13. Conclusion

CyberShield demonstrates the development and deployment of a cybersecurity incident management application using modern web technologies and DevOps practices.

The project integrates React, Node.js, MongoDB Atlas, Docker, Docker Hub, AWS EC2, and GitHub Actions to demonstrate application development, containerization, automated deployment, and cloud hosting.

## 14. Project Links

- **GitHub Repository:** https://github.com/arya8848/Cybersecurity-Incident-Management
- **Live Application:** http://13.239.26.129
- **Docker Hub:** https://hub.docker.com/u/aryaarya48

