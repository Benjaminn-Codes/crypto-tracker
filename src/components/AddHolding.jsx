import { useState } from 'react'
import { fmt } from '../utils/api'

export default function AddHolding({ coinList, loading, onAdd }) {
  const [coinId, setCoinId] = useState('')
  const [amount, setAmount] = useState('')
  const [buyPrice, setBuyPrice] = useState('')

  const selected = coinList.find(c => c.id === coinId)

  const handleAdd = () => {
    if (!coinId || !amount || isNaN(amount) || parseFloat(amount) <= 0) return
    onAdd(coinId, amount, buyPrice || selected?.current_price)
    setAmount('')
    setBuyPrice('')
    setCoinId('')
  }

  return (
    <div className="add-wrap">
      <div className="section-label">Add Holding</div>
      <div className="add-row">
        <div className="field">
          <label>Coin</label>
          <select value={coinId} onChange={e => { setCoinId(e.target.value); setBuyPrice('') }}>
            <option value="">{loading ? 'Loading...' : 'Select coin...'}</option>
            {coinList.map(c => (
              <option key={c.id} value={c.id}>{c.symbol.toUpperCase()} — {c.name}</option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>Amount</label>
          <input type="number" placeholder="0.00" min="0" step="any" value={amount} onChange={e => setAmount(e.target.value)} />
        </div>
        <div className="field">
          <label>Buy Price (optional, defaults to live)</label>
          <input
            type="number"
            placeholder={selected ? fmt(selected.current_price) : 'Current price'}
            min="0" step="any"
            value={buyPrice}
            onChange={e => setBuyPrice(e.target.value)}
          />
        </div>
        <button className="add-btn" onClick={handleAdd} disabled={!coinId || !amount}>Add ↗</button>
      </div>
    </div>
  )
}
