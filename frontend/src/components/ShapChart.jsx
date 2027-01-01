import './ShapChart.css';

export default function ShapChart({ shapData = [] }) {
  if (!shapData || shapData.length === 0) return null;

  const sorted = [...shapData].sort((a, b) => Math.abs(b.shap_value) - Math.abs(a.shap_value));
  const maxVal = Math.max(...sorted.map(s => Math.abs(s.shap_value)));

  const formatFeature = (name) => {
    return name.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  // The regressor predicts log1p(price), so SHAP values are in log-price units.
  const formatImpact = value => `${value > 0 ? '+' : ''}${value.toFixed(4)}`;

  return (
    <div className="shap-chart card" id="shap-chart">
      <div className="shap-header">
        <div className="shap-title">
          <span className="shap-icon">🧠</span>
          <span>SHAP contribution (log-price)</span>
        </div>
      </div>

      <div className="shap-bars">
        {sorted.map((item, index) => {
          const isPositive = item.direction === 'positive';
          const barWidth = maxVal > 0 ? (Math.abs(item.shap_value) / maxVal) * 100 : 0;

          return (
            <div className="shap-row" key={index} style={{ animationDelay: `${index * 0.06}s` }}>
              <span className="shap-feature">{formatFeature(item.feature)}</span>
              <div className="shap-bar-container">
                <div
                  className={`shap-bar ${isPositive ? 'shap-bar-positive' : 'shap-bar-negative'}`}
                  style={{ width: `${Math.max(barWidth, 8)}%` }}
                >
                  <div className="shap-bar-dot" />
                </div>
              </div>
              <span className={`shap-value ${isPositive ? 'shap-val-positive' : 'shap-val-negative'}`}>
                {formatImpact(item.shap_value)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="shap-legend">
        <span className="legend-item">
          <span className="legend-dot legend-dot-positive" /> Increases price
        </span>
        <span className="legend-item">
          <span className="legend-dot legend-dot-negative" /> Decreases price
        </span>
      </div>
    </div>
  );
}
