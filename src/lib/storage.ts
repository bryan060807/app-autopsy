import { Report } from '../types';

export function saveReport(report: Report) {
  const reports = getSavedReports();
  reports.push(report);
  localStorage.setItem('appautopsy_reports', JSON.stringify(reports));
}

export function getSavedReports(): Report[] {
  try {
    const raw = localStorage.getItem('appautopsy_reports');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to parse reports from local storage', e);
    return [];
  }
}

export function getReportById(id: string): Report | undefined {
  return getSavedReports().find(r => r.id === id);
}

export function deleteReport(id: string) {
  const reports = getSavedReports();
  const filtered = reports.filter(r => r.id !== id);
  localStorage.setItem('appautopsy_reports', JSON.stringify(filtered));
}

export function clearAllReports() {
  localStorage.removeItem('appautopsy_reports');
}
