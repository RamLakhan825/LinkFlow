import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const { user, submit } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const isRegister = mode === 'register';

  if (user) return <Navigate to="/" replace />;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await submit(mode, Object.fromEntries(new FormData(e.target)));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  const input = 'w-full rounded border border-gray-300 p-2';

  return (
    <main className="mx-auto mt-20 max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-bold">{isRegister ? 'Create account' : 'Log in'}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && <input name="name" placeholder="Name" required className={input} />}
        <input name="email" type="email" placeholder="Email" required className={input} />
        <input name="password" type="password" placeholder="Password" required minLength={8} className={input} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={busy} className="w-full rounded bg-blue-600 p-2 text-white disabled:opacity-50">
          {busy ? 'Please wait…' : isRegister ? 'Register' : 'Log in'}
        </button>
      </form>
      <Link to={isRegister ? '/login' : '/register'} className="mt-4 block text-sm text-blue-600">
        {isRegister ? 'Already have an account? Log in' : 'New here? Create an account'}
      </Link>
    </main>
  );
}