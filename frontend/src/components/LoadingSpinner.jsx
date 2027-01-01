import './LoadingSpinner.css';

export default function LoadingSpinner({ text = 'Analyzing...' }) {
  return (
    <div className="spinner-container" id="loading-spinner">
      <div className="spinner">
        <div className="spinner-ring" />
        <div className="spinner-ring spinner-ring-2" />
        <div className="spinner-core">⚡</div>
      </div>
      <p className="spinner-text">{text}</p>
    </div>
  );
}
