import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api';

export function useLinks() {
  const [links, setLinks] = useState([]);
  const [pages, setPages] = useState(1);
  const [query, setQuery] = useState({ page: 1, search: '', status: 'all' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const latest = useRef(0);

  const reload = useCallback(async () => {
    const id = ++latest.current;
    setError('');
    try {
      const data = await api(`/links?${new URLSearchParams(query)}`);
      if (id !== latest.current) return; // ignore an outdated response
      if (query.page > data.pages) return setQuery((q) => ({ ...q, page: data.pages }));
      setLinks(data.links);
      setPages(data.pages);
    } catch (err) {
      if (id === latest.current) setError(err.message);
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    reload();
  }, [reload]);

  // Changing a filter goes back to page 1
  const setFilter = useCallback((name, value) => {
    setQuery((q) => (q[name] === value ? q : { ...q, [name]: value, page: 1 }));
  }, []);

  const setPage = (page) => setQuery((q) => ({ ...q, page }));

  async function removeLink(id) {
    try {
      await api(`/links/${id}`, 'DELETE');
      await reload();
    } catch (err) {
      setError(err.message);
    }
  }

  return { links, pages, query, loading, error, reload, setFilter, setPage, removeLink };
}