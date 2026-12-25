import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import Input from '../components/Input';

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

  return (
    <main className="mx-auto mt-20 max-w-sm p-6">
      <h1 className="mb-4 text-2xl font-bold">{isRegister ? 'Create account' : 'Log in'}</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        {isRegister && <Input name="name" placeholder="Name" required className="w-full" />}
        <Input name="email" type="email" placeholder="Email" required className="w-full" />
        <Input name="password" type="password" placeholder="Password" required minLength={8} className="w-full" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <Button variant="primary" disabled={busy} className="w-full">
          {busy ? 'Please wait...' : isRegister ? 'Register' : 'Log in'}
        </Button>
      </form>
      <Link to={isRegister ? '/login' : '/register'} className="mt-4 block text-sm text-blue-600">
        {isRegister ? 'Already have an account? Log in' : 'New here? Create an account'}
      </Link>
    </main>
  );
}