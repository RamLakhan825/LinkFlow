import { usePolling } from '../hooks/usePolling';

export default function Overview() {
  const { data, error } = usePolling('/dashboard');

  if (!data) return <p className="my-6">{error || 'Loading overview...'}</p>;

  const { total, active, expired, visits } = data.overview;
  const cards = [['Total URLs', total], ['Active URLs', active], ['Expired URLs', expired], ['Total visits', visits]];

  return (
    <section className="my-6">
      {error && <p className="mb-2 text-red-600">{error}</p>}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded border p-4">
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>
      <h2 className="mt-5 mb-2 font-bold">Insights</h2>
      <ul className="list-disc pl-5 text-sm">
        {data.insights.map((text) => <li key={text}>{text}</li>)}
      </ul>
    </section>
  );
}