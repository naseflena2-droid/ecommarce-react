import { Link } from 'react-router-dom';
import { useCart, useClearCart, useRemoveCartItem, useUpdateCartItem } from '../hooks/useCart';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';
import { formatPrice, productId } from '../utils/helpers';

export default function Cart() {
  const { data, isLoading, isError, refetch } = useCart();
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const clear = useClearCart();

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  const items = data?.data?.products || [];

  if (items.length === 0) {
    return (
      <EmptyState icon="fa-cart-shopping" title="Your cart is empty">
        <Link to="/products" className="btn-primary mt-4">Start shopping</Link>
      </EmptyState>
    );
  }

  const busy = update.isPending || remove.isPending || clear.isPending;

  return (
    <div className="container-x">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        <button className="btn-danger" disabled={busy} onClick={() => clear.mutate()}>
          <i className="fa-solid fa-trash" /> Clear cart
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">

        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => {
            const pid = productId(item.product);
            return (
              <div key={item._id} className="flex gap-4 rounded-lg border bg-white p-4">
                <img src={item.product.imageCover} alt={item.product.title} className="h-24 w-24 rounded object-cover" />
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/products/${pid}`} className="font-semibold hover:text-brand-600">
                      {item.product.title}
                    </Link>
                    <p className="text-sm text-gray-500">{formatPrice(item.price)} each</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        className="h-8 w-8 rounded border text-lg hover:bg-gray-100 disabled:opacity-50"
                        disabled={busy}
                        onClick={() =>
                          item.count > 1
                            ? update.mutate({ productId: pid, count: item.count - 1 })
                            : remove.mutate(pid)
                        }
                      >
                        −
                      </button>
                      <span className="w-6 text-center font-semibold">{item.count}</span>
                      <button
                        className="h-8 w-8 rounded border text-lg hover:bg-gray-100 disabled:opacity-50"
                        disabled={busy}
                        onClick={() => update.mutate({ productId: pid, count: item.count + 1 })}
                      >
                        +
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold">{formatPrice(item.price * item.count)}</span>
                      <button
                        className="text-sm text-red-600 hover:underline disabled:opacity-50"
                        disabled={busy}
                        onClick={() => remove.mutate(pid)}
                      >
                        <i className="fa-solid fa-trash" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit space-y-3 rounded-lg border bg-white p-5">
          <h2 className="text-lg font-bold">Order summary</h2>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Items</span>
            <span>{data.numOfCartItems}</span>
          </div>
          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(data.data.totalCartPrice)}</span>
          </div>
          <Link to="/checkout" className="btn-primary w-full">Proceed to checkout</Link>
          <Link to="/products" className="btn-outline w-full">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
