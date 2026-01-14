# Boss Frontend (React + TypeScript)

Frontend application built with React, TypeScript, and Vite.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` file

3. Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable components
│   ├── pages/         # Page components
│   ├── services/      # API services
│   ├── types/         # TypeScript type definitions
│   ├── utils/         # Utility functions
│   ├── App.tsx        # Main App component
│   ├── App.css        # App styles
│   ├── main.tsx       # Entry point
│   └── index.css      # Global styles
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
├── vite.config.ts     # Vite configuration
└── index.html         # HTML template
```

## Environment Variables

See `.env.example` for required environment variables.

## Tech Stack

- React 18
- TypeScript
- Vite
- Axios
- React Router DOM
