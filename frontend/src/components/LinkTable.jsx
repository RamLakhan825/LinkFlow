import { useState } from 'react';
import Button from './Button';

const date = (value) => (value ? new Date(value).toLocaleDateString() : 'Never');
const headings = ['Original URL', 'Short URL', 'Status', 'Visits', 'Created', 'Expires', 'Actions'];

export default function LinkTable({ links, onEdit, onDelete }) {
  const [copied, setCopied] = useState('');

  async function copy(id, url) {
    await navigator.clipboard.writeText(url);
    setCopied(id);
    setTimeout(() => setCopied(''), 1500);
  }

  if (!links.length) return <p>No links found.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            {headings.map((h) => <th key={h} className="p-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {links.map((link) => {
            const shortUrl = `${window.location.origin}/r/${link.code}`;
            return (
              <tr key={link.id} className="border-b">
                <td className="max-w-xs truncate p-2" title={link.originalUrl}>{link.originalUrl}</td>
                <td className="p-2"><a href={shortUrl} target="_blank" rel="noreferrer" className="text-blue-600">/r/{link.code}</a></td>
                <td className={`p-2 ${link.status === 'Active' ? 'text-green-700' : 'text-red-600'}`}>{link.status}</td>
                <td className="p-2">{link.visitCount}</td>
                <td className="p-2">{date(link.createdAt)}</td>
                <td className="p-2">{date(link.expiresAt)}</td>
                <td className="p-2 whitespace-nowrap">
                  <Button onClick={() => copy(link.id, shortUrl)}>{copied === link.id ? 'Copied!' : 'Copy'}</Button>
                  <Button onClick={() => onEdit(link)} className="ml-2">Edit</Button>
                  <Button onClick={() => onDelete(link)} variant="danger" className="ml-2">Delete</Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}