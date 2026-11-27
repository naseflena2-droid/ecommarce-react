import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { productsApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useAddToCart } from '../hooks/useCart';
import { useToggleWishlist } from '../hooks/useWishlist';
import { ProductGrid } from '../components/ProductCard';
import Loader, { ErrorBox } from '../components/Loader';
import { formatPrice, productId } from '../utils/helpers';

export default function ProductDetails() {
  const { id } = useParams();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const addToCart = useAddToCart();
  const { ids, toggle, isPending } = useToggleWishlist();
  const [activeImg, setActiveImg] = useState(null);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.details(id),
  });

  const product = data?.data;
  const categoryId = product?.category?._id;

  const related = useQuery({
    queryKey: ['related', categoryId],
    queryFn: () => productsApi.list({ 'category[in]': categoryId, limit: 6 }),
    enabled: !!categoryId,
  });

  if (isLoading) return <Loader />;
  if (isError || !product) return <ErrorBox onRetry={refetch} />;

  const pid = productId(product);
  const images = [product.imageCover, ...(product.images || [])];
  const mainImage = activeImg || product.imageCover;

  const guard = (fn) => () => {
    if (!isLoggedIn) {
      toast.error('Please login first');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }
    fn();
  };

  return (
    <div className="container-x space-y-12">
      <div className="grid gap-8 rounded-lg border bg-white p-6 md:grid-cols-2">
       
        <div>
          <img src={mainImage} alt={product.title} className="mb-3 aspect-square w-full rounded-lg object-cover" />
          <div className="flex gap-2 overflow-x-auto">
            {images.map((src) => (
              <img
                key={src}
                src={src}
                alt=""
                onClick={() => setActiveImg(src)}
                className={`h-20 w-20 shrink-0 cursor-pointer rounded border-2 object-cover ${
                  src === mainImage ? 'border-brand-600' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

       
        <div className="flex flex-col">
          <h1 className="mb-2 text-2xl font-bold">{product.title}</h1>
          <p className="mb-4 text-gray-600">{product.description}</p>

          <div className="mb-3 flex flex-wrap gap-3 text-sm">
            {product.category && (
              <Link to={`/categories/${product.category._id}`} className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">
                {product.category.name}
              </Link>
            )}
            {product.brand && (
              <Link to={`/brands/${product.brand._id}`} className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">
                {product.brand.name}
              </Link>
            )}
          </div>

          <div className="mb-4 flex items-center justify-between">
            <div className="text-2xl font-bold">
              {product.priceAfterDiscount ? (
                <>
                  {formatPrice(product.priceAfterDiscount)}{' '}
                  <span className="text-base font-normal text-red-500 line-through">{formatPrice(product.price)}</span>
                </>
              ) : (
                formatPrice(product.price)
              )}
            </div>
            <div className="text-sm text-gray-600">
              <i className="fa-solid fa-star text-yellow-400" /> {product.ratingsAverage} ({product.ratingsQuantity})
            </div>
          </div>

          <p className="mb-6 text-sm text-gray-500">
            {product.quantity > 0 ? `${product.quantity} in stock` : 'Out of stock'} · {product.sold ?? 0} sold
          </p>

          <div className="mt-auto flex gap-3">
            <button
              className="btn-primary flex-1"
              disabled={addToCart.isPending || product.quantity === 0}
              onClick={guard(() => addToCart.mutate(pid))}
            >
              <i className="fa-solid fa-cart-plus" /> Add to cart
            </button>
            <button className="btn-outline" disabled={isPending} onClick={guard(() => toggle(pid))} aria-label="Wishlist">
              <i className={`fa-heart ${ids.has(pid) ? 'fa-solid text-red-500' : 'fa-regular'}`} />
            </button>
          </div>
        </div>
      </div>

      
      {related.data?.data?.filter((p) => productId(p) !== pid).length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-bold">Related products</h2>
          <ProductGrid products={related.data.data.filter((p) => productId(p) !== pid)} />
        </section>
      )}
    </div>
  );
}
