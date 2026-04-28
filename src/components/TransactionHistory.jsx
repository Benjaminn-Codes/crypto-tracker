import { fmt } from '../utils/api'

export default function TransactionHistory({ transactions, prices }) {
  if (!transactions.length) return (
    <div className="table-wrap"><div className="empty-state">No transactions yet. Add holdings to see your history.</div></div>
  )

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Coin</th>
            <th className="num">Amount</th>
            <th className="num">Buy Price</th>
            <th className="num">Cost Basis</th>
            <th className="num">Current Value</th>
            <th className="num">P&L</th>
            <th className="num">Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(txn => {
            const p = prices[txn.coinId]
            const currentVal = p ? txn.amount * p.current_price : null
            const cost = txn.amount * txn.buyPrice
            const pnl = currentVal !== null ? currentVal - cost : null
            return (
              <tr key={txn.id}>
                <td><span className="txn-type-buy">{txn.type}</span></td>
                <td>
                  <div className="coin-cell">
                    <img className="coin-img" src={txn.image} alt={txn.name} />
                    <div>
                      <div className="coin-sym">{txn.symbol.toUpperCase()}</div>
                      <div className="coin-name-sub">{txn.name}</div>
                    </div>
                  </div>
                </td>
                <td className="num">{txn.amount.toLocaleString('en-US', { maximumFractionDigits: 8 })}</td>
                <td className="num">{fmt(txn.buyPrice)}</td>
                <td className="num">{fmt(cost)}</td>
                <td className="num">{currentVal !== null ? fmt(currentVal) : '—'}</td>
                <td className={`num ${pnl === null ? '' : pnl >= 0 ? 'up' : 'down'}`}>
                  {pnl !== null ? `${pnl >= 0 ? '+' : ''}${fmt(pnl)}` : '—'}
                </td>
                <td className="num" style={{ color: 'var(--text3)', fontSize: '11px' }}>
                  {new Date(txn.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
