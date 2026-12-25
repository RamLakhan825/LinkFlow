import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLinks } from '../hooks/useLinks';
import Button from '../components/Button';
import Overview from '../components/Overview';
import LinkForm from '../components/LinkForm';
import LinkFilters from '../components/LinkFilters';
import LinkTable from '../components/LinkTable';
import Pagination from '../components/Pagination';
import EditLink from '../components/EditLink';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { links, pages, query, loading, error, reload, setFilter, setPage, removeLink } = useLinks();
  const [editing, setEditing] = useState(null);

  function handleDelete(link) {
    if (window.confirm('Delete this link? This cannot be undone.')) removeLink(link.id);
  }

  return (
    <main className="mx-auto max-w-5xl p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
        <div className="flex items-center gap-4">
          <Link to="/analytics" className="text-blue-600">Analytics</Link>
          <Button onClick={logout}>Log out</Button>
        </div>
      </header>

      <Overview />
      <LinkForm onCreated={reload} />
      <LinkFilters status={query.status} onChange={setFilter} />

      {error && <p className="text-red-600">{error}</p>}
      {loading ? (
        <p>Loading links...</p>
      ) : (
        (!error || links.length > 0) && (
          <LinkTable links={links} onEdit={setEditing} onDelete={handleDelete} />
        )
      )}

      <Pagination page={query.page} pages={pages} onChange={setPage} />
      {editing && <EditLink link={editing} onClose={() => setEditing(null)} onSaved={reload} />}
    </main>
  );
}