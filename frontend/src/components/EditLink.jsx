import { useState } from 'react';
import { api } from '../api';
import Button from './Button';
import Input from './Input';

// datetime-local needs local time as YYYY-MM-DDTHH:mm
const toInput = (value) => {
  if (!value) return '';
  const d = new Date(value);
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
};

export default function EditLink({ link, onClose, onSaved }) {
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const initialExpiry = toInput(link.expiresAt);

  async function handleSubmit(e) {
    e.preventDefault();
    const { originalUrl, expiresAt } = Object.fromEntries(new FormData(e.target));
    const body = { originalUrl };
    // Send expiry only if changed, so expired links can still be edited
    if (expiresAt !== initialExpiry) {
      body.expiresAt = expiresAt ? new Date(expiresAt).toISOString() : null;
    }
    setSaving(true);
    try {
      await api(`/links/${link.id}`, 'PATCH', body);
      onSaved();
      onClose();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-3 rounded bg-white p-6 text-black">
        <h2 className="text-lg font-bold">Edit link</h2>
        <Input name="originalUrl" type="url" required defaultValue={link.originalUrl} className="w-full" />
        <label className="block text-sm">
          Expires (clear for never)
          <Input name="expiresAt" type="datetime-local" defaultValue={initialExpiry} className="block w-full" />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-2">
          <Button type="button" onClick={onClose}>Cancel</Button>
          <Button variant="primary" disabled={saving}>{saving ? 'Saving...' : 'Save'}</Button>
        </div>
      </form>
    </div>
  );
}