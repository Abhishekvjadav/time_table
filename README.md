# TimeWise AI - Intelligent Timetable Management System

An advanced AI-powered timetable scheduling system built with Next.js, React, and Google Genkit. TimeWise AI automates the complex process of scheduling classes, managing resources, and resolving conflicts using sophisticated graph algorithms and artificial intelligence.

## 🎯 Core Features

- **Data Input & Validation**: Collect and validate data for faculty, subjects, classrooms, and sections with built-in integrity checks
- **Graph Construction**: Convert scheduling problems into graph representations for algorithmic processing
- **Edge Coloring Algorithm**: Apply advanced algorithms (Greedy Edge Coloring, Vizing's Algorithm, or DSATUR) to assign timeslots and rooms while preventing resource conflicts
- **Conflict Resolution**: Automatically detect and resolve scheduling conflicts with suggestions for manual adjustments when needed
- **Timetable Generation & Export**: Generate structured timetables exportable in PDF or Excel format
- **AI Chatbot Assistance**: Interactive AI chatbot for querying timetables, answering FAQs, and assisting with clash resolution
- **Interactive Dashboard**: Admin interface for viewing, editing, and managing timetables

## 📋 Project Structure

```
time_tabel/
├── src/
│   ├── ai/                        # AI and GenKit configuration
│   │   ├── dev.ts                # Development setup
│   │   ├── genkit.ts             # GenKit main configuration
│   │   └── flows/                # AI workflow definitions
│   │       ├── ai-chatbot-assistance.ts
│   │       └── resolve-scheduling-conflicts.ts
│   ├── app/                       # Next.js application pages
│   │   ├── layout.tsx            # Root layout
│   │   ├── page.tsx              # Home page
│   │   ├── globals.css           # Global styles
│   │   └── dashboard/            # Dashboard pages
│   │       ├── layout.tsx
│   │       ├── page.tsx
│   │       ├── chatbot/          # Chatbot interface
│   │       ├── input/            # Data input forms
│   │       └── timetable/        # Timetable view
│   ├── components/               # Reusable React components
│   │   ├── chatbot/              # Chatbot components
│   │   ├── dashboard/            # Dashboard components
│   │   └── ui/                   # UI component library
│   ├── hooks/                    # Custom React hooks
│   ├── lib/                      # Utility functions and data
│   └── assets/                   # Images and static files
├── docs/
│   └── blueprint.md              # Project specifications and design guidelines
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.mjs
└── apphosting.yaml
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Google GenKit account and API credentials
- Firebase credentials (if using Firebase backend)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd time_tabel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
   GENKIT_API_KEY=your_genkit_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```
   
   Or for AI development:
   ```bash
   npm run genkit:dev
   ```

   Open [http://localhost:9002](http://localhost:9002) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server with Turbopack on port 9002
- `npm run genkit:dev` - Start GenKit development server
- `npm run genkit:watch` - Start GenKit with file watching
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## 🛠️ Technology Stack

### Frontend
- **Framework**: [Next.js 15](https://nextjs.org/) - React meta-framework with SSR/SSG
- **UI Library**: [React 18](https://react.dev/)
- **Component Library**: Radix UI - Unstyled, accessible components
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Form Handling**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful icon library
- **Date Handling**: [date-fns](https://date-fns.org/)

### Backend & AI
- **AI Framework**: [Google Genkit](https://firebase.google.com/docs/genkit) - Framework for building AI-powered applications
- **Backend**: [Firebase](https://firebase.google.com/) - Realtime database and authentication
- **Runtime**: [tsx](https://tsx.is/) - TypeScript executor

### Development Tools
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Build Tool**: Next.js with Turbopack
- **Linting**: ESLint
- **CSS Processing**: PostCSS
- **Environment**: Node.js

## 🎨 Design System

### Color Palette
- **Primary**: Deep Purple (#673AB7) - Conveys professionalism and innovation
- **Background**: Light Grey (#F5F5F5) - Clean, neutral backdrop
- **Accent**: Bright Orange (#FF9800) - CTAs and key interactive elements

### Typography
- **Body Font**: 'Inter' (sans-serif) - Modern and readable
- **Headline Font**: 'Space Grotesk' (sans-serif) - Headlines and emphasized text

### Design Principles
- Clean and intuitive layout responsive across all screen sizes
- Subtle transitions and animations for user feedback
- Professional icons representing functions and data types
- Accessible components following WCAG guidelines

## 🔧 Key Components

### UI Components (`src/components/ui/`)
Pre-built Radix UI components including:
- Accordion, Alert, Avatar, Badge, Button
- Calendar, Card, Carousel, Checkbox
- Dialog, Dropdown Menu, Form, Input
- Popover, Progress, Radio Group
- Select, Sheet, Sidebar, Slider
- Table, Tabs, Textarea, Toast, Tooltip
- And more...

### Dashboard Components (`src/components/dashboard/`)
- **TimetableView**: Display and interact with generated timetables
- **ConflictResolver**: UI for resolving scheduling conflicts
- **NavLink**: Navigation component

### AI Flows (`src/ai/flows/`)
- **ai-chatbot-assistance.ts**: Chatbot query handling and responses
- **resolve-scheduling-conflicts.ts**: AI-powered conflict resolution logic

## 📖 Documentation

### 🎯 **[👉 START HERE: BACKEND_START_HERE.md](./BACKEND_START_HERE.md)** ⭐
Complete overview of what was built and next steps

### Quick Navigation
- **[Backend Files Inventory](./BACKEND_FILES_LIST.md)** - All files created
- **[Project Blueprint](./docs/blueprint.md)** - Project specifications

### Backend Implementation (Pick Your Path)
1. **Quick Overview** → [`BACKEND_START_HERE.md`](./BACKEND_START_HERE.md) (5 min)
2. **Visual Learner** → [`docs/backend-diagrams.md`](./docs/backend-diagrams.md) (15 min)
3. **Want to Code** → [`docs/backend-quickstart.md`](./docs/backend-quickstart.md) (20 min)
4. **Technical Deep Dive** → [`docs/backend.md`](./docs/backend.md) (45 min)

### Full Documentation
- **[Backend Summary](./docs/backend-summary.md)** - Implementation status
- **[Backend Structure](./docs/backend-structure.md)** - File organization
- **[Backend Services](./docs/services-overview.md)** - Services overview
- **[Implementation Checklist](./docs/implementation-checklist.md)** - Next steps
- **[Backend Configuration](./docs/backend-configuration.md)** - Setup guide

## 🚢 Deployment

### Google App Engine (via apphosting.yaml)
The project includes `apphosting.yaml` configuration for deployment to Google App Engine.

```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 TypeScript Configuration

The project uses strict TypeScript configuration for type safety. Some build errors are intentionally ignored during builds via `next.config.ts` for development flexibility.

```bash
# Run type checking
npm run typecheck
```

## 🔐 Environment Variables

Required environment variables (create `.env.local`):
- `NEXT_PUBLIC_FIREBASE_API_KEY` - Firebase API key
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID` - Firebase project ID
- `GENKIT_API_KEY` - Google GenKit API key

## 📄 License

This project is private and proprietary. All rights reserved.

## 👥 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Version**: 0.1.0  
**Last Updated**: November 2025
