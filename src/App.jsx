import { useState, useEffect, useCallback } from 'react'
import { Toaster, toast } from 'react-hot-toast'
import Header from './components/Header'
import PortfolioSummary from './components/PortfolioSummary'
import AddHolding from './components/AddHolding'
import HoldingsTable from './components/HoldingsTable'
import MarketTable from './components/MarketTable'
import CoinModal from './components/CoinModal'
import AllocationChart from './components/AllocationChart'
import TransactionHistory from './components/TransactionHistory'
import { fetchMarketData } from './utils/api'
import './App.css'

const TABS = ['Portfolio', 'Market', 'History']

export default function App() {
  const [prices, setPrices] = useState({})
  const [coinList, setCoinList] = useState([])
  const [holdings, setHoldings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ct_holdings') || '[]') } catch { return [] }
  })
  const [transactions, setTransactions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ct_txns') || '[]') } catch { return [] }
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState('Portfolio')
  const [selectedCoin, setSelectedCoin] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const loadMarket = useCallback(async () => {
    try {
      const data = await fetchMarketData()
      const priceMap = {}
      data.forEach(c => { priceMap[c.id] = c })
      setPrices(priceMap)
      setCoinList(data)
      setLastUpdated(new Date())
      setError(null)
    } catch (e) {
      setError('Rate limited by CoinGecko. Retrying...')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadMarket()
    const interval = setInterval(loadMarket, 60000)
    return () => clearInterval(interval)
  }, [loadMarket])

  useEffect(() => {
    localStorage.setItem('ct_holdings', JSON.stringify(holdings))
  }, [holdings])

  useEffect(() => {
    localStorage.setItem('ct_txns', JSON.stringify(transactions))
  }, [transactions])

  const addHolding = (coinId, amount, buyPrice) => {
    const coin = coinList.find(c => c.id === coinId)
    if (!coin) return
    const txn = {
      id: Date.now(),
      coinId: coin.id,
      symbol: coin.symbol,
      name: coin.name,
      image: coin.image,
      amount: parseFloat(amount),
      buyPrice: parseFloat(buyPrice) || coin.current_price,
      date: new Date().toISOString(),
      type: 'buy'
    }
    setTransactions(prev => [txn, ...prev])
    setHoldings(prev => {
      const idx = prev.findIndex(h => h.id === coinId)
      if (idx >= 0) {
        const updated = [...prev]
        const old = updated[idx]
        const totalAmt = old.amount + txn.amount
        const avgBuy = ((old.amount * old.buyPrice) + (txn.amount * txn.buyPrice)) / totalAmt
        updated[idx] = { ...old, amount: totalAmt, buyPrice: avgBuy }
        return updated
      }
      return [...prev, { id: coin.id, symbol: coin.symbol, name: coin.name, image: coin.image, amount: txn.amount, buyPrice: txn.buyPrice }]
    })
    toast.success(`Added ${amount} ${coin.symbol.toUpperCase()}`)
  }

  const removeHolding = (coinId) => {
    const coin = holdings.find(h => h.id === coinId)
    setHoldings(prev => prev.filter(h => h.id !== coinId))
    toast.success(`Removed ${coin?.symbol?.toUpperCase() || 'coin'}`)
  }

  const portfolioTotal = holdings.reduce((sum, h) => {
    const p = prices[h.id]
    return sum + (p ? h.amount * p.current_price : 0)
  }, 0)

  const portfolioCost = holdings.reduce((sum, h) => sum + (h.amount * h.buyPrice), 0)

  return (
    <div className="app">
      <Toaster position="top-right" toastOptions={{ style: { background: '#1a1a2e', color: '#e2e8f0', border: '1px solid #2d2d4e', fontFamily: 'monospace', fontSize: '13px' } }} />
      <Header lastUpdated={lastUpdated} onRefresh={loadMarket} />
      <main className="main">
        <div className="tabs">
          {TABS.map(t => (
            <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
          ))}
        </div>

        {activeTab === 'Portfolio' && (
          <>
            <PortfolioSummary holdings={holdings} prices={prices} total={portfolioTotal} cost={portfolioCost} />
            {holdings.length > 1 && <AllocationChart holdings={holdings} prices={prices} total={portfolioTotal} />}
            <AddHolding coinList={coinList} loading={loading} onAdd={addHolding} />
            <HoldingsTable holdings={holdings} prices={prices} onRemove={removeHolding} onSelect={setSelectedCoin} />
          </>
        )}

        {activeTab === 'Market' && (
          <>
            {error && <div className="error-banner">{error}</div>}
            <MarketTable coins={coinList} onSelect={setSelectedCoin} holdings={holdings} />
          </>
        )}

        {activeTab === 'History' && (
          <TransactionHistory transactions={transactions} prices={prices} />
        )}
      </main>

      {selectedCoin && (
        <CoinModal
          coin={prices[selectedCoin] || coinList.find(c => c.id === selectedCoin)}
          holding={holdings.find(h => h.id === selectedCoin)}
          onClose={() => setSelectedCoin(null)}
          onAdd={(amount, buyPrice) => { addHolding(selectedCoin, amount, buyPrice); setSelectedCoin(null) }}
        />
      )}
    </div>
  )
}
