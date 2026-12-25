import Button from './Button';

export default function Pagination({ page, pages, onChange }) {
  return (
    <div className="mt-4 flex items-center justify-end gap-3 text-sm">
      <Button disabled={page <= 1} onClick={() => onChange(page - 1)}>Previous</Button>
      <span>Page {page} of {pages}</span>
      <Button disabled={page >= pages} onClick={() => onChange(page + 1)}>Next</Button>
    </div>
  );
}