export default function Header({ lastUpdated, onRefresh }) {
  return (
    <header className="header">
      <div className="header-logo">
        <div className="header-logo-icon">₿</div>
        <h1>CryptoTrack</h1>
      </div>
      <div className="header-right">
        <div className="live-dot"></div>
        <span className="last-updated">
          {lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Loading...'}
        </span>
        <button className="refresh-btn" onClick={onRefresh}>↻ Refresh</button>
      </div>
    </header>
  )
}
