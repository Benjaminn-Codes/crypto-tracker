# CryptoTrack

Live crypto portfolio tracker built with React + CoinGecko API.

## Features
- Live prices for top 50 coins, auto-refreshes every 60s
- Portfolio P&L, cost basis, avg buy price per coin
- Allocation chart, price charts (7d/30d/90d)
- Transaction history with per-trade P&L
- Market overview with 24h and 7d changes
- Data persists in localStorage

## Run locally
npm install && npm run dev

## Deploy to GitHub Pages

1. Create repo on GitHub named crypto-tracker
2. git init && git add . && git commit -m "init"
3. git remote add origin https://github.com/olaitannft/crypto-tracker.git
4. git push -u origin main
5. npm install --save-dev gh-pages
6. Add to package.json scripts: "predeploy": "npm run build", "deploy": "gh-pages -d dist"
7. npm run deploy
8. Go to repo Settings > Pages > Source: gh-pages branch

Live at: https://olaitannft.github.io/crypto-tracker/
