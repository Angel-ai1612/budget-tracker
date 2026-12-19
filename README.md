# Budget Tracker – Smart Expense Prediction App

## 📌 Overview

Budget Tracker is a mobile application designed to help users manage their monthly expenses using real-time tracking, interactive visualizations, and machine learning–based predictions. The app allows users to set budgets, categorize expenses, and receive intelligent warnings to avoid overspending.

This project demonstrates the integration of mobile app development, data visualization, and predictive analytics to solve real-world financial management problems.

---

## 🚀 Features

* Animated intro and onboarding screen
* Monthly budget setup and tracking
* Customizable expense categories (Food, Shopping, Subscriptions, etc.)
* Add, edit, and delete expenses
* Real-time animated pie chart visualization
* Monthly historical spending charts
* Machine learning–based overspending prediction
* Smart alerts and personalized suggestions
* Light mode and dark mode support
* Custom animated icons and modern UI

---

## 🛠️ Tech Stack

### Frontend

* Flutter / React Native (cross-platform mobile development) / Typescript
* Chart visualization libraries

### Backend

* Firebase / Node.js

### Database

* Firestore / SQLite (local storage + cloud sync)

### Machine Learning

* Time-series forecasting model (Linear Regression / LSTM)
* Python-based ML pipeline

---

## 📊 How It Works

1. User sets a monthly budget.
2. Expenses are added and categorized.
3. Charts update in real time to show spending distribution.
4. Historical data is stored and analyzed.
5. The ML model predicts end-of-month expenses.
6. The app sends warnings and suggestions if overspending is likely.

---

## 🧠 Machine Learning Module

The ML system analyzes past expense data to:

* Predict total monthly spending
* Estimate overspending risk
* Generate budget recommendations

The model improves over time as more user data becomes available.

---

## 🎯 Project Goals

* Promote responsible spending habits
* Provide predictive financial insights
* Deliver a smooth and engaging user experience

---

## 🔮 Future Enhancements

* Bank account integration
* AI financial assistant chatbot
* Cross-device cloud synchronization
* Advanced analytics dashboard

---

## 👨‍💻 Author

Developed as a mini project for academic purposes.

---

## 📄 License

This project is for educational use only.

## Develop this checkout

The checked-in client uses Expo Router, React Native and TypeScript. `package.json` specifies `pnpm@9.12.0`, and `pnpm-lock.yaml` records dependency resolutions. With that pnpm version installed, run from the repository root:

```bash
pnpm install --frozen-lockfile
pnpm dev
```

The combined development script starts the Node server and Expo web development server. Its Metro command uses POSIX shell parameter expansion (`${EXPO_PORT:-8081}`); on Windows, run it in a compatible shell such as Git Bash or WSL. The default Expo web port is 8081. Server configuration and optional authentication/database setup are described in `server/README.md`.

The client stores budget and expense data through AsyncStorage. Backend integration and device behavior should be verified separately before relying on cross-device persistence.

## Validate changes

```bash
pnpm check
pnpm lint
pnpm test
pnpm build
```

These commands run TypeScript checks, Expo lint, Vitest and the server bundle build respectively. `pnpm build` bundles `server/_core/index.ts`; it does not produce an Android or iOS release. Use `pnpm android` or `pnpm ios` to start the relevant Expo development workflow and test on a configured device or simulator.
