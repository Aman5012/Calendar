# Interactive Wall Calendar Component

A polished, highly responsive, and interactive React calendar component built to mirror a physical wall calendar aesthetic. Clean structure, minimized codebase, and lightning-fast thanks to the lightweight vanilla CSS implementation!

## 🚀 Features
- **Wall Calendar Aesthetic:** Features a cinematic free-solo climber hero image anchoring the date grid below.
- **Smart Range Selection:** Simply click start and end dates to highlight ranges dynamically using `date-fns`.
- **Integrated Storage Notes:** Easily jot down notes for the month or write memos specifically tied to your highlighted date range. Everything is automatically persisted in your `localStorage`.
- **Month/Year Dropdown Navigation:** Hover and click on the current month name above the calendar to effortlessly skip through years and months via a cleanly animated dropdown.
- **Micro-CSS Architecture:** Uses advanced grouping and shorthands, keeping the main style file highly optimized and professionally minimized (Under 80 lines of CSS!).

## 🛠️ Tech Stack
- Frontend Framework: **React 19**
- Build Tool: **Vite**
- Styling: **Vanilla CSS variables and shorthands**
- Packages: `lucide-react` (icons) & `date-fns` (time processing)

## 💻 Getting Started

1. Set up your installation dependencies from the main directory:
```bash
npm install
```

2. Start the local Vite development server:
```bash
npm run dev
```

3. Enjoy navigating! The interface reacts cleanly to scaling (so be sure to resize your browser to see how beautifully it shifts into its mobile-stacked view).
