# Enterprise Dashboard

A modern React-based enterprise dashboard application built with TypeScript, Redux, and Vite.

## Features

- **Authentication**: Complete auth flow with Redux state management
- **Dashboard**: Interactive dashboard with real-time data
- **Notifications**: Real-time notification system via WebSocket
- **Responsive Design**: Mobile-first approach with modern UI components
- **Type Safety**: Full TypeScript support
- **Testing**: Cypress for E2E testing, Storybook for component development

## Tech Stack

- **Framework**: React 18 with TypeScript
- **State Management**: Redux Toolkit
- **Routing**: React Router v6
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Testing**: Cypress, Storybook

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

### Storybook

```bash
npm run storybook
```

### Testing

```bash
npm run cypress:open
```

## Project Structure

```
src/
├── app/              # App-level configuration (store, hooks, providers)
├── features/         # Feature-based modules (auth, dashboard, notifications)
├── components/       # Reusable UI components (atoms, molecules, organisms, templates)
├── hooks/            # Custom React hooks
├── services/         # API and WebSocket services
├── utils/            # Utility functions
├── types/            # TypeScript type definitions
├── styles/           # Global styles and theme
└── pages/            # Page components
```


