export default function Input({ className = '', ...props }) {
  return <input {...props} className={`rounded border border-gray-300 p-2 ${className}`} />;
}