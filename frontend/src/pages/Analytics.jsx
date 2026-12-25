import { Link } from 'react-router-dom';
import { usePolling } from '../hooks/usePolling';

import Overview from '../components/Overview';

export default function Analytics() {
  const { data, error } = usePolling('/dashboard');
  const chart = data?.chart;
  const max = Math.max(1, ...(chart || []).map((d) => d.count));

  return (
    <main className="mx-auto max-w-5xl p-6">
      <Link to="/" className="text-blue-600">Back to dashboard</Link>
      <h1 className="my-4 text-2xl font-bold">Analytics</h1>
      
            <Overview />
      <h2 className="mb-2 font-bold">Visits in the last 7 days (UTC)</h2>

      {error && <p className="text-red-600">{error}</p>}
      {!chart && !error && <p>Loading analytics...</p>}
      {chart && (
        <div className="flex gap-2 rounded border p-4">
          {chart.map(({ date, count }) => (
            <div key={date} className="flex-1 text-center text-xs">
              <p>{count}</p>
              <div className="flex h-48 items-end">
                <div className="w-full rounded-t bg-blue-600" style={{ height: `${(count / max) * 100}%` }} />
              </div>
              <p>{date.slice(5)}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}