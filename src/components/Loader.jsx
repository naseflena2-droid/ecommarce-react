export default function Loader() {
  return (
    <div className="flex min-h-[300px] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-green-600"></div>
    </div>
  );
}

export function ErrorBox({ onRetry }) {
  return (
    <div className="container-x py-12 text-center">
      <p className="text-red-600">Something went wrong. Please try again.</p>
      <button onClick={onRetry} className="btn-primary mt-4">
        Try Again
      </button>
    </div>
  );
}

export function EmptyState({ icon, title, children }) {
  return (
    <div className="container-x py-16 text-center">
      <i className={`fa-solid ${icon} mb-4 text-5xl text-gray-300`}></i>
      <h2 className="text-xl font-bold text-gray-700">{title}</h2>
      {children}
    </div>
  );
}