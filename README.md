<<<<<<< HEAD
# 🏛️ Cultural Heritage Preservation Platform

A production-ready, full-stack MERN application for preserving and celebrating India's cultural heritage — featuring role-based dashboards, interactive maps, digital archives, and a premium cultural UI.

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js, React Router, Tailwind CSS, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Auth | JWT + bcrypt |
| Maps | Leaflet.js |
| Storage | Cloudinary |
| Charts | Chart.js / react-chartjs-2 |
| Forms | React Hook Form |

---

## 📁 Project Structure

```
cultural-heritage-platform/
├── client/                  # React frontend
│   └── src/
│       ├── components/
│       │   ├── common/      # Reusable UI components
│       │   ├── layout/      # Navbar, Footer, Layouts
│       │   ├── map/         # Leaflet interactive map
│       │   └── dashboard/   # Dashboard-specific components
│       ├── context/         # AuthContext, ThemeContext
│       ├── hooks/           # Custom React hooks
│       ├── pages/           # All page components
│       │   └── dashboard/   # Role-based dashboard pages
│       ├── services/        # Axios API service layer
│       └── utils/           # Helpers, constants
└── server/                  # Express backend
    ├── config/              # DB + Cloudinary config
    ├── controllers/         # Route handlers
    ├── middleware/          # Auth, error, upload
    ├── models/              # Mongoose schemas
    ├── routes/              # Express routers
    └── utils/               # Helpers, APIFeatures
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or Atlas)
- npm v9+

### 1. Clone & Setup

```bash
git clone <repo-url>
cd cultural-heritage-platform
```

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MongoDB URI, JWT secret, Cloudinary keys
npm install
npm run seed    # Populate sample data
npm run dev     # Start backend on port 5000
```

### 3. Frontend Setup

```bash
cd client
npm install
npm start       # Start frontend on port 3000
```

---

## 🔑 Environment Variables

### Server (`server/.env`)

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/cultural_heritage
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
CLIENT_URL=http://localhost:3000
```

### Client (`client/.env`)

```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 👥 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@heritage.in | admin123 |
| Researcher | researcher@heritage.in | researcher123 |
| Visitor | visitor@heritage.in | visitor123 |

---

## 🎯 Features

### Public Features
- 🏛️ Browse heritage sites with advanced filtering
- 🗺️ Interactive Leaflet.js map showing monuments, museums, festivals
- 🎉 Festival discovery with cultural practices
- 🏛 Museum directory with opening hours & ticket info
- 🖼️ Multimedia gallery with lightbox
- 🎭 360° Virtual tours
- 📚 Digital archives (documents, manuscripts, audio, video)
- 🔍 Global search with suggestions

### Visitor Dashboard
- Bookmark heritage sites
- Browse all content
- View interactive map
- Download archives

### Researcher Dashboard
- Everything Visitor has +
- Upload heritage sites (with image upload)
- Submit museums & festivals
- Track submission status
- View personal analytics

### Admin Dashboard
- Manage all users (role changes, activation)
- Approve / Reject submissions with feedback
- Manage categories
- View platform analytics with charts
- Dashboard overview with Chart.js visualizations

---

## 📡 REST API Endpoints

| Module | Base URL | Methods |
|--------|----------|---------|
| Auth | `/api/auth` | register, login, logout, me |
| Heritage | `/api/heritage` | CRUD + approve + bookmark + like |
| Museums | `/api/museums` | CRUD + approve |
| Festivals | `/api/festivals` | CRUD + approve |
| Users | `/api/users` | CRUD + role + status |
| Categories | `/api/categories` | CRUD |
| Comments | `/api/comments` | CRUD |
| Archives | `/api/archives` | CRUD + download |
| Notifications | `/api/notifications` | get, mark read |
| Analytics | `/api/analytics` | stats, dashboard, researcher |

---

## 🔒 Security Features

- JWT authentication with httpOnly cookies
- bcrypt password hashing (12 rounds)
- Helmet.js security headers
- Rate limiting (200 req / 15 min)
- express-mongo-sanitize (NoSQL injection prevention)
- CORS configured for specific origin
- Input validation via express-validator

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Background | `#FFFFFF` |
| Buff (Primary) | `#F0DC82` |
| Dark Brown (Accent) | `#5C4033` |
| Soft Cream (Cards) | `#FFF8E7` |
| Charcoal (Text) | `#333333` |

UI features: Glassmorphism, soft shadows, rounded cards, smooth Framer Motion animations.

---

## 🤖 AI-Ready Placeholders

- `POST /api/analytics/ai/image-recognition` — Heritage identification
- `POST /api/analytics/ai/chatbot` — Heritage assistant
- `POST /api/analytics/ai/translate` — Multi-language support
- `GET /api/analytics/recommendations` — Smart recommendations

---

## 📋 License

MIT License — Free for academic and personal use.

---

*Built with ❤️ for preserving India's cultural heritage.*
=======
Cultural Heritage Preservation Platform

Discover India. Experience Its Heritage. Explore Its Legacy.

About the Project

India's heritage is a remarkable blend of ancient monuments, historic destinations, vibrant festivals, remarkable architecture, and diverse cultural traditions. Making these treasures accessible to people through digital technology can help connect travellers with the country's rich cultural identity.

The Cultural Heritage Preservation Platform is a student-developed digital tourism and heritage guide designed to help users explore India's cultural and historical attractions through a centralized platform.

The platform aims to promote Indian tourism by bringing information about historical places, monuments, museums, festivals, heritage images, and geographical locations into one accessible digital space. By presenting heritage information in an organized and engaging way, it seeks to make discovering India's cultural destinations easier for travellers, students, researchers, and heritage enthusiasts.

Beyond tourism, the project explores how digital platforms can support the preservation, accessibility, and wider visibility of India's valuable heritage resources.

Vision

To connect people with India's cultural identity through technology, encourage heritage exploration, and contribute to the digital preservation of the country's historical and cultural treasures.

Key Areas of the Platform

Historical Places and Monuments

Explore historically significant destinations, architectural landmarks, and monuments that represent India's rich past.

Festivals and Cultural Celebrations

Discover festivals and cultural celebrations that reflect India's regional diversity, traditions, and living heritage.

Museums

Explore museums that preserve historical artefacts, artistic achievements, archaeological discoveries, and cultural collections.

Heritage Gallery

View images of monuments, historical destinations, cultural landmarks, and places of heritage interest.

Maps and Location Guidance

Help users understand where heritage destinations are located and support their exploration of cultural and historical places.

Heritage Information

Provide an organized way to discover useful information about heritage destinations and cultural attractions.

Project Objectives

- Promote Indian tourism by improving the digital discovery of cultural and historical destinations.
- Support the digital documentation and preservation of heritage information about monuments, historical places, museums, and festivals.
- Make heritage resources easier to access and explore through a centralized platform.
- Encourage awareness of India's cultural diversity and historical significance.
- Support travellers in discovering destinations of cultural and historical interest.
- Explore the role of technology in connecting tourism, education, and heritage preservation.

Technology Stack

The project uses modern web technologies and development tools, including the technologies implemented in the application:

- HTML5 and CSS3
- JavaScript and TypeScript
- React.js
- Tailwind CSS
- Vite
- Git and GitHub
- Visual Studio Code

Project Preview

Screenshots of the implemented application will be added here to showcase its interface, heritage information pages, destination exploration, festivals, museums, gallery, and map-related features.

Why This Project Matters

Cultural heritage is an important part of India's identity, and tourism creates opportunities for people to experience and appreciate it.

This project explores a practical way to bring heritage information into the digital world. By combining destination discovery with organized cultural information, the platform aims to make India's heritage easier to explore while encouraging greater awareness of the places and traditions worth preserving.

Future Scope

Potential enhancements as the project evolves include:

- Expanding heritage destination coverage across Indian states.
- Providing richer information about monuments, museums, and festivals.
- Improving map-based destination discovery and travel guidance.
- Adding destination categories and more effective search options.
- Exploring multilingual heritage information for wider accessibility.
- Developing additional resources to support tourism planning and heritage awareness.

These are potential improvements and will be developed according to the project's progress.

Project Details

Project Title: Cultural Heritage Preservation Platform
Project Type: Academic Project
Domain: Cultural Heritage, Digital Tourism, and Web Development
Developer: Lingesh K
Institution: SKASC

Our Goal

Making India's heritage easier to discover, its history easier to access, and its cultural treasures more visible through digital technology.

---

Explore the heritage. Discover the destinations. Help preserve India's legacy for generations to come.
>>>>>>> f0d7e6b43b9bba6e00093b48deff66180b97a539
