# Une-Zip Architecture Documentation

## Tech Stack

### Frontend
- **Next.js 14** (App Router) - React framework with SSR/SSG capabilities
- **React 18** - UI library
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **HTML5 Canvas API** - For smooth path drawing and grid rendering
- **Zustand** - Lightweight state management for game state

### Backend
- **Node.js** with **Express** or **Next.js API Routes** - Serverless API endpoints
- **Prisma** - Type-safe ORM for database access

### Database
- **PostgreSQL** - Relational database for puzzles and leaderboards
- **Prisma Client** - Database query builder

### Deployment
- **Vercel** - Hosting and deployment platform (optimized for Next.js)
- **Vercel Postgres** or **Supabase** - Managed PostgreSQL database

### Additional Tools
- **date-fns** - Date manipulation for daily puzzle generation
- **zod** - Runtime type validation

## Project Structure

```
une-zip/
├── backend/
│   ├── src/
│   │   ├── routes/              # API route handlers
│   │   │   ├── puzzles.ts       # Puzzle endpoints
│   │   │   ├── game.ts          # Game submission endpoints
│   │   │   └── leaderboard.ts   # Leaderboard endpoints
│   │   ├── services/            # Business logic
│   │   │   ├── puzzle-generator.ts  # Puzzle generation
│   │   │   ├── path-validator.ts    # Path validation
│   │   │   └── solver.ts            # Puzzle solver (for validation)
│   │   ├── db/                  # Database utilities
│   │   │   └── client.ts        # Prisma client
│   │   └── types/               # TypeScript types
│   ├── prisma/
│   │   ├── schema.prisma        # Database schema
│   │   └── migrations/          # Database migrations
│   ├── .env.example             # Environment variables template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/                 # Next.js App Router pages
│   │   │   ├── page.tsx         # Home/Game page
│   │   │   ├── leaderboard/     # Leaderboard page
│   │   │   └── layout.tsx       # Root layout
│   │   ├── components/          # React components
│   │   │   ├── game/           # Game-specific components
│   │   │   │   ├── Grid.tsx    # Grid component
│   │   │   │   ├── PathDrawer.tsx # Path drawing logic
│   │   │   │   └── Timer.tsx  # Timer component
│   │   │   ├── ui/             # Reusable UI components
│   │   │   └── layout/         # Layout components
│   │   ├── lib/                # Utility functions
│   │   │   ├── api/            # API client functions
│   │   │   └── utils/          # General utilities
│   │   ├── store/              # State management (Zustand)
│   │   ├── types/              # TypeScript types
│   │   └── styles/             # Global styles
│   ├── public/                 # Static assets
│   ├── .env.example            # Environment variables template
│   └── package.json
├── docs/
│   ├── architecture.md         # This file
│   └── setup_instructions.md   # Setup instructions
├── requirement.md              # Original requirements
├── todos.md                    # Development tasks
├── .cursorrules                # Cursor AI rules
└── README.md                   # Project overview
```

## Development Approach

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

### Database Schema

#### Puzzles Table
- `id` (UUID, Primary Key)
- `date` (Date, Unique) - Puzzle date (YYYY-MM-DD)
- `gridSize` (JSON) - {rows: number, cols: number}
- `checkpointCount` (Integer) - Number of checkpoints (L)
- `gridData` (JSON) - 2D array representing the grid with checkpoint positions
- `solution` (JSON) - Array of {row, col} coordinates representing the solution path
- `createdAt` (Timestamp)

#### Leaderboard Table
- `id` (UUID, Primary Key)
- `puzzleId` (UUID, Foreign Key -> Puzzles.id)
- `username` (String) - User's chosen username (from localStorage for MVP)
- `completionTime` (Integer) - Time in milliseconds
- `country` (String, Optional) - User's country
- `email` (String, Optional) - User's email
- `company` (String, Optional) - User's company
- `createdAt` (Timestamp)
- Index on: `puzzleId`, `completionTime`

### API Endpoints

#### Puzzle Endpoints
- `GET /api/puzzles/today`
  - Returns today's puzzle
  - Response: `{ id, gridSize, checkpointCount, gridData }`
  - Note: Does not return solution

#### Game Endpoints
- `POST /api/game/submit`
  - Body: `{ puzzleId, username, path, completionTime, country?, email?, company? }`
  - Validates path and stores leaderboard entry
  - Response: `{ success: boolean, message: string, rank?: number }`

#### Leaderboard Endpoints
- `GET /api/leaderboard?puzzleId={id}&limit={number}`
  - Returns leaderboard for specific puzzle
  - Response: `{ entries: Array<{username, completionTime, rank, country?, company?}> }`

### Frontend State Management

- **Game State** (Zustand store):
  - Current puzzle data
  - Current path (array of coordinates)
  - Timer state (started, paused, elapsed time)
  - Game status (playing, completed, error)
  - Username (from localStorage)

- **Local Storage**:
  - Username
  - Optional: country, email, company
  - Timer state (for persistence across refreshes)

### Path Drawing Implementation

1. **Grid Rendering**: Use HTML5 Canvas for smooth rendering
2. **Mouse/Touch Events**: Track user input for path drawing
3. **Validation**: Client-side validation before submission
   - Check path continuity
   - Verify checkpoint order
   - Ensure all cells covered
   - Prevent crossing

4. **Visual Feedback**:
   - Highlight current path
   - Show checkpoint numbers
   - Indicate invalid moves

### Auto-Submit Flow

1. User completes path (all cells covered, reached checkpoint L)
2. Client validates path locally
3. Timer pauses automatically
4. Submit to backend API
5. Backend validates path against solution
6. If valid: Store leaderboard entry, return rank
7. If invalid: Return error message
8. Display completion message with rank

## Security Considerations

- Validate all inputs server-side
- Sanitize user data before storing
- Implement rate limiting on API endpoints
- Protect against common vulnerabilities (XSS, CSRF, SQL injection)
- Use parameterized queries (Prisma handles this)

## Performance Considerations

- Cache puzzle data for the day
- Optimize puzzle generation algorithms
- Minimize re-renders in React components
- Use efficient data structures for path validation
- Index database queries appropriately
- Implement pagination for leaderboards

## Future Enhancements

See `todos.md` for backlog items including:
- LinkedIn authentication
- Social media sharing
- Puzzle history
- Regional/Company leaderboards
- Achievement system
