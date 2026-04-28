import { useState, useEffect } from 'react'
import { fmt, fmtPct, fmtCompact, fetchCoinHistory } from '../utils/api'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

export default function CoinModal({ coin, holding, onClose, onAdd }) {
  const [amount, setAmount] = useState('')
  const [buyPrice, setBuyPrice] = useState('')
  const [chartData, setChartData] = useState([])
  const [days, setDays] = useState(7)

  useEffect(() => {
    if (!coin) return
    fetchCoinHistory(coin.id, days).then(data => {
      setChartData(data.prices.map(([ts, price]) => ({
        date: new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        price: parseFloat(price.toFixed(6))
      })))
    }).catch(() => {})
  }, [coin?.id, days])

  if (!coin) return null
  const chg = coin.price_change_percentage_24h || 0
  const isUp = chg >= 0

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-coin">
            <img src={coin.image} alt={coin.name} />
            <div>
              <h3>{coin.name}</h3>
              <p>{coin.symbol?.toUpperCase()} · #{coin.market_cap_rank}</p>
            </div>
          </div>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="modal-stats">
          <div className="modal-stat">
            <label>Price</label>
            <span>{fmt(coin.current_price)}</span>
          </div>
          <div className="modal-stat">
            <label>24h Change</label>
            <span className={isUp ? 'up' : 'down'}>{fmtPct(chg)}</span>
          </div>
          <div className="modal-stat">
            <label>Market Cap</label>
            <span>{fmtCompact(coin.market_cap)}</span>
          </div>
          <div className="modal-stat">
            <label>24h Volume</label>
            <span>{fmtCompact(coin.total_volume)}</span>
          </div>
          {holding && (
            <>
              <div className="modal-stat">
                <label>Your Holdings</label>
                <span>{holding.amount} {coin.symbol?.toUpperCase()}</span>
              </div>
              <div className="modal-stat">
                <label>Your Value</label>
                <span>{fmt(holding.amount * coin.current_price)}</span>
              </div>
            </>
          )}
        </div>

        {chartData.length > 0 && (
          <div className="price-chart" style={{ marginBottom: '1rem' }}>
            <div style={{ display: 'flex', gap: '6px', marginBottom: '8px' }}>
              {[7, 30, 90].map(d => (
                <button key={d} className={`filter-btn ${days === d ? 'active' : ''}`} onClick={() => setDays(d)}>{d}d</button>
              ))}
            </div>
            <ResponsiveContainer width="100%" height={140}>
              <AreaChart data={chartData} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="priceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={isUp ? '#10b981' : '#ef4444'} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={isUp ? '#10b981' : '#ef4444'} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} tickLine={false} axisLine={false} interval="preserveStartEnd" />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip
                  contentStyle={{ background: '#13132b', border: '1px solid #2a2a4a', borderRadius: '6px', fontFamily: 'monospace', fontSize: '12px', color: '#e2e8f0' }}
                  formatter={v => [fmt(v), 'Price']}
                  labelStyle={{ color: '#64748b' }}
                />
                <Area type="monotone" dataKey="price" stroke={isUp ? '#10b981' : '#ef4444'} strokeWidth={1.5} fill="url(#priceGrad)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}

        <div className="modal-add">
          <h4>Add to Portfolio</h4>
          <div className="add-row" style={{ flexDirection: 'column', gap: '8px' }}>
            <div className="field" style={{ width: '100%' }}>
              <label>Amount</label>
              <input type="number" placeholder="0.00" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '100%' }} />
            </div>
            <div className="field" style={{ width: '100%' }}>
              <label>Buy Price (optional)</label>
              <input type="number" placeholder={fmt(coin.current_price)} min="0" step="any" value={buyPrice} onChange={e => setBuyPrice(e.target.value)} style={{ width: '100%' }} />
            </div>
            <button className="add-btn" style={{ width: '100%' }} disabled={!amount} onClick={() => onAdd(amount, buyPrice || coin.current_price)}>
              Add to Portfolio ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
