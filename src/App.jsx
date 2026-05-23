function App() {
  const weatherCards = [
    {
      city: 'Taipei',
      country: 'Taiwan',
      temp: '22°C',
      weather: 'Rainy',
      humidity: '82%',
      wind: '7 km/h',
      rain: '65%',
    },
    {
      city: 'Tokyo',
      country: 'Japan',
      temp: '18°C',
      weather: 'Cloudy',
      humidity: '65%',
      wind: '10 km/h',
      rain: '30%',
    },
    {
      city: 'Seoul',
      country: 'Korea',
      temp: '16°C',
      weather: 'Rainy',
      humidity: '78%',
      wind: '8 km/h',
      rain: '72%',
    },
    {
      city: 'Singapore',
      country: 'Singapore',
      temp: '29°C',
      weather: 'Sunny',
      humidity: '71%',
      wind: '6 km/h',
      rain: '20%',
    },
  ]

  return (
    <div className="bg-light min-vh-100">
      <div className="container py-4">
        <div className="bg-light min-vh-100 p-4">

          {/* 🔷 Header */}
          <div className="d-flex justify-content-between align-items-start mb-4">
            <div>
              <h2 className="fw-bold">天氣過濾器</h2>
              <p className="text-muted mb-0">
                設定條件，尋找符合需求的城市天氣
              </p>
            </div>

            <div className="text-muted small">
              🔄 最後更新：2024/05/20 14:30
            </div>
          </div>

          {/* 🔶 Filter Panel */}
          <div className="card border-0 shadow-sm rounded-4 mb-4">
            <div className="card-body p-4">

              {/* 第一列 */}
              <div className="row g-3 mb-3">

                <div className="col-md-4">
                  <label className="form-label">選擇城市</label>
                  <input className="form-control" placeholder="輸入城市名稱或選擇..." />
                  {/* tags */}
                  <div className="mt-2 d-flex gap-2 flex-wrap">
                    {["台北", "東京", "首爾", "新加坡", "倫敦"].map(t => (
                      <span key={t} className="badge bg-light text-dark border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="col-md-2">
                  <label className="form-label">最高溫度</label>
                  <input className="form-control" placeholder="例如：20" />
                </div>

                <div className="col-md-2">
                  <label className="form-label">最低溫度</label>
                  <input className="form-control" placeholder="例如：10" />
                </div>

                <div className="col-md-2">
                  <label className="form-label">最低濕度</label>
                  <input className="form-control" placeholder="例如：70" />
                </div>

              </div>

              {/* 第二列 */}
              <div className="row g-3 mb-3">

                <div className="col-md-2">
                  <label className="form-label">最高濕度</label>
                  <input className="form-control" placeholder="例如：90" />
                </div>

                <div className="col-md-2">
                  <label className="form-label">降雨機率</label>
                  <input className="form-control" placeholder="例如：70" />
                </div>

                <div className="col-md-2">
                  <label className="form-label">天氣狀況</label>
                  <select className="form-select">
                    <option>任何狀況</option>
                    <option>晴天</option>
                    <option>雨天</option>
                    <option>多雲</option>
                  </select>
                </div>

              </div>

              {/* 按鈕 */}
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex gap-2">
                  <button className="btn btn-primary">🔍 搜尋天氣</button>
                  <button className="btn btn-outline-secondary">清除條件</button>
                </div>

                <div>
                  <select className="form-select">
                    <option>溫度（低到高）</option>
                    <option>溫度（高到低）</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          <div className="row g-4">
            {weatherCards.map((card) => (
              <div className="col-md-6 col-xl-4" key={card.city}>
                <div className="card border-0 shadow-sm rounded-4 h-100">
                  <div className="card-body p-4 d-flex flex-column">

                    <div className="d-flex justify-content-between align-items-start mb-4">
                      <div>
                        <h3 className="fw-bold mb-0">{card.city}</h3>
                        <small className="text-muted">{card.country}</small>
                      </div>

                      <button className="btn btn-light rounded-circle">
                        ☆
                      </button>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <div>
                        <h1 className="display-5 fw-bold mb-1">{card.temp}</h1>
                        <p className="text-muted mb-0">{card.weather}</p>
                      </div>

                      <div style={{ fontSize: '4rem' }}>⛅</div>
                    </div>

                    <div className="border-top pt-4 mt-auto">
                      <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Humidity</span>
                        <span className="fw-semibold">{card.humidity}</span>
                      </div>

                      <div className="d-flex justify-content-between mb-3">
                        <span className="text-muted">Wind</span>
                        <span className="fw-semibold">{card.wind}</span>
                      </div>

                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Rain</span>
                        <span className="fw-semibold">{card.rain}</span>
                      </div>
                    </div>

                    <div className="text-muted small border-top pt-3 mt-4">
                      Updated 2 mins ago
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App