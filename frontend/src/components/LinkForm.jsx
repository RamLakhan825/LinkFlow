import { useState } from 'react';
import { api } from '../api';
import Button from './Button';
import Input from './Input';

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
      <Input name="originalUrl" type="url" required placeholder="https://example.com/page" className="min-w-64 flex-1" />
      <label className="text-sm">
        Expires (optional)
        <Input name="expiresAt" type="datetime-local" className="block" />
      </label>
      <Button variant="primary" disabled={busy}>{busy ? 'Shortening...' : 'Shorten'}</Button>
      {error && <p className="w-full text-sm text-red-600">{error}</p>}
    </form>
  );
}