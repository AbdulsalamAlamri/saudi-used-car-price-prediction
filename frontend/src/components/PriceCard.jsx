import './PriceCard.css';

export default function PriceCard({ price, ciLower, ciUpper, segment, modelName }) {
  const formatPrice = (val) => {
    if (!val && val !== 0) return '—';
    return Math.round(val).toLocaleString('en-US');
  };

  return (
    <div className="price-card animate-slide" id="price-card">
      <div className="price-card-header">
        <span className="price-label">ESTIMATED VALUE</span>
        <div className="price-amount">
          <span className="price-number">{formatPrice(price)}</span>
          <span className="price-currency">SAR</span>
        </div>
        <div className="price-divider" />
        <span className="price-model">11 INPUTS · 14 MODEL FEATURES</span>
      </div>

      <div className="price-card-body">
        <div className="ci-section">
          <div className="ci-label">Approx. 90% prediction range</div>
          <div className="ci-bar">
            <div className="ci-bar-fill" />
          </div>
          <div className="ci-values">
            <span>{formatPrice(ciLower)} SAR</span>
            <span>{formatPrice(ciUpper)} SAR</span>
          </div>
        </div>

        <div className="price-meta">
          <div className="meta-item">
            <span className="meta-label">Segment</span>
            <span className="badge badge-accent">{segment || '—'}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Model</span>
            <span className="meta-value">{modelName || '—'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
