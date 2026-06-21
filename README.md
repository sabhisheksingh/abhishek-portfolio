# Abhishek Singh Personal Portfolio

A stunning, modern, one-page personal portfolio website for Abhishek Singh, a Computer Science Engineering fresher specializing in Data Science, Machine Learning, and Full-Stack Development.

## Features

- **Modern UI**: Dark-first, card-based layout with glassmorphism and subtle glow effects.
- **Dynamic Animations**: Custom typewriter effect, scroll reveals, and hover micro-interactions.
- **Responsive**: Fully responsive mobile-first design that looks great on all devices.
- **Optimized for Vercel**: Ready for immediate static deployment via Vercel.

## Tech Stack

- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS v3
- **Icons:** Lucide React & Custom SVGs
- **Fonts:** Google Fonts (Space Grotesk, Inter, JetBrains Mono)

## Installation

```bash
git clone https://github.com/sabhisheksingh/abhishek-portfolio.git
cd abhishek-portfolio
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

1. Push your code to your GitHub repository.
2. Log in to [Vercel](https://vercel.com).
3. Click **Add New** > **Project**.
4. Import your GitHub repository (`abhishek-portfolio`).
5. Vercel will automatically detect Vite and use `npm run build`.
6. Click **Deploy**.

The project includes a `vercel.json` configuration file, so no manual settings are required!

## Environment Variables

This project currently does not require sensitive environment variables. If you integrate with external services in the future, document them in `.env.example` and set them in your deployment dashboard.
