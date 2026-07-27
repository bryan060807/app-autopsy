import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldAlert, Loader2, Info } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { saveReport } from '../lib/storage';
import { AnalysisRequest } from '../types';

export default function NewReview() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progressStage, setProgressStage] = useState<string>('');
  
  const [formData, setFormData] = useState<AnalysisRequest>({
    url: '',
    repoUrl: '',
    productName: '',
    description: '',
    intendedCustomer: '',
    devStage: 'Functional MVP',
    pricing: '',
    businessModel: '',
    competitors: '',
    userGoals: '',
    consentGiven: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.url && !formData.repoUrl) {
      setError('Please provide at least a URL or a GitHub Repository.');
      return;
    }
    if (!formData.consentGiven) {
      setError('You must provide explicit consent before analysis can begin.');
      return;
    }

    setLoading(true);
    setError(null);
    setProgressStage('Validating input...');

    try {
      // Simulate stages for UI
      setTimeout(() => setProgressStage('Inspecting live application...'), 1500);
      setTimeout(() => setProgressStage('Reading repository...'), 3000);
      setTimeout(() => setProgressStage('Reviewing UX & Market...'), 4500);
      setTimeout(() => setProgressStage('Generating final report...'), 6000);

      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to analyze application.');
      }

      const reviewData = await res.json();
      const report = {
        id: uuidv4(),
        ...formData,
        createdAt: new Date().toISOString(),
        ...reviewData,
      };

      saveReport(report);
      navigate(`/report/${report.id}`);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl animate-in fade-in duration-500 pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Project Intake</h1>
        <p className="text-neutral-400 mt-2">Submit an application for rigorous technical and commercial evaluation.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Connection Source */}
        <div className="space-y-4 bg-neutral-900/40 p-6 rounded-xl border border-neutral-800">
          <h2 className="text-lg font-semibold text-white border-b border-neutral-800 pb-2">1. Connection Source</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Live Application URL</label>
              <input
                type="url"
                name="url"
                value={formData.url}
                onChange={handleChange}
                placeholder="https://example.com"
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Public GitHub Repository</label>
              <input
                type="url"
                name="repoUrl"
                value={formData.repoUrl}
                onChange={handleChange}
                placeholder="https://github.com/user/repo"
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Product Context */}
        <div className="space-y-4 bg-neutral-900/40 p-6 rounded-xl border border-neutral-800">
          <h2 className="text-lg font-semibold text-white border-b border-neutral-800 pb-2">2. Product Context</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Product Name</label>
              <input
                type="text"
                name="productName"
                value={formData.productName}
                onChange={handleChange}
                required
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Current Dev Stage</label>
              <select
                name="devStage"
                value={formData.devStage}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              >
                <option value="Concept">Concept</option>
                <option value="Prototype">Prototype</option>
                <option value="Functional MVP">Functional MVP</option>
                <option value="Pilot-ready">Pilot-ready</option>
                <option value="Commercially launchable">Commercially launchable</option>
                <option value="Growth-ready">Growth-ready</option>
                <option value="Enterprise-ready">Enterprise-ready</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-neutral-300 mb-1">Product Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={3}
                placeholder="What problem does it solve and how?"
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Intended Customer</label>
              <input
                type="text"
                name="intendedCustomer"
                value={formData.intendedCustomer}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-1">Competitors (known)</label>
              <input
                type="text"
                name="competitors"
                value={formData.competitors}
                onChange={handleChange}
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-neutral-300 mb-1">User's Goal</label>
              <input
                type="text"
                name="userGoals"
                value={formData.userGoals}
                onChange={handleChange}
                placeholder="e.g. Improve, launch, sell, raise funding"
                className="w-full bg-neutral-950 border border-neutral-700 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              />
            </div>
          </div>
        </div>

        {/* Authorization */}
        <div className="bg-neutral-900/40 p-6 rounded-xl border border-neutral-800">
           <label className="flex items-start gap-3">
            <input
              type="checkbox"
              name="consentGiven"
              checked={formData.consentGiven}
              onChange={handleChange}
              className="mt-1 bg-neutral-950 border border-neutral-700 rounded accent-indigo-500"
            />
            <span className="text-sm text-neutral-300">
              I grant explicit consent for AppAutopsy to analyze the provided URL and repository. 
              I understand that AppAutopsy will act as a security and due-diligence scanner, evaluating public routes and repository structures.
            </span>
          </label>
        </div>

        {error && (
          <div className="p-4 bg-red-950/50 border border-red-900 rounded-md text-red-200 text-sm flex items-start gap-2">
            <ShieldAlert className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center justify-end pt-4">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 disabled:pointer-events-none disabled:opacity-50 bg-indigo-600 text-white hover:bg-indigo-700 h-10 px-6 py-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {progressStage}
              </>
            ) : (
              'Start Analysis'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
