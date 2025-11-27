# Collaborative Editor System

A real-time collaborative text editor built with Next.js, TypeScript, Express, and Socket.io.

## Project Structure

```
collab-editor-system/
├── client/          # Next.js client application
│   ├── app/         # App Router pages and components
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── ...
├── server/          # Express server with Socket.io
│   ├── src/         # Server source code
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── ...
└── README.md
```

## Installation

### Server

1. Navigate to the server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The server will run on `http://localhost:4000`

### Client

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The client will run on `http://localhost:3000`

## Usage

1. Open multiple browser tabs or windows to `http://localhost:3000`
2. Start typing in one tab - changes will be synced in real-time to all other tabs
3. The server logs connections and disconnections in the console

## Features

- Real-time collaboration using Socket.io
- TypeScript for type safety
- Modern UI with Tailwind CSS
- App Router in Next.js
- ESLint for code quality

## Build for Production

### Server

```bash
npm run build
npm start
```

### Client

```bash
npm run build
npm start
```
