import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, PlusCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Report } from '../types';
import { getSavedReports } from '../lib/storage';

import { formatScore } from '../lib/utils';

export default function Dashboard() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    setReports(getSavedReports());
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white">Dashboard</h1>
        <p className="text-neutral-400 mt-2">Technical due-diligence and brutally honest product reviews.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/30 flex flex-col items-start gap-4">
          <div className="p-3 bg-indigo-500/10 rounded-lg text-indigo-400">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-medium">Start New Review</h3>
            <p className="text-sm text-neutral-400 mt-1">Submit a URL or repository for full technical analysis.</p>
          </div>
          <Link 
            to="/new" 
            className="mt-2 inline-flex items-center text-sm font-medium text-indigo-400 hover:text-indigo-300"
          >
            Create <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
        
        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/30 flex flex-col items-start gap-4 md:col-span-2">
           <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-white font-medium">Recent Activity</h3>
            {reports.length === 0 ? (
              <p className="text-sm text-neutral-400 mt-1">No reports generated yet. Start a new review to see insights.</p>
            ) : (
              <div className="mt-4 space-y-3 w-full">
                {reports.slice(0, 3).map(report => (
                  <Link key={report.id} to={`/report/${report.id}`} className="block w-full p-3 rounded-md border border-neutral-800 hover:bg-neutral-800/50 transition-colors">
                    <div className="flex justify-between items-start w-full gap-4">
                      <span className="font-medium text-neutral-200 break-all">{report.url || report.repoUrl || 'Unknown Project'}</span>
                      <span className="text-sm text-neutral-500 shrink-0 mt-0.5">{new Date(report.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="mt-2 flex gap-3 text-xs">
                      <span className="px-2 py-1 bg-neutral-800 rounded-md text-neutral-300">Score: {formatScore(report.scores.overall)}/100</span>
                      <span className="px-2 py-1 bg-neutral-800 rounded-md text-neutral-300">Biz: {formatScore(report.scores.business)}/100</span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
