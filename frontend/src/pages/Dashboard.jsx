import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import LinkForm from '../components/LinkForm';
import LinkTable from '../components/LinkTable';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setLinks(await api('/links'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="mx-auto max-w-5xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <button onClick={logout} className="rounded border px-4 py-2">Log out</button>
      </header>

      <LinkForm onCreated={load} />

      {error && <p className="text-red-600">{error}</p>}
      {loading ? (
        <p>Loading links...</p>
      ) : (
        (!error || links.length > 0) && <LinkTable links={links} />
      )}
    </main>
  );
}