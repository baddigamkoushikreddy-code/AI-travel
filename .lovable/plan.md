

# Smart AI Travel Planner — MVP Plan

## 🎨 Design Theme
- **Light pink and blue** color palette throughout
- Clean, modern, responsive UI
- Soft gradients and rounded cards

## Pages & Features

### 1. Landing Page
- Hero section with tagline and "Plan Your Trip" call-to-action
- Feature highlights (AI planning, smart suggestions, emergency support)
- Beautiful pink-blue gradient background

### 2. AI Trip Planner (Core Feature)
- **Input form** with:
  - Destination
  - Number of days
  - Budget range
  - Travel type (Solo / Family / Couple / Friends)
  - Mood (Adventure / Relax / Spiritual / Cultural)
  - AI model selection (Gemini / GPT)
- **AI-generated output**:
  - Day-wise itinerary with activities
  - Budget breakdown
  - Best travel timings
  - Activity suggestions
- Streaming AI response for real-time feel

### 3. Hotels & Restaurants Page
- Sample recommended hotels and restaurants for the destination
- Rating and budget filters
- Card-based layout with redirect booking links

### 4. Booking Integration Page
- Sections for Flights, Trains, Buses, Cabs
- Redirect links to popular booking platforms (MakeMyTrip, IRCTC, RedBus, Uber, etc.)
- Price comparison style layout

### 5. Emergency Support Page
- SOS-style button UI
- List of emergency numbers (police, ambulance, fire)
- "Share Location" button (uses browser share API)
- Nearby hospitals/police info (static/placeholder for now)

### 6. Navigation
- Top navbar with links to all pages
- Mobile-responsive hamburger menu

## Backend
- Lovable Cloud edge function for AI itinerary generation using Lovable AI (Gemini model)
- Streaming responses for the trip planner

## What's NOT in this version
- User authentication / saved trips
- Live maps / GPS tracking
- Real traffic data
- Actual booking APIs (redirect links only)

