import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  return (
    <div className="notfound-page animate-fade" id="notfound-page">
      <div className="notfound-content">
        <div className="notfound-code">404</div>
        <h1>Page Not Found</h1>
        <p className="text-secondary">The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary" id="btn-go-home">
          ← Go Home
        </Link>
      </div>
    </div>
  );
}
