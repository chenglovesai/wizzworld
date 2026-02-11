# Financial Life Simulator

A web-based life simulation game where players make daily financial decisions over a 100+ day progression. The game combines realistic financial scenarios with stat management, mini-games, and competitive elements.

## Features

- **100+ Day Progression**: Navigate through daily financial scenarios
- **Three Core Stats**: Manage Wealth, Happiness, and Knowledge
- **Stock Market**: Buy and sell stocks to grow your portfolio
- **Mini-Games**: Play games to boost happiness and earn rewards
- **Learning Center**: Expand financial knowledge through articles and tutorials
- **Bank System**: Save money, earn interest, and take loans
- **Marketplace**: Purchase items to boost happiness
- **Global Leaderboard**: Compete with other players
- **Achievement System**: Unlock achievements as you progress

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Game Mechanics

### Daily Scenarios
Each day, you'll face a financial decision that affects your Wealth, Happiness, and Knowledge stats.

### Stat Management
- **Wealth**: Your primary stat - the goal is to maximize this
- **Happiness**: If it drops below 30% for 3+ days, you'll lose $10/day
- **Knowledge**: Higher knowledge unlocks better financial decisions

### Features Unlock
- Day 5: Stock Market
- Day 10: Learning Center (advanced content)
- Day 15: Bank Loans
- Day 25: Marketplace

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management with persistence

## Project Structure

```
├── app/              # Next.js app directory
├── components/       # React components
├── lib/             # Game data generators
├── store/           # Zustand state management
├── types/           # TypeScript type definitions
└── public/          # Static assets
```

## Development

### Build for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

## License

MIT
