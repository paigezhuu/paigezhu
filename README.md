# Personal Website Template

A modern, responsive, and dark-themed personal website template built with [Next.js](https://nextjs.org/) and Vanilla CSS. Perfect for students and developers to showcase their work.

## Features

- 🎨 **Premium Design**: Dark mode aesthetic with vibrant violet accents.
- 📱 **Responsive**: Looks great on mobile and desktop.
- ⚡ **Fast**: Built with Next.js App Router for optimal performance.
- 🛠️ **Easy to Customize**: Simple file structure and CSS variables.

## Getting Started

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

3.  **Open [http://localhost:3000](http://localhost:3000)** with your browser to see the result.

## Customization Guide

### 1. Update Personal Info
- **Home Page**: Edit `app/page.tsx` to change your name, subtitle, and "About Me" text.
- **Projects**: Edit the `projects` array in `app/projects/page.tsx` to add your own projects.
- **Resume**: Update `app/resume/page.tsx` with your education and experience.
- **Hobbies**: Edit `app/hobbies/page.tsx` to add your book rankings and other interests.

### 2. Change Colors
Open `app/globals.css` and modify the variables at the top:
```css
:root {
  --accent-primary: #6d28d9; /* Change this to your favorite color */
  /* ... */
}
```

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.
