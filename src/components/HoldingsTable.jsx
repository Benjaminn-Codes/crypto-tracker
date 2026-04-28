import { fmt, fmtPct } from '../utils/api'

export default function HoldingsTable({ holdings, prices, onRemove, onSelect }) {
  if (!holdings.length) return (
    <div className="table-wrap"><div className="empty-state">No holdings yet. Add a coin above.</div></div>
  )

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Coin</th>
            <th className="num">Price</th>
            <th className="num">24h</th>
            <th className="num">Holdings</th>
            <th className="num">Value</th>
            <th className="num">P&L</th>
            <th className="num">Avg Buy</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {holdings.map(h => {
            const p = prices[h.id]
            const val = p ? h.amount * p.current_price : 0
            const cost = h.amount * h.buyPrice
            const pnl = val - cost
            const pnlPct = cost > 0 ? (pnl / cost) * 100 : 0
            const chg24 = p?.price_change_percentage_24h || 0
            return (
              <tr key={h.id}>
                <td>
                  <div className="coin-cell" style={{ cursor: 'pointer' }} onClick={() => onSelect(h.id)}>
                    <img className="coin-img" src={h.image} alt={h.name} />
                    <div>
                      <div className="coin-sym">{h.symbol.toUpperCase()}</div>
                      <div className="coin-name-sub">{h.name}</div>
                    </div>
                  </div>
                </td>
                <td className="num">{p ? fmt(p.current_price) : '—'}</td>
                <td className={`num ${chg24 >= 0 ? 'up' : 'down'}`}>{fmtPct(chg24)}</td>
                <td className="num">{h.amount.toLocaleString('en-US', { maximumFractionDigits: 8 })}</td>
                <td className="num">{fmt(val)}</td>
                <td className={`num ${pnl >= 0 ? 'up' : 'down'}`}>{pnl >= 0 ? '+' : ''}{fmt(pnl)} <span style={{ fontSize: '10px' }}>({fmtPct(pnlPct)})</span></td>
                <td className="num" style={{ color: 'var(--text3)' }}>{fmt(h.buyPrice)}</td>
                <td className="num">
                  <button className="remove-btn" onClick={() => onRemove(h.id)} title="Remove">×</button>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
