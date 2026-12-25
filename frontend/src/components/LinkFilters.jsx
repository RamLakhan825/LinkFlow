import { useEffect, useState } from 'react';
import Input from './Input';

export default function LinkFilters({ status, onChange }) {
  const [search, setSearch] = useState('');

  // Wait until typing stops before searching
  useEffect(() => {
    const timer = setTimeout(() => onChange('search', search), 300);
    return () => clearTimeout(timer);
  }, [search, onChange]);

  return (
    <div className="mb-4 flex gap-3">
      <Input value={search} onChange={(e) => setSearch(e.target.value)} maxLength={100} placeholder="Search URL or code" className="flex-1" />
      <select value={status} onChange={(e) => onChange('status', e.target.value)} className="rounded border border-gray-300 p-2">
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="expired">Expired</option>
      </select>
    </div>
  );
}