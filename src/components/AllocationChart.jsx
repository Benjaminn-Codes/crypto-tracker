const COLORS = ['#6366f1','#10b981','#f59e0b','#ef4444','#8b5cf6','#06b6d4','#ec4899','#84cc16','#f97316','#14b8a6']

export default function AllocationChart({ holdings, prices, total }) {
  if (!total) return null
  const data = holdings
    .map(h => ({ symbol: h.symbol.toUpperCase(), val: h.amount * (prices[h.id]?.current_price || 0) }))
    .filter(d => d.val > 0)
    .sort((a, b) => b.val - a.val)

  return (
    <div className="alloc-wrap">
      <div className="section-label">Allocation</div>
      <div className="alloc-bar">
        {data.map((d, i) => (
          <div key={d.symbol} className="alloc-seg" style={{ width: `${(d.val / total * 100).toFixed(1)}%`, background: COLORS[i % COLORS.length] }} title={d.symbol} />
        ))}
      </div>
      <div className="alloc-legend">
        {data.map((d, i) => (
          <div key={d.symbol} className="alloc-item">
            <div className="alloc-dot" style={{ background: COLORS[i % COLORS.length] }} />
            {d.symbol} {(d.val / total * 100).toFixed(1)}%
          </div>
        ))}
      </div>
    </div>
  )
}
