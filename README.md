# 🌍 African Fintech Index

> A comprehensive research platform tracking financial technology development across Africa, providing insights into digital innovation, investment flows, and regulatory landscapes.

[![Deployment Status](https://img.shields.io/badge/Status-Deployed-brightgreen)](https://africanfintechindex.netlify.app)
[![Backend](https://img.shields.io/badge/Backend-Render-blue)](https://african-fintech-index.onrender.com)
[![Frontend](https://img.shields.io/badge/Frontend-Netlify-purple)](https://africanfintechindex.netlify.app)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Deployment](#-deployment)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [Research Partners](#-research-partners)
- [Troubleshooting](#-troubleshooting)

## 🎯 Overview

The African Fintech Index is a collaborative research initiative that provides comprehensive insights into the fintech ecosystem across African countries. The platform combines interactive data visualization, startup verification systems, and financial analytics to support research, policy-making, and investment decisions.

### Key Objectives
- 📊 **Data Visualization**: Interactive maps and charts showing fintech development
- 🏢 **Startup Directory**: Comprehensive database of African fintech companies
- 📈 **Analytics**: Financial metrics and trend analysis
- 🔍 **Research Support**: Academic and policy research tools

## ✨ Features

### 🗺️ Interactive Dashboard
- **Country Rankings**: Comprehensive fintech development scores
- **Interactive Maps**: Visual representation of fintech activity
- **Year-over-Year Analysis**: Historical trend tracking
- **Real-time Data**: Up-to-date financial metrics

### 🏢 Startup Management
- **Verification System**: Admin-controlled startup approval
- **Bulk Upload**: CSV/Excel file processing
- **Search & Filter**: Advanced startup discovery
- **Detailed Profiles**: Comprehensive company information

### 👥 User Management
- **Role-based Access**: Admin, Editor, and Viewer roles
- **Authentication**: Secure JWT-based login system
- **Admin Panel**: User verification and management
- **Email Notifications**: Automated user and startup notifications

### 📊 Analytics & Reporting
- **Financial Metrics**: Investment flows and funding data
- **Country Comparisons**: Side-by-side analysis tools
- **Export Functionality**: Data download capabilities
- **Custom Reports**: Tailored research outputs

## 🛠️ Technology Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **Node.js** with Express.js
- **TypeScript** for type safety
- **MongoDB Atlas** for database
- **JWT** for authentication
- **Nodemailer** for email notifications

### Infrastructure
- **Render** for backend hosting
- **Netlify** for frontend hosting
- **GitHub Actions** for CI
- **MongoDB Atlas** for database hosting

## 🚀 Quick Start

### Prerequisites
- Node.js 22.x
- npm or yarn
- MongoDB Atlas account
- Render account (for deployment)

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Telesphore-Uwabera/African-Fintech-Index.git
   cd African-Fintech-Index
   ```

2. **Install dependencies**
   ```bash
   # Install all dependencies (root, backend, frontend)
   npm run install:all
   ```

3. **Environment Configuration**
   ```bash
   # Backend environment variables
   cp backend/.env.example backend/.env
   
   # Frontend environment variables
   cp frontend/.env.example frontend/.env
   ```

4. **Start development servers**
   ```bash
   # Start both frontend and backend
   npm run dev
   
   # Or start individually
   npm run dev:frontend  # Frontend on http://localhost:5173
   npm run dev:backend   # Backend on http://localhost:5000
   ```

### Production Build

```bash
# Build both frontend and backend
npm run build

# Build individually
npm run build:frontend
npm run build:backend
```

## 📁 Project Structure

```
African-Fintech-Index/
├── .github/
│   └── workflows/
│       └── ci.yml             # Install and build check
├── backend/                    # Node.js + Express API
│   ├── src/
│   │   ├── routes/            # API routes
│   │   ├── models/            # MongoDB models
│   │   ├── middleware/        # Express middleware
│   │   ├── utils/             # Utility functions
│   │   └── index.ts           # Main server file
│   ├── dist/                  # Compiled JavaScript
│   └── package.json          # Backend dependencies
├── frontend/                   # React frontend (hosted on Netlify)
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Utility functions
│   │   └── types/            # TypeScript types
│   ├── public/               # Static assets
│   └── package.json          # Frontend dependencies
├── render.yaml                # Render Blueprint for the API
├── netlify.toml               # Netlify build and /api proxy
└── package.json              # Root workspace config
```

## 🌐 Deployment

### Current Deployment Status
- **Frontend**: [Netlify](https://africanfintechindex.netlify.app)
- **Backend**: [Render](https://african-fintech-index.onrender.com) web service `african-fintech-index`
- **Database**: MongoDB Atlas
- **CI**: GitHub Actions installs dependencies and builds the frontend and backend on every push to `main` and every pull request. Render deploys the API from `main` on its own. There is no deploy step in GitHub Actions.

### Deployment URLs
- **Live Application**: https://africanfintechindex.netlify.app
- **API Endpoint**: https://african-fintech-index.onrender.com
- **Health Check**: https://african-fintech-index.onrender.com/health

The browser calls `/api` on the Netlify site. `netlify.toml` and `frontend/public/_redirects` proxy those requests to the Render API. If Render assigns a different `onrender.com` host when the service is created, update both files to that host.

### Render service
Defined in `render.yaml`:

| Setting | Value |
| --- | --- |
| Type | Web service |
| Name | `african-fintech-index` |
| Runtime | Node |
| Plan | Free |
| Region | Oregon |
| Branch | `main` |
| Auto-deploy | On each commit to `main` |
| Node.js | `22.23.4` (`NODE_VERSION`; `engines` allows `22.x`, the same major line as the retired Azure workflow) |
| Build | `npm install --include=dev && npm run build:backend` |
| Start | `npm run start:backend` (`node dist/index.js` in `backend/`) |
| Health check | `/health` |
| Listen address | `0.0.0.0` and `process.env.PORT` (fallback `5000` for local development) |

Render sets `PORT` itself. Do not copy the old Azure value `PORT=5000`.

### First-time setup
After this Blueprint is on `main`, open:

https://dashboard.render.com/blueprint/new?repo=https://github.com/Telesphore-Uwabera/African-Fintech-Index

Use the Render account that should own the service, review the service, and fill in the secret environment variables. Do not commit their values.

| Variable | Required | Previously |
| --- | --- | --- |
| `MONGO_URI` | Yes | Azure application setting. MongoDB Atlas connection string. |
| `JWT_SECRET` | Yes | Azure application setting. Existing sessions were signed with this value. |
| `SMTP_USER` | For email | Azure application setting. |
| `SMTP_PASS` | For email | Azure application setting. |
| `SMTP_FROM` | For email | Azure application setting. |
| `TWILIO_ACCOUNT_SID` | For SMS | Azure application setting. |
| `TWILIO_AUTH_TOKEN` | For SMS | Azure application setting. |
| `TWILIO_PHONE_NUMBER` | For SMS | Azure application setting. |
| `ADMIN_PHONE` | No | Azure application setting. The code falls back to its built-in number when this is unset. |
| `ADMIN_CONTACT_EMAIL` | No | The code reads this name. Azure stored the address as `ADMIN_EMAIL`. The code falls back to its built-in address when this is unset. |

`NODE_ENV`, `NODE_VERSION`, `SMTP_HOST`, `SMTP_PORT`, and `TWILIO_SENDER_NAME` are set in `render.yaml`. `FRONTEND_URL` was an Azure setting and is not read by the server.

The same names and previous values are recorded in `azure-env-variables.json` and `backend/azure.yaml`. Those files are historical Azure configuration. Copy the values into the Render Dashboard, then rotate them, because they are already in the git history.

### Free-plan limits
The free web service spins down after 15 minutes without traffic. The next request waits about a minute while it starts.

Render blocks outbound SMTP on ports 25, 465, and 587 for free web services. The API is still configured for Gmail on port 587, so email notifications will not leave the free instance. SMS uses the Twilio HTTPS API and is not affected. MongoDB Atlas is not affected. A paid Render instance can open port 587 if email must keep using the current SMTP settings.

### Deployment process
1. Push to `main` runs the CI build.
2. Render builds the backend and starts it when that push lands on `main`.
3. Changes under `frontend/` still publish the React app to Netlify.
4. MongoDB Atlas stores the data. Render does not provision a database.

## 📚 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Startup Endpoints
- `GET /api/startups` - Get all verified startups
- `POST /api/startups` - Add new startup
- `PATCH /api/startups/:id/verify` - Verify startup (admin)
- `DELETE /api/startups/:id` - Delete startup

### Country Data Endpoints
- `GET /api/country-data` - Get country metrics
- `GET /api/country-data/years` - Get available years
- `POST /api/country-data/bulk` - Bulk upload data

### User Management Endpoints
- `GET /api/users` - Get all users (admin)
- `GET /api/users/unverified` - Get unverified users (admin)
- `PATCH /api/users/:id/verify` - Verify user (admin)

## 🤝 Contributing

We welcome contributions from researchers, developers, and fintech enthusiasts!

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow TypeScript best practices
- Write comprehensive tests
- Update documentation
- Follow the existing code style

## 🏛️ Research Partners

This project is a collaborative research initiative between:

### 🎓 Carnegie Mellon University
- **Location**: Pittsburgh, Pennsylvania, USA
- **Focus**: Computer Science & Engineering Excellence
- **Website**: [cmu.edu](https://www.cmu.edu)

### 🌍 Carnegie Mellon Africa
- **Location**: Kigali, Rwanda
- **Focus**: Technology Innovation Hub for Africa
- **Website**: [africa.engineering.cmu.edu](https://africa.engineering.cmu.edu)

### 🎓 University of the Witwatersrand
- **Location**: Johannesburg, South Africa
- **Focus**: Leading African Research Institution
- **Website**: [wits.ac.za](https://www.wits.ac.za)

### 💰 Funding
**Proudly funded by [AFRETEC NETWORK](https://afretec.org)**

## 🆘 Troubleshooting

### Common Issues

#### Development Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check Node.js version
node --version  # Should be 22.x

# Verify environment variables
cat backend/.env
cat frontend/.env
```

#### Deployment Issues
1. **Check GitHub Actions**: The CI workflow confirms that install and build succeed
2. **Render Dashboard**: Check the build and runtime logs for `african-fintech-index`
3. **MongoDB Atlas**: Verify `MONGO_URI` and that the Atlas network access allows the Render service
4. **Environment Variables**: Set every `sync: false` secret in the Render Dashboard before expecting the API to serve data
5. **Health check**: `GET /health` returns 200 without waiting for MongoDB. Database errors show up in the logs and on the API routes, not on `/health`

#### Build Issues
```bash
# Frontend build issues
cd frontend
npm run build

# Backend build issues
cd backend
npm run build
```

### Getting Help
- 📧 **Email**: fintech.research@wits.ac.za
- 📱 **Phone**: +27 11 717 1000
- 🏢 **Address**: 1 Jan Smuts Avenue, Braamfontein, Johannesburg

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **AFRETEC NETWORK** for funding support
- **Research Partners** for academic collaboration
- **Open Source Community** for the amazing tools and libraries
- **African Fintech Ecosystem** for providing valuable data and insights

---

**Last Updated**: November 2026  
**Version**: 1.0.0  
**Status**: Production Ready ✅

> Built with ❤️ for the African fintech community