# Une-Zip

A browser-based 2D puzzle game where players compete to solve daily puzzles in the shortest time.

## Game Overview

Une-Zip is a grid-based puzzle game where players must draw a continuous path connecting numbered checkpoints (1 to L) in sequence, covering every square in the grid. The challenge: complete the puzzle faster than other players!

## Game Rules

- **Grid**: N×M grid of squares (configurable size)
- **Checkpoints**: Numbers from 1 to L (configurable count)
- **Objective**: Draw a continuous path from checkpoint 1 to L
- **Constraints**:
  - Path cannot cross itself
  - Only move up, down, left, or right
  - Must visit checkpoints in sequential order (1→2→3→...→L)
  - Path must cover ALL squares in the grid
  - Cannot revisit cells

## Current Features

- Daily puzzle generation (same puzzle for all players)
- Interactive grid with path drawing
- Real-time timer
- Automatic puzzle validation and submission
- Leaderboard system
- Responsive design (works on mobile, tablet, and desktop)

## Planned Features

- LinkedIn authentication
- Social media sharing
- Puzzle history
- Friend comparisons
- Regional/Company leaderboards
- Achievement system

## Project Structure

```
une-zip/
├── backend/          # Backend API server
├── frontend/         # Frontend React application
├── docs/             # Documentation
├── requirement.md    # Original requirements
├── todos.md          # Development tasks and phases
└── README.md         # This file
```

## Getting Started

See [docs/setup_instructions.md](docs/setup_instructions.md) for detailed setup instructions.

## Contributing

This is a personal project, but suggestions and improvements are welcome!

## License

[Specify your license here]

## Acknowledgments

- Inspired by number path puzzles
- Built with modern web technologies
