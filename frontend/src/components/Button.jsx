const styles = {
  primary: 'bg-blue-600 text-white border-blue-600',
  secondary: 'border-gray-300',
  danger: 'border-gray-300 text-red-600',
};

export default function Button({ variant = 'secondary', className = '', ...props }) {
  return <button {...props} className={`rounded border px-3 py-2 active:scale-95 disabled:opacity-50 ${styles[variant]} ${className}`} />;
}