import { Link } from 'react-router-dom';
import { useWishlist, useRemoveFromWishlist } from '../hooks/useWishlist';
import { useAddToCart } from '../hooks/useCart';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';
import { formatPrice, productId } from '../utils/helpers';

export default function Wishlist() {
  const { data, isLoading, isError, refetch } = useWishlist();
  const remove = useRemoveFromWishlist();
  const addToCart = useAddToCart();

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  const items = data?.data || [];

  if (items.length === 0) {
    return (
      <EmptyState icon="fa-heart" title="Your wishlist is empty">
        <Link to="/products" className="btn-primary mt-4">Browse products</Link>
      </EmptyState>
    );
  }

  return (
    <div className="container-x">
      <h1 className="mb-6 text-2xl font-bold">My Wishlist ({items.length})</h1>
      <div className="space-y-4">
        {items.map((p) => {
          const pid = productId(p);
          return (
            <div key={pid} className="flex flex-col gap-4 rounded-lg border bg-white p-4 sm:flex-row sm:items-center">
              <img src={p.imageCover} alt={p.title} className="h-28 w-28 rounded object-cover" />
              <div className="flex-1">
                <Link to={`/products/${pid}`} className="font-semibold hover:text-brand-600">{p.title}</Link>
                <p className="mt-1 text-brand-600">{formatPrice(p.priceAfterDiscount || p.price)}</p>
                <button
                  className="mt-2 text-sm text-red-600 hover:underline"
                  disabled={remove.isPending}
                  onClick={() => remove.mutate(pid)}
                >
                  <i className="fa-solid fa-trash" /> Remove
                </button>
              </div>
              <button className="btn-primary" disabled={addToCart.isPending} onClick={() => addToCart.mutate(pid)}>
                <i className="fa-solid fa-cart-plus" /> Add to cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
