# Aakash Yadav — Portfolio Setup Guide
## Covers: Experiment 9 (MongoDB) & Experiment 10 (Deployment)

---

## PROJECT STRUCTURE

```
aakash-portfolio/
├── server.js           ← Express server (entry point)
├── seed.js             ← Populates MongoDB with your data
├── package.json
├── .env                ← Environment variables
├── models/
│   └── index.js        ← MongoDB schemas (Project, Experience, Skill, etc.)
├── routes/
│   └── api.js          ← All REST API endpoints (CRUD)
├── public/
│   ├── index.html      ← Your portfolio website
│   ├── css/style.css
│   └── js/main.js
└── admin/
    └── index.html      ← Admin panel to manage content
```

---

## EXPERIMENT 9 — CONNECTING TO MONGODB

### Step 1: Install MongoDB locally

**Windows:**
- Download from https://www.mongodb.com/try/download/community
- Run the installer, choose "Complete" setup
- MongoDB will run as a Windows Service automatically

**macOS:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Ubuntu/Linux:**
```bash
sudo apt-get install -y mongodb
sudo systemctl start mongodb
sudo systemctl enable mongodb
```

### Step 2: Install project dependencies
```bash
cd aakash-portfolio
npm install
```

### Step 3: Configure environment variables
Edit the `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=3000
ADMIN_PASSWORD=aakash2024
```
For MongoDB Atlas (cloud), replace MONGODB_URI with your Atlas connection string.

### Step 4: Seed the database with your data
```bash
npm run seed
```
This populates MongoDB with all your projects, skills, experience, and achievements from your resume.

You should see:
```
✅ Connected to MongoDB
Cleared existing data
✅ Database seeded successfully!
```

### Step 5: Start the development server
```bash
npm run dev       # with auto-restart (nodemon)
# or
npm start         # without auto-restart
```

### Step 6: View your portfolio
- Portfolio: http://localhost:3000
- Admin panel: http://localhost:3000/admin

### How MongoDB is used (Experiment 9 concepts)

| Operation | Route | Method |
|-----------|-------|--------|
| READ all projects | GET /api/projects | mongoose.find() |
| CREATE project | POST /api/projects | new Model().save() |
| UPDATE section | PATCH /api/sections/:id | findByIdAndUpdate() |
| DELETE project | DELETE /api/projects/:id | findByIdAndDelete() |

The admin panel at `/admin` lets you:
- ✅ Toggle portfolio sections on/off
- ✅ Add new projects with tech stack & highlights
- ✅ Add new experience/internships
- ✅ Add/delete skill categories
- ✅ Add/delete certifications & achievements

---

## EXPERIMENT 10 — DEPLOYMENT

### OPTION A: Deploy to Vercel (Recommended — Free)

Vercel works best for frontend. For the full-stack app, use this approach:

1. **Push to GitHub first:**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/aakashyadav24/portfolio.git
git push -u origin main
```

2. **Set up MongoDB Atlas (free cloud DB):**
- Go to https://cloud.mongodb.com
- Create a free M0 cluster
- Create a database user (username + password)
- Allow access from anywhere (0.0.0.0/0) in Network Access
- Copy the connection string: `mongodb+srv://username:password@cluster.mongodb.net/portfolio`

3. **Deploy to Vercel:**
```bash
npm install -g vercel
vercel login
vercel
```
When prompted, set environment variable:
```
MONGODB_URI = mongodb+srv://username:password@cluster.mongodb.net/portfolio
```

4. **Seed the cloud database:**
```
MONGODB_URI=mongodb+srv://... npm run seed
```

---

### OPTION B: Deploy to Render (Recommended for Node.js — Free)

1. Push to GitHub (step 1 from above)
2. Go to https://render.com → New Web Service
3. Connect your GitHub repo
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variables:** Add `MONGODB_URI` with Atlas connection string
5. Click "Create Web Service"
6. Your app is live at `https://your-app.onrender.com`

---

### OPTION C: Deploy to Railway (Easiest — Free tier)

1. Go to https://railway.app
2. Click "New Project" → Deploy from GitHub
3. Add a MongoDB plugin (built-in!)
4. Set `MONGODB_URI` = the Railway MongoDB URL
5. Deploy — done in 2 minutes!

---

## API ENDPOINTS REFERENCE

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/portfolio | All data combined |
| GET | /api/projects | All projects |
| POST | /api/projects | Add project |
| PUT | /api/projects/:id | Update project |
| DELETE | /api/projects/:id | Delete project |
| GET | /api/experience | All experience |
| POST | /api/experience | Add experience |
| DELETE | /api/experience/:id | Delete experience |
| GET | /api/skills | All skills |
| POST | /api/skills | Add skill category |
| DELETE | /api/skills/:id | Delete skill |
| GET | /api/achievements | All achievements |
| POST | /api/achievements | Add achievement |
| DELETE | /api/achievements/:id | Delete achievement |
| GET | /api/sections | All sections |
| PATCH | /api/sections/:id | Toggle visibility |

---

## QUICK START COMMANDS

```bash
npm install          # Install dependencies
npm run seed         # Populate database
npm run dev          # Start with hot-reload
npm start            # Start in production
```

---

## TESTING WITH POSTMAN (Experiment 8 reference)

Import these requests into Postman:

```
GET  http://localhost:3000/api/portfolio
GET  http://localhost:3000/api/projects
POST http://localhost:3000/api/projects
  Body (JSON):
  {
    "title": "My New Project",
    "description": "What it does",
    "techStack": ["Python", "TensorFlow"],
    "highlights": ["Built X", "Achieved Y"]
  }
DELETE http://localhost:3000/api/projects/:id
```

---

Built for Aakash Yadav | MCA (AI & ML), UPES | 2026
