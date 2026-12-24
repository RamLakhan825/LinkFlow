import { useState } from 'react';
import { api } from '../api';

export default function LinkForm({ onCreated }) {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const { originalUrl, expiresAt } = Object.fromEntries(new FormData(form));
    setError('');
    setBusy(true);
    try {
      await api('/links', 'POST', {
        originalUrl,
        expiresAt: expiresAt ? new Date(expiresAt).toISOString() : undefined,
      });
      form.reset();
      onCreated();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="my-6 flex flex-wrap items-end gap-3">
      <input name="originalUrl" type="url" required placeholder="https://example.com/page" className="min-w-64 flex-1 rounded border p-2" />
      <label className="text-sm">
        Expires (optional)
        <input name="expiresAt" type="datetime-local" className="block rounded border p-2" />
      </label>
      <button disabled={busy} className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50">Shorten</button>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}