import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-12 bg-gray-900 py-8 text-white">
      <div className="container-x text-center">
        <Link to="/" className="text-2xl font-bold text-green-400">
          FreshCart
        </Link>

        <p className="mt-3 text-sm text-gray-400">
          Your favorite online shopping store.
        </p>

        <p className="mt-5 text-xs text-gray-500">
          © 2026 FreshCart. All rights reserved.
        </p>
      </div>
    </footer>
  );
}