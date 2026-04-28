import { fmt, fmtPct } from '../utils/api'

export default function PortfolioSummary({ holdings, prices, total, cost }) {
  const pnl = total - cost
  const pnlPct = cost > 0 ? (pnl / cost) * 100 : 0

  const change24h = holdings.reduce((sum, h) => {
    const p = prices[h.id]
    if (!p) return sum
    const prev = p.current_price / (1 + (p.price_change_percentage_24h || 0) / 100)
    return sum + (h.amount * p.current_price) - (h.amount * prev)
  }, 0)

  let bestCoin = null, worstCoin = null
  holdings.forEach(h => {
    const p = prices[h.id]
    if (!p) return
    const chg = p.price_change_percentage_24h || 0
    if (!bestCoin || chg > (prices[bestCoin.id]?.price_change_percentage_24h || 0)) bestCoin = h
    if (!worstCoin || chg < (prices[worstCoin.id]?.price_change_percentage_24h || 0)) worstCoin = h
  })

  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-label">Total Value</div>
        <div className="summary-value">{fmt(total)}</div>
        <div className="summary-sub">{holdings.length} coin{holdings.length !== 1 ? 's' : ''}</div>
      </div>
      <div className="summary-card">
        <div className="summary-label">All-time P&L</div>
        <div className={`summary-value ${pnl >= 0 ? 'up' : 'down'}`}>{fmt(Math.abs(pnl))}</div>
        <div className={`summary-sub ${pnlPct >= 0 ? 'up' : 'down'}`}>{fmtPct(pnlPct)}</div>
      </div>
      <div className="summary-card">
        <div className="summary-label">24h Change</div>
        <div className={`summary-value ${change24h >= 0 ? 'up' : 'down'}`}>{change24h >= 0 ? '+' : ''}{fmt(Math.abs(change24h))}</div>
        <div className="summary-sub">vs yesterday</div>
      </div>
      <div className="summary-card">
        <div className="summary-label">Best 24h</div>
        <div className="summary-value up">{bestCoin ? bestCoin.symbol.toUpperCase() : '—'}</div>
        <div className="summary-sub up">{bestCoin && prices[bestCoin.id] ? fmtPct(prices[bestCoin.id].price_change_percentage_24h) : ''}</div>
      </div>
    </div>
  )
}
