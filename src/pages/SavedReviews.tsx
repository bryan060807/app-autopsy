import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ExternalLink } from 'lucide-react';
import { getSavedReports, deleteReport, clearAllReports } from '../lib/storage';
import { Report } from '../types';
import { formatScore } from '../lib/utils';

export default function SavedReviews() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    setReports(getSavedReports());
  }, []);

  const handleDelete = (id: string) => {
    deleteReport(id);
    setReports(getSavedReports());
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to delete all saved reviews? This cannot be undone.')) {
      clearAllReports();
      setReports([]);
    }
  };

  return (
    <div className="max-w-5xl animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Saved Reviews</h1>
          <p className="text-neutral-400 mt-2">Access your historical technical due-diligence reports.</p>
        </div>
        
        {reports.length > 0 && (
          <button 
            onClick={handleClearAll}
            className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
          >
            Clear All
          </button>
        )}
      </div>

      {reports.length === 0 ? (
        <div className="py-12 text-center border border-neutral-800 rounded-xl bg-neutral-900/30">
          <p className="text-neutral-400">No saved reviews yet.</p>
          <Link to="/new" className="mt-4 inline-block text-indigo-400 hover:text-indigo-300">
            Start your first review
          </Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <div key={report.id} className="p-5 border border-neutral-800 rounded-xl bg-neutral-900/30 flex items-center justify-between hover:border-neutral-700 transition-colors">
              <div className="flex-1 min-w-0 pr-4">
                <Link to={`/report/${report.id}`} className="block">
                  <h3 className="text-lg font-medium text-white break-all hover:text-indigo-400 transition-colors">
                    {report.productName || report.url || report.repoUrl || 'Unnamed Project'}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1 line-clamp-1">{report.executiveVerdict}</p>
                </Link>
                <div className="flex gap-4 mt-3 text-xs text-neutral-500">
                  <span>Created: {new Date(report.createdAt).toLocaleDateString()}</span>
                  <span>Score: {formatScore(report.scores.overall)}/100</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Link 
                  to={`/report/${report.id}`}
                  className="p-2 text-neutral-400 hover:text-white transition-colors"
                  title="View Report"
                >
                  <ExternalLink className="w-5 h-5" />
                </Link>
                <button 
                  onClick={() => handleDelete(report.id)}
                  className="p-2 text-neutral-500 hover:text-red-400 transition-colors"
                  title="Delete Report"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
