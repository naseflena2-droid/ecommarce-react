import { Link } from 'react-router-dom';
import { useAddToCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';

export default function ProductCard({ product }) {
  const addToCart = useAddToCart();

  return (
    <div className="overflow-hidden rounded-lg border bg-white shadow-sm transition hover:shadow-md">
      <Link to={`/products/${product._id}`}>
        <img
          src={product.imageCover}
          alt={product.title}
          className="h-52 w-full object-cover"
        />
      </Link>

      <div className="p-4">
        <p className="mb-2 text-xs font-semibold text-brand-600">
          {product.category?.name}
        </p>

        <Link to={`/products/${product._id}`}>
          <h3 className="line-clamp-1 font-semibold text-gray-800">
            {product.title}
          </h3>
        </Link>

        <p className="mt-2 font-bold text-gray-900">
          {formatPrice(product.price)}
        </p>

        <button
          onClick={() => addToCart.mutate(product._id)}
          disabled={addToCart.isPending}
          className="btn-primary mt-4 w-full"
        >
          {addToCart.isPending ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

export function ProductGrid({ products = [] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}