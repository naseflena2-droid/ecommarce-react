import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <h1 className="text-7xl font-extrabold text-brand-600">404</h1>
      <p className="mt-3 text-gray-600">This page does not exist.</p>
      <Link to="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
