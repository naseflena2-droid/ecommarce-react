import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ordersApi } from '../api/services';
import { useAuth } from '../context/AuthContext';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';
import { formatDate, formatPrice } from '../utils/helpers';

const Badge = ({ ok, yes, no }) => (
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      ok ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
    }`}
  >
    {ok ? yes : no}
  </span>
);

export default function Orders() {
  const { user } = useAuth();

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['orders', user?.id],
    queryFn: () => ordersApi.userOrders(user.id),
    enabled: !!user?.id,
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;

  
  const orders = (Array.isArray(data) ? data : data?.data || []).slice().reverse();

  if (orders.length === 0) {
    return (
      <EmptyState icon="fa-box-open" title="No orders yet">
        <Link to="/products" className="btn-primary mt-4">Start shopping</Link>
      </EmptyState>
    );
  }

  return (
    <div className="container-x">
      <h1 className="mb-6 text-2xl font-bold">My Orders</h1>
      <div className="space-y-5">
        {orders.map((o) => (
          <div key={o._id} className="rounded-lg border bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-3">
              <div>
                <p className="text-sm text-gray-500">Order #{o.id ?? o._id?.slice(-6)} · {formatDate(o.createdAt)}</p>
                <p className="text-lg font-bold">{formatPrice(o.totalOrderPrice)}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase text-gray-700">
                  {o.paymentMethodType === 'card' ? 'Online' : 'Cash'}
                </span>
                <Badge ok={o.isPaid} yes="Paid" no="Not paid" />
                <Badge ok={o.isDelivered} yes="Delivered" no="Processing" />
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {o.cartItems?.map((item) => (
                <div key={item._id} className="flex items-center gap-3 rounded border p-2">
                  <img src={item.product?.imageCover} alt="" className="h-16 w-16 rounded object-cover" />
                  <div className="min-w-0 text-sm">
                    <p className="line-clamp-1 font-medium">{item.product?.title}</p>
                    <p className="text-gray-500">{item.count} × {formatPrice(item.price)}</p>
                  </div>
                </div>
              ))}
            </div>

            {o.shippingAddress && (
              <p className="mt-3 text-sm text-gray-500">
                <i className="fa-solid fa-location-dot mr-1" />
                {o.shippingAddress.details}, {o.shippingAddress.city} · {o.shippingAddress.phone}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
