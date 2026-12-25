import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="mx-auto mt-20 max-w-sm p-6 text-center">
      <h1 className="text-4xl font-bold">404</h1>
      <p className="my-3">This page doesn't exist.</p>
    </main>
  );
}