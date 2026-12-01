# KrishiConnect — React frontend migration

This is a frontend-only React + Bootstrap implementation based on the uploaded `KC wt1.rar` project and the feature set reviewed from `KrishiConnect.zip`.

## Requirements
- Node.js 18 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build for static hosting

```bash
npm run build
```

The deployable static site is generated in `dist/`.

## What is included
- React application shell and responsive Bootstrap foundation
- Dashboard and farmer profile
- Soil-test input and preliminary rule-based observations
- Dedicated guided disease/symptom case workflow with crop photo preview and local case history
- Input-planning calculator for seed and fertilizer reference quantities, with explicit local-verification cautions
- Crop Health planner with stage timelines and a local farm diary
- Farmer AI chat interface with browser voice input/output, crop image preview and transparent local demo responses
- Live current weather and seven-day forecast using Open-Meteo geocoding and forecast APIs
- Government scheme summaries and official links
- Soil library adapted from KrishiConnect's soil categories
- Market information hub with official AGMARKNET, data.gov.in and Karnataka market links
- Light/dark theme and browser-local persistence

## Important frontend-only boundaries
- Weather requests use public Open-Meteo endpoints directly from the browser. Open-Meteo documents a no-key, CORS-enabled free API for non-commercial use; attribution is included in the UI.
- KrishiConnect's Ai calls for crop recommendation, input suggestions, crop planning and image diagnosis are **not** called from the browser. Ai says API keys must not be embedded in frontend bundles; a trusted backend proxy is required. Farmer AI and the disease module therefore provide transparent local guidance and symptom logging, not a live LLM or image classifier.
- KrishiConnect's Karnataka KRAMa mandi import scrapes an HTML report from its backend. Browser CORS access has not been verified, so this frontend does not claim those values are live. It links to official market portals instead.
- Scheme details are summaries for navigation only. Verify eligibility, benefits and deadlines on official portals.
- Profile, crop plans, soil entries and diary records are stored in LocalStorage on this device. This is not secure authentication or cloud sync. Do not store passwords, bank details or sensitive personal information.
- Crop plans use indicative durations and generic tasks adapted from KrishiConnect's planner library. They are not crop-variety-specific agronomic prescriptions.

## Migration notes
- Original uploaded archives are not modified.
- KrishiConnect's backend, MySQL schema, admin panel, password/JWT authentication and API secrets are intentionally not copied into this static frontend.
- React is used for the application UI; Bootstrap is imported in `src/main.jsx`; custom styling is in `src/style.css`.


## KrishiConnect feature coverage notes
- Crop recommendation: preliminary local soil/farm-context screening in Soil Analysis; not a trained AI prediction.
- Crop planner: crop duration, stage timeline, generic task prompts, reminder preferences and browser-saved plans.
- Disease diagnosis: symptom intake, photo preview, possible-cause checklist and saved cases. No automated pathogen identification.
- Input suggestions: reference seed/fertilizer estimates adapted from KrishiConnect's static per-acre table. These are not universal agronomic rates. No pesticide dose or chemical recommendation is generated.
- Soil library, weather forecast/history, market source explorer and government scheme summaries are included.
- Backend-only functions (secure accounts, admin CRUD, server analytics, cross-device sync and protected AI calls) are intentionally excluded.


## React module structure

The application has been reorganized so each major screen is maintained in its own React page component:

- `src/pages/Dashboard.jsx`
- `src/pages/FarmerAI.jsx`
- `src/pages/SoilAnalysis.jsx`
- `src/pages/CropHealth.jsx`
- `src/pages/DiseaseDiagnosis.jsx`
- `src/pages/InputSuggestions.jsx`
- `src/pages/Weather.jsx`
- `src/pages/Market.jsx`
- `src/pages/GovernmentSchemes.jsx`
- `src/pages/SoilLibrary.jsx`
- `src/pages/Profile.jsx`

Shared UI elements are in `src/components/Shared.jsx`; navigation definitions are in `src/navigation.js`; shared browser-storage/date helpers are in `src/utils.js`. `src/App.jsx` remains the main application shell that selects which page to display.

### Run locally

Install Node.js, open a terminal in this project folder, and run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite. This is a Vite + React app, so opening `index.html` directly by double-clicking it is not the supported way to run it.

## Login, languages and voice-first experience

- New users start at the Login / Farmer Registration screen. Register a local demo profile with a name and 10-digit mobile number; returning demo users can log in with the same number.
- The selected language is saved in browser LocalStorage and is shared across the project: Kannada, Hindi and English.
- The dashboard restores the original voice-first entry point. A spoken question is recognized and passed into Farmer AI automatically.
- Farmer AI supports voice input, typed questions, crop-photo preview and spoken replies. Speech locales are `kn-IN`, `hi-IN` and `en-IN`.
- Voice support depends on the browser/device. Use Chrome or Edge, allow microphone permission, and ensure the device has a voice installed for the chosen language.
- Login is a frontend-only demo, not secure authentication. No OTP, backend account service or cloud profile sync is connected.
- The assistant currently uses local demonstration guidance. A live multilingual AI model and image diagnosis require a secure backend integration.

### Run the project

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). Do not open `index.html` directly; this project uses React and Vite.
