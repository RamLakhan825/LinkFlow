const date = (value) => (value ? new Date(value).toLocaleDateString() : 'Never');

export default function LinkTable({ links }) {
  if (!links.length) return <p>No links yet. Create your first one above.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b">
            {['Original URL', 'Short URL', 'Status', 'Visits', 'Created', 'Expires', 'Actions'].map((h) => (
              <th key={h} className="p-2">{h}</th>
            ))}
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
                <td className="p-2"><button onClick={() => navigator.clipboard.writeText(shortUrl)} className="rounded border px-2 py-1 transition-all duration-150 hover:bg-gray-100 active:scale-95 active:bg-green-100 active:border-green-500">Copy</button></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}