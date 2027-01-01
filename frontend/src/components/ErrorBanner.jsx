import { HiOutlineExclamationCircle, HiOutlineX } from 'react-icons/hi';
import './ErrorBanner.css';

export default function ErrorBanner({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="error-banner animate-slide" role="alert" id="error-banner">
      <HiOutlineExclamationCircle className="error-icon" />
      <span className="error-message">{message}</span>
      {onClose && (
        <button className="error-close" onClick={onClose} aria-label="Close">
          <HiOutlineX />
        </button>
      )}
    </div>
  );
}
