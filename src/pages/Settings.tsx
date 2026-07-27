export default function Settings() {
  return (
    <div className="max-w-2xl animate-in fade-in duration-500">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Settings</h1>
        <p className="text-neutral-400 mt-2">Manage application preferences and connected accounts.</p>
      </div>

      <div className="space-y-6">
        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/30">
          <h2 className="text-lg font-semibold text-white mb-4">GitHub Integration</h2>
          <p className="text-sm text-neutral-400 mb-4">
            Connect your GitHub account to allow AppAutopsy to analyze private repositories.
            We only request read-only access.
          </p>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border border-neutral-700 bg-neutral-950 text-white hover:bg-neutral-800 h-9 px-4 py-2 opacity-50 cursor-not-allowed">
            Connect GitHub (Coming Soon)
          </button>
        </div>

        <div className="p-6 border border-neutral-800 rounded-xl bg-neutral-900/30">
          <h2 className="text-lg font-semibold text-white mb-4">Data & Privacy</h2>
          <p className="text-sm text-neutral-400 mb-4">
            All reports are currently stored locally in your browser. Clearing your browser data will permanently delete your reports.
          </p>
        </div>
      </div>
    </div>
  );
}
