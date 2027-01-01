import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/client';
import PriceCard from '../components/PriceCard';
import ShapChart from '../components/ShapChart';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorBanner from '../components/ErrorBanner';
import { HiOutlineDownload, HiOutlineArrowLeft } from 'react-icons/hi';
import './Report.css';

export default function Report() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    fetchReport();
  }, [id]);

  const fetchReport = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get(`/report/${id}`);
      setReport(res.data.data);
    } catch (err) {
      setError(err.message || 'Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const res = await api.get(`/report/${id}/download`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `valuation_report_${id}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      setError('Failed to download report');
    }
  };

  if (!id) {
    return (
      <div className="report-page animate-fade" id="report-page">
        <div className="page-header">
          <h1>Valuation <span className="text-gradient">Report</span></h1>
          <p>Select a valuation from the History page to view its detailed report</p>
        </div>
        <div className="empty-result card">
          <div className="empty-icon">📊</div>
          <h3>No Report Selected</h3>
          <p className="text-secondary">Go to History and click on a valuation to see its report.</p>
          <button className="btn btn-primary" onClick={() => navigate('/history')} style={{ marginTop: 16 }}>
            View History
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="report-page animate-fade" id="report-page">
      <div className="report-header">
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/history')} id="btn-back">
          <HiOutlineArrowLeft /> Back to History
        </button>
        <button className="btn btn-primary btn-sm" onClick={handleDownload} id="btn-download-csv">
          <HiOutlineDownload /> Download CSV
        </button>
      </div>

      <ErrorBanner message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingSpinner text="Loading report..." />
      ) : report ? (
        <div className="report-layout">
          <div className="report-left">
            <div className="page-header">
              <h1>Valuation <span className="text-gradient">Report</span></h1>
              <p>Report #{report.id} — {report.summary?.car_description}</p>
            </div>

            <div className="card report-details">
              <h3>Car Details</h3>
              <div className="details-grid">
                {Object.entries(report.input || {}).map(([key, val]) => (
                  <div className="detail-item" key={key}>
                    <span className="detail-label">{key.replace(/_/g, ' ')}</span>
                    <span className="detail-value">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            <ShapChart shapData={report.shap_explanation} />
          </div>

          <div className="report-right">
            <PriceCard
              price={report.output?.predicted_price}
              ciLower={report.output?.ci90_lower}
              ciUpper={report.output?.ci90_upper}
              segment={report.output?.segment}
              modelName={report.output?.model_name}
            />

            {report.summary && (
              <div className="card report-summary">
                <h4>Summary</h4>
                <div className="summary-items">
                  <div className="summary-row">
                    <span>Car</span>
                    <span>{report.summary.car_description}</span>
                  </div>
                  <div className="summary-row">
                    <span>Price</span>
                    <span className="text-gradient" style={{ fontWeight: 700 }}>{report.summary.predicted_price_sar}</span>
                  </div>
                  <div className="summary-row">
                    <span>Confidence</span>
                    <span>{report.summary.confidence_interval}</span>
                  </div>
                  <div className="summary-row">
                    <span>Segment</span>
                    <span className="badge badge-accent">{report.summary.price_segment}</span>
                  </div>
                  <div className="summary-row">
                    <span>Model</span>
                    <span>{report.summary.model_used}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
