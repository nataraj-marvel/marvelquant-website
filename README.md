# MarvelQuant - Quantitative Trading Platform

A modern, professional quantitative trading platform dashboard built with Next.js, Tailwind CSS, and TypeScript.

![MarvelQuant Dashboard](./docs/preview.png)

## Features

- **Real-time Market Data**: Live price tickers and candlestick charts
- **Portfolio Management**: Track positions, P&L, and asset allocation
- **Trading Interface**: Execute trades with advanced order types
- **Analytics Dashboard**: Performance metrics and market analysis
- **Dark Theme**: Professional dark theme optimized for trading
- **Responsive Design**: Works on desktop and tablet devices

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom design tokens
- **Charts**: [Lightweight Charts](https://github.com/tradingview/lightweight-charts) (TradingView)
- **Tables**: [TanStack Table](https://tanstack.com/table)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nataraj-marvel/marvelquant-website.git
cd marvelquant-website
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
marvelquant-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   ├── components/
│   │   ├── ui/                 # Base UI components
│   │   ├── charts/             # Chart components
│   │   ├── tables/             # Table components
│   │   ├── layout/             # Layout components
│   │   └── widgets/            # Dashboard widgets
│   ├── lib/                    # Utilities and helpers
│   ├── hooks/                  # Custom React hooks
│   ├── store/                  # Zustand stores
│   ├── types/                  # TypeScript types
│   ├── data/                   # Mock data
│   └── styles/                 # Global styles
├── public/                     # Static assets
├── docs/                       # Documentation
└── ...config files
```

## Design System

The project uses a comprehensive design token system with CSS custom properties:

### Colors

- **Background**: Dark gradient from `#0a0a0f` to `#2a2a3a`
- **Text**: White to muted grays
- **Accent**: Indigo (`#6366f1`) and Purple (`#8b5cf6`)
- **Semantic**: Green for success/buy, Red for danger/sell

### Typography

- **Sans**: Inter (UI text)
- **Mono**: JetBrains Mono (numbers, prices)

### Components

All components are built with:
- TypeScript for type safety
- Tailwind CSS for styling
- CVA (class-variance-authority) for variants
- Forwarded refs for accessibility

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run format   # Format code with Prettier
```

## Documentation

- [Architecture Plan](./docs/ARCHITECTURE.md) - Technical architecture and design decisions
- [Diagrams](./docs/DIAGRAMS.md) - Visual diagrams of the system

## Deployment

The project is optimized for deployment on [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/nataraj-marvel/marvelquant-website)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [TradingView](https://www.tradingview.com/) for Lightweight Charts
- [Vercel](https://vercel.com/) for hosting and deployment
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework