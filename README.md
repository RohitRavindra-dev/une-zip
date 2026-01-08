# Une-Zip 

A browser-based 2D puzzle game where players compete to solve daily puzzles in the shortest time. Connect with LinkedIn, compete on leaderboards, and share your achievements!

## 🎮 Game Overview

Une-Zip is a grid-based puzzle game where players must draw a continuous path connecting numbered checkpoints (1 to L) in sequence, covering every square in the grid. The challenge: complete the puzzle faster than your friends!

### Game Rules

- **Grid**: N×M grid of squares (configurable size)
- **Checkpoints**: Numbers from 1 to L (configurable count)
- **Objective**: Draw a continuous path from checkpoint 1 to L
- **Constraints**:
  - Path cannot cross itself
  - Only move up, down, left, or right
  - Must visit checkpoints in sequential order (1→2→3→...→L)
  - Path must cover ALL squares in the grid
  - Cannot revisit cells

## 🚀 Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework with SSR/SSG capabilities
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **HTML5 Canvas API** - For smooth path drawing and grid rendering
- **Zustand** - Lightweight state management for game state

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **NextAuth.js** - Authentication (LinkedIn OAuth 2.0)
- **Prisma** - Type-safe ORM for database access

### Database
- **PostgreSQL** - Relational database for users, puzzles, leaderboards
- **Prisma Client** - Database query builder

### Deployment
- **Vercel** - Hosting and deployment platform (optimized for Next.js)
- **Vercel Postgres** or **Supabase** - Managed PostgreSQL database

### Additional Tools
- **date-fns** - Date manipulation for daily puzzle generation
- **zod** - Runtime type validation
- **react-share** - Social media sharing functionality

## 📋 Features

### Core Features
- ✅ Daily puzzle generation (same puzzle for all players)
- ✅ Interactive grid with path drawing
- ✅ Real-time timer
- ✅ Puzzle validation
- ✅ Leaderboard system
- ✅ LinkedIn authentication
- ✅ Social media sharing
- ✅ Resume game state (same day)
- ✅ Configurable grid size and checkpoint count

### Planned Features
- Friend comparisons
- Puzzle history
- Achievement system
- Difficulty levels

## 🏗️ Project Structure

```
une-zip/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Auth routes
│   │   ├── api/               # API routes
│   │   │   ├── auth/         # Authentication endpoints
│   │   │   ├── puzzles/      # Puzzle generation & retrieval
│   │   │   ├── leaderboard/  # Leaderboard endpoints
│   │   │   └── game/         # Game state endpoints
│   │   ├── game/              # Game page
│   │   ├── leaderboard/       # Leaderboard page
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── game/             # Game-specific components
│   │   │   ├── Grid.tsx      # Grid component
│   │   │   ├── PathDrawer.tsx # Path drawing logic
│   │   │   └── Timer.tsx     # Timer component
│   │   ├── ui/               # Reusable UI components
│   │   └── layout/           # Layout components
│   ├── lib/                  # Utility functions
│   │   ├── game/             # Game logic
│   │   │   ├── puzzle-generator.ts  # Puzzle generation
│   │   │   ├── path-validator.ts    # Path validation
│   │   │   └── solver.ts            # Puzzle solver (for validation)
│   │   ├── db/               # Database utilities
│   │   └── utils/            # General utilities
│   ├── types/                # TypeScript types
│   └── styles/               # Global styles
├── prisma/
│   ├── schema.prisma         # Database schema
│   └── migrations/           # Database migrations
├── public/                   # Static assets
├── .env.example              # Environment variables template
├── .cursorrules              # Cursor AI rules
└── README.md                 # This file
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- PostgreSQL database (local or cloud)
- LinkedIn Developer Account (for OAuth)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd une-zip
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Fill in your environment variables:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/unezip"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key-here"
   LINKEDIN_CLIENT_ID="your-linkedin-client-id"
   LINKEDIN_CLIENT_SECRET="your-linkedin-client-secret"
   ```

4. **Set up the database**
   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Development Approach

### Puzzle Generation Strategy

1. **Backtracking Algorithm**: Use a backtracking approach to generate valid puzzles
   - Start with a random valid path covering all cells
   - Place checkpoints along the path at strategic points
   - Ensure the puzzle has a unique solution (or very few solutions)
   - Validate puzzle difficulty (solvable in reasonable time)

2. **Daily Puzzle System**:
   - Generate puzzle based on current date (seed)
   - Store puzzle in database with date as key
   - Cache puzzle for the day
   - Generate new puzzle at midnight UTC

3. **Puzzle Validation**:
   - Server-side validation of submitted solutions
   - Check path continuity
   - Verify checkpoint order
   - Ensure all cells are covered
   - Prevent path crossing

### Database Schema (High Level)

- **User**: id, linkedinId, name, email, image, createdAt
- **Puzzle**: id, date, gridSize, checkpointCount, gridData, solution
- **GameSession**: id, userId, puzzleId, startTime, endTime, pathData, completed
- **Leaderboard**: userId, puzzleId, completionTime, rank, createdAt

### API Endpoints

- `GET /api/puzzles/today` - Get today's puzzle
- `POST /api/game/start` - Start a game session
- `POST /api/game/submit` - Submit solution
- `GET /api/leaderboard` - Get leaderboard for today's puzzle
- `GET /api/game/session` - Get current user's game session

## 🚢 Deployment

### Vercel Deployment

1. **Push to GitHub/GitLab**
2. **Import project in Vercel**
3. **Configure environment variables**
4. **Deploy**

### Database Setup

- Use Vercel Postgres or Supabase for managed PostgreSQL
- Run migrations: `npx prisma migrate deploy`

### Environment Variables

Set all required environment variables in Vercel dashboard:
- `DATABASE_URL`
- `NEXTAUTH_URL` (production URL)
- `NEXTAUTH_SECRET`
- `LINKEDIN_CLIENT_ID`
- `LINKEDIN_CLIENT_SECRET`

## 📝 Development Notes

- Puzzle generation is the most complex part - ensure algorithms are efficient
- Test puzzle solvability before serving to users
- Implement proper error boundaries in React
- Use optimistic updates for better UX
- Cache puzzle data appropriately
- Monitor API rate limits (especially LinkedIn OAuth)

## 🤝 Contributing

This is a personal project, but suggestions and improvements are welcome!

## 📄 License

[Specify your license here]

## 🙏 Acknowledgments

- Inspired by number path puzzles
- Built with modern web technologies

---

**Note**: This project is designed to be a clean, production-ready application. All code should follow best practices, be well-tested, and ready for deployment.

