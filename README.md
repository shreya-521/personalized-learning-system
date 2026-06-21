# 📚 Personalized Learning System

A Next.js web application that creates personalized learning roadmaps, tracks your progress, and provides subject assessments.

## ✨ Features

- **User Onboarding** — Enter your name, age, contact details, and preferred learning time
- **Custom Roadmaps** — Generate week-by-week learning plans for any subject
- **Dashboard** — Track enrolled subjects and overall progress
- **Assessments** — Take subject tests to evaluate your knowledge

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) — version **18 or higher** (LTS recommended)
- npm (comes with Node.js)

You can verify your versions with:
```bash
node -v
npm -v
```

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd personalized-learning-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in your browser**
   ```
   http://localhost:3000
   ```

That's it! The app will be running locally. 🎉

## 📁 Project Structure

```
personalized-learning-system/
├── app/                  # Next.js App Router pages
│   ├── page.tsx          # Home / landing page
│   ├── user-info/        # User registration form
│   ├── subject-info/     # Subject & roadmap generation
│   ├── dashboard/        # Learning dashboard
│   └── test/             # Subject assessments
├── components/           # Reusable UI components
├── hooks/                # Custom React hooks
├── lib/                  # Utility functions
├── public/               # Static assets
└── styles/               # Global styles
```

## 🛠 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at `localhost:3000` |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server (after build) |
| `npm run lint` | Run ESLint checks |

## 🧰 Tech Stack

- **Framework** — [Next.js 15](https://nextjs.org/)
- **Language** — TypeScript
- **Styling** — Tailwind CSS
- **UI Components** — Radix UI + shadcn/ui
- **Charts** — Recharts
- **Forms** — React Hook Form + Zod validation

## 🤝 Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Make your changes and commit (`git commit -m 'Add your feature'`)
4. Push to your branch (`git push origin feature/your-feature`)
5. Open a Pull Request
