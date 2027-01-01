import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import api from '../api/client';
import ErrorBanner from '../components/ErrorBanner';
import { HiOutlineSearch, HiOutlineTrash, HiOutlineDocumentReport } from 'react-icons/hi';
import './History.css';

export default function History() {
  const [records, setRecords] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const limit = 10;

  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const fetchHistory = async () => {
    setLoading(true);
    setError('');
    try {
      const params = { limit, offset: page * limit };
      if (search.trim()) params.make = search.trim();
      const res = await api.get('/history', { params });
      setRecords(res.data.data.records);
      setTotal(res.data.data.total);
    } catch (err) {
      setError(err.message || 'Failed to load history');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchHistory(); }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(0);
    fetchHistory();
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this valuation record?')) return;
    try {
      await api.delete(`/history/${id}`);
      addToast('Record deleted successfully', 'success');
      fetchHistory();
    } catch (err) {
      addToast(err.message || 'Failed to delete', 'error');
    }
  };

  const totalPages = Math.ceil(total / limit);

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    });
  };

  const formatPrice = (val) => val ? Math.round(val).toLocaleString() : '—';

  return (
    <div className="history-page animate-fade" id="history-page">
      <div className="page-header">
        <h1>Recent <span className="text-gradient">Valuations</span></h1>
        <p>Browse past car price predictions and their results</p>
      </div>

      <div className="history-toolbar">
        <form className="search-box" onSubmit={handleSearch}>
          <HiOutlineSearch className="search-icon" />
          <input
            type="text" placeholder="Search by make..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="form-input search-input" id="input-search-make"
          />
          <button type="submit" className="btn btn-secondary btn-sm" id="btn-search">Search</button>
        </form>
        <span className="text-secondary text-sm">{total} records total</span>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      <div className="table-container">
        <table id="history-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Make</th>
              <th>Model</th>
              <th>Year</th>
              <th>Price (SAR)</th>
              <th>CI Range</th>
              <th>Segment</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 8 }).map((__, j) => (
                    <td key={j}><div className="skeleton" style={{ height: 18, width: '80%' }} /></td>
                  ))}
                </tr>
              ))
            ) : records.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '48px', color: 'var(--text-secondary)' }}>
                  No valuations found
                </td>
              </tr>
            ) : (
              records.map(record => (
                <tr key={record.id} className="clickable-row" onClick={() => navigate(`/report/${record.id}`)}>
                  <td>{formatDate(record.created_at)}</td>
                  <td><strong>{record.input?.Make}</strong></td>
                  <td>{record.input?.Type}</td>
                  <td>{record.input?.Year}</td>
                  <td className="price-cell">{formatPrice(record.output?.predicted_price)}</td>
                  <td className="ci-cell">
                    {formatPrice(record.output?.ci90_lower)} – {formatPrice(record.output?.ci90_upper)}
                  </td>
                  <td>
                    <span className="badge badge-accent">{record.output?.segment || '—'}</span>
                  </td>
                  <td className="actions-cell">
                    <button className="btn btn-sm" title="View Report" onClick={(e) => { e.stopPropagation(); navigate(`/report/${record.id}`); }}>
                      <HiOutlineDocumentReport />
                    </button>
                    {isAuthenticated && (
                      <button className="btn btn-danger btn-sm" title="Delete" onClick={(e) => handleDelete(record.id, e)} id={`btn-delete-${record.id}`}>
                        <HiOutlineTrash />
                      </button>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          <button onClick={() => setPage(p => p - 1)} disabled={page === 0}>← Prev</button>
          {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => {
            const pageNum = page < 3 ? i : page - 2 + i;
            if (pageNum >= totalPages) return null;
            return (
              <button key={pageNum} className={page === pageNum ? 'active' : ''} onClick={() => setPage(pageNum)}>
                {pageNum + 1}
              </button>
            );
          })}
          <button onClick={() => setPage(p => p + 1)} disabled={page >= totalPages - 1}>Next →</button>
        </div>
      )}
    </div>
  );
}
