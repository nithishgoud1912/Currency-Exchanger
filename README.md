# React Currency Converter

A modern, fast, and responsive Currency Converter application built with React and Vite. It provides real-time currency exchange rates and allows users to easily convert amounts between a wide array of global currencies.

## Features

- **Real-Time Exchange Rates**: Fetches live currency data via a free API (`@fawazahmed0/currency-api`).
- **Interactive UI**: Clean, glassmorphism-styled interface that works well on all devices.
- **Quick Swap**: A convenient button to instantly swap the "From" and "To" currencies.
- **Reusable Components**: Built using modular React components and a custom `useCurrencyInfo` hook for clean separation of logic.
- **Fast Development**: Powered by Vite for lightning-fast hot module replacement (HMR).

## Tech Stack

- **Framework**: [React](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: React Hooks (`useState`, `useEffect`, `useId`)

## Project Structure

- `src/hooks/useCurrency.js` - Custom hook for fetching the currency exchange rates.
- `src/components/InputBox.jsx` - Reusable UI component for the currency input fields and dropdowns.
- `src/App.jsx` - Main application logic, state management, and layout composition.
- `CODE_EXPLANATION.md` - In-depth technical documentation of the codebase.

## Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd currency
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173/` (or whichever port Vite assigns).

## Note on the API

This project uses a free CDN-hosted API for currency exchange rates. No API key is required to run the application locally.
