# InvestTrack - Personal Investment Portfolio Manager

InvestTrack is a modern, secure, and feature-rich web application designed to help you track your personal investments across various asset classes. Built with React, TypeScript, and Firebase, it offers real-time data synchronization across devices and live stock price updates.

## 🚀 Features

-   **Dashboard**: Get a bird's-eye view of your Net Worth, Asset Allocation, and daily performance.
-   **Asset Classes**:
    -   **Stocks**: Track equity holdings with live price updates from DSEBD (Dhaka Stock Exchange).
    -   **Mutual Funds**: Manage your mutual fund units and NAV.
    -   **Fixed Income**: Track FDRs, DPS, and Sanchaypatras (Govt. Savings Certificates).
    -   **Cash**: Monitor liquid cash across different wallets/accounts.
-   **Live Price Sync**: Fetches real-time stock prices (uses a proxy during development for CORS support).
-   **Secure Cloud Storage**: All data is stored securely in **Google Firestore**, isolated per user.
-   **Authentication**: Secure Email/Password login via **Firebase Authentication**.
-   **Data Export/Import**: Export your portfolio data to Excel for offline backup.
-   **History Tracking**: Automatically tracks your Net Worth history over time.

## 🛠️ Tech Stack

-   **Frontend**: React, Vite, TypeScript
-   **Styling**: TailwindCSS v4, Lucide-React (Icons)
-   **Charts**: Recharts
-   **Backend**: Firebase (Auth, Firestore)
-   **Utils**: SheetJS (Excel export), clsx

## 📋 Prerequisites

-   Node.js (v18 or higher recommended)
-   npm or yarn
-   A Firebase account (Google account)

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd investmet-tracking-app
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Firebase Configuration
You need to set up a Firebase project to handle Authentication and Database.

1.  Go to the [Firebase Console](https://console.firebase.google.com/).
2.  **Create a Project**: Give it a name (e.g., `invest-track`).
3.  **Enable Authentication**:
    -   Go to **Build** > **Authentication**.
    -   Click **Get Started**.
    -   Enable **Email/Password** provider.
4.  **Enable Firestore Database**:
    -   Go to **Build** > **Firestore Database**.
    -   Click **Create Database**.
    -   Start in **Test Mode** (allows read/write for development).
    -   Choose a location close to you.
5.  **Get Configuration**:
    -   Go to **Project Settings** (Gear icon).
    -   Scroll down to **Your apps**.
    -   Click the **</>** icon (Web).
    -   Register the app (hosting optional for now).
    -   Copy the `firebaseConfig` object.

### 4. Configure Environment Variables
Create a `.env` file in the root directory (copy from `.env.example` if available) and fill in your Firebase details:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

*Alternatively, you can delete `src/firebase.ts` contents and paste your config object directly there (not recommended for public repos).*

## 🏃‍♂️ Running Locally

Start the development server:

```bash
npm run dev
```

-   Open your browser at `http://localhost:5173`.
-   **Note on Live Prices**: The app uses a Vite Proxy to fetch data from `dsebd.org`. This works **only** during local development (`npm run dev`).

## 📦 Building for Production

To create a production-ready build:

```bash
npm run build
```

This will create a `dist` folder with optimized assets.

## ☁️ Deployment (Firebase Hosting)

To host this app on Firebase:

1.  **Install Firebase Tools**:
    ```bash
    npm install -g firebase-tools
    ```

2.  **Login to Firebase**:
    ```bash
    firebase login
    ```

3.  **Initialize Hosting**:
    ```bash
    firebase init hosting
    ```
    -   Select your project.
    -   What do you want to use as your public directory? -> `dist`
    -   Configure as a single-page app (write all urls to /index.html)? -> `Yes`
    -   Set up automatic builds and deploys with GitHub? -> `No` (unless you want to)

4.  **Deploy**:
    ```bash
    npm run build
    firebase deploy
    ```

**Important**: The Live Price proxy defined in `vite.config.ts` will **NOT** work in production deployment (Firebase Hosting serves static files). For production live pricing, you would need a Cloud Function or a proper backend API.

## 🔒 Security Rules (Firestore)

To secure your data, update your Firestore Security Rules in the Firebase Console:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```
