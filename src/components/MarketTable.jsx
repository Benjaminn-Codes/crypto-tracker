import { fmt, fmtPct, fmtCompact } from '../utils/api'

export default function MarketTable({ coins, onSelect, holdings }) {
  const portfolioIds = new Set(holdings.map(h => h.id))
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Coin</th>
            <th className="num">Price</th>
            <th className="num">24h</th>
            <th className="num">7d</th>
            <th className="num">Market Cap</th>
            <th className="num">Volume 24h</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {coins.map((c, i) => {
            const chg24 = c.price_change_percentage_24h || 0
            const chg7d = c.price_change_percentage_7d_in_currency || 0
            return (
              <tr key={c.id} style={{ cursor: 'pointer' }} onClick={() => onSelect(c.id)}>
                <td><span className="rank-badge">{i + 1}</span></td>
                <td>
                  <div className="coin-cell">
                    <img className="coin-img" src={c.image} alt={c.name} />
                    <div>
                      <div className="coin-sym">{c.symbol.toUpperCase()}</div>
                      <div className="coin-name-sub">{c.name}</div>
                    </div>
                    {portfolioIds.has(c.id) && <span className="in-portfolio">in portfolio</span>}
                  </div>
                </td>
                <td className="num">{fmt(c.current_price)}</td>
                <td className={`num ${chg24 >= 0 ? 'up' : 'down'}`}>{fmtPct(chg24)}</td>
                <td className={`num ${chg7d >= 0 ? 'up' : 'down'}`}>{fmtPct(chg7d)}</td>
                <td className="num" style={{ color: 'var(--text2)' }}>{fmtCompact(c.market_cap)}</td>
                <td className="num" style={{ color: 'var(--text2)' }}>{fmtCompact(c.total_volume)}</td>
                <td className="num"><button className="row-btn" onClick={e => { e.stopPropagation(); onSelect(c.id) }}>+ Add</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
