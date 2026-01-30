# CoinGecko Visualizer CLI

A  Node.js command-line tool to visualize and analyze cryptocurrency data using the CoinGecko API.

## Features

- **Market Overview**: Top coins by market cap.
- **Price Check**: Live prices for specific coins.
- **Interactive Charts**: ASCII price history charts in your terminal.
- **Advanced Analytics**: Daily returns, volatility, and correlation matrix for top coins.
- **Universal Compatibility**: Works in Git Bash and other terminals.

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

Start the interactive menu:
```bash
npm start
```

### Configuration
You can override defaults using environment variables (`.env` file) or CLI arguments:
- `CURRENCY` / `--currency`: e.g., `usd` (default), `eur`.
- `CG_API_KEY` / `--apiKey`: Your CoinGecko API key.

Example: `npm start -- --currency eur`

## Requirements

- **Node.js** (v16 or higher)
- **npm**
