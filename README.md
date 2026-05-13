# 🥗 MealAI — AI Meal Planner

A full-stack Health Tech application that generates a **personalized 7-day pantry-aware meal plan** powered by Gemini AI and CalorieNinjas.

## ✨ Features

| # | Feature | Description |
|---|---------|-------------|
| C01 | Dietary Preference Form | Set health goals, diet type, cuisine preferences |
| C02 | Allergy & Pantry Input | Avoid allergens, build meals from your pantry |
| C03 | AI Meal Plan Generator | Gemini AI generates a complete 7-day plan |
| C04 | Recipe Card Viewer | Expandable recipes with ingredients & instructions |
| C05 | Calorie & Macro Tracker | CalorieNinjas-powered food logging |
| C06 | Shopping List | Auto-generated, categorized, checkable |
| C07 | Weekly Progress Chart | Chart.js bar/stacked charts with daily logging |

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite |
| Styling | TailwindCSS v3 |
| Charts | Chart.js + react-chartjs-2 |
| Routing | React Router DOM |
| Storage | LocalStorage |
| Backend | Node.js + Express |
| AI | Gemini API (gemini-2.5-flash) |
| Nutrition | CalorieNinjas API v1 |

## 🚀 Quick Start

### 1. Clone & Install

```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Configure API Keys

Edit `server/.env`:

```env
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
CALORIENINJAS_API_KEY=your_calorieninjas_api_key_here
CLIENT_URL=http://localhost:5173
```

**Get your keys:**
- **Gemini API**: https://aistudio.google.com/
- **CalorieNinjas**: https://calorieninjas.com/api

### 3. Start Development Servers

**Terminal 1 — Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd client
npm run dev
```

### 4. Open the App

Visit → **http://localhost:5173**

## 📁 Project Structure

```
AI Meal Planner/
├── client/                    # React frontend
│   ├── src/
│   │   ├── components/        # UI components
│   │   ├── pages/             # Route pages
│   │   ├── hooks/             # Custom hooks
│   │   └── services/          # API client
│   └── ...
├── server/                    # Node.js backend
│   ├── routes/                # Express routes
│   ├── controllers/           # Business logic
│   ├── services/              # Claude + Nutritionix
│   └── server.js              # Entry point
└── README.md
```

## 🗺 7-Step User Flow

1. **Set Health Goals** → Choose weight loss, muscle gain, etc.
2. **Enter Preferences** → Diet type, cuisine, calorie target
3. **Add Allergies & Pantry** → Allergens to avoid, ingredients you have
4. **Generate Meal Plan** → Gemini AI creates your 7-day plan
5. **Browse Recipes** → Expand any meal to see full recipe
6. **Track Nutrition** → Log meals, view macro progress
7. **View Weekly Chart** → Log daily and chart your progress

## 🔑 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/mealplan/generate` | Generate 7-day AI meal plan |
| POST | `/api/mealplan/substitution` | Get allergy-safe substitution |
| POST | `/api/nutrition/lookup` | Look up food nutrition |
| POST | `/api/nutrition/macros` | Get macro breakdown for a meal |
| GET | `/api/nutrition/search` | Search food items |
| GET | `/api/health` | Server health check |

## 💾 LocalStorage Keys

| Key | Contents |
|-----|----------|
| `mealPlan` | Full 7-day meal plan from Gemini |
| `userProfile` | Dietary preferences and targets |
| `todayLog` | Today's food log |
| `weeklyProgress` | 7-day progress data |
