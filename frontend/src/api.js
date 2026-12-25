export async function api(path, method = 'GET', body) {
  const res = await fetch(`/api${path}`, {
    method,

    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  if (res.status === 204) return null;
  if (res.status === 401 && !path.startsWith('/auth/')) window.location.assign('/login');
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed. Try again.');
  return data;
}