import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { ordersApi } from '../api/services';
import { useCart } from '../hooks/useCart';
import Field from '../components/Field';
import Loader, { EmptyState } from '../components/Loader';
import { formatPrice, getErrorMessage } from '../utils/helpers';

const schema = Yup.object({
  details: Yup.string().min(5, 'Enter your full address').required('Address is required'),
  phone: Yup.string()
    .matches(/^01[0125][0-9]{8}$/, 'Enter a valid Egyptian phone number')
    .required('Phone is required'),
  city: Yup.string().required('City is required'),
});

export default function Checkout() {
  const { data: cart, isLoading } = useCart();
  const [method, setMethod] = useState('cash'); // 'cash' | 'online'
  const navigate = useNavigate();
  const qc = useQueryClient();

  const formik = useFormik({
    initialValues: { details: '', phone: '', city: '' },
    validationSchema: schema,
    onSubmit: async (values, { setSubmitting }) => {
      const cartId = cart?.cartId;
      try {
        if (method === 'cash') {
          await ordersApi.createCash(cartId, values);
          toast.success('Order placed successfully');
          qc.invalidateQueries({ queryKey: ['cart'] });
          qc.invalidateQueries({ queryKey: ['orders'] });
          navigate('/orders');
        } else {
  const res = await ordersApi.createOnline(
    cartId,
    values,
    window.location.origin
  );

  const url = res?.data?.session?.url;

  if (!url) throw new Error('Could not start online payment');

  window.location.href = url;
}
      } catch (e) {
        toast.error(getErrorMessage(e));
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (isLoading) return <Loader />;

  const items = cart?.data?.products || [];
  if (!cart?.cartId || items.length === 0) {
    return (
      <EmptyState icon="fa-cart-shopping" title="Your cart is empty">
        <Link to="/products" className="btn-primary mt-4">Start shopping</Link>
      </EmptyState>
    );
  }

  const option = (value, icon, title, text) => (
    <label
      className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
        method === value ? 'border-brand-600 bg-brand-50' : 'hover:bg-gray-50'
      }`}
    >
      <input type="radio" name="method" value={value} checked={method === value} onChange={() => setMethod(value)} />
      <i className={`fa-solid ${icon} text-xl text-brand-600`} />
      <span>
        <span className="block font-semibold">{title}</span>
        <span className="text-xs text-gray-500">{text}</span>
      </span>
    </label>
  );

  return (
    <div className="container-x">
      <h1 className="mb-6 text-2xl font-bold">Checkout</h1>
      <div className="grid gap-6 lg:grid-cols-3">
        <form onSubmit={formik.handleSubmit} className="space-y-5 rounded-lg border bg-white p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold">Shipping address</h2>
          <Field formik={formik} name="details" label="Address details" as="textarea" rows={3} placeholder="Street, building, apartment" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field formik={formik} name="phone" label="Phone" type="tel" placeholder="01012345678" />
            <Field formik={formik} name="city" label="City" placeholder="Cairo" />
          </div>

          <h2 className="pt-2 text-lg font-semibold">Payment method</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {option('cash', 'fa-money-bill-wave', 'Cash on delivery', 'Pay when you receive the order')}
            {option('online', 'fa-credit-card', 'Pay online', 'Secure card payment via Stripe')}
          </div>

          <button type="submit" className="btn-primary w-full" disabled={formik.isSubmitting}>
            {formik.isSubmitting
              ? 'Processing...'
              : method === 'cash'
              ? 'Place order'
              : 'Continue to payment'}
          </button>
        </form>

        <aside className="h-fit space-y-3 rounded-lg border bg-white p-5">
          <h2 className="text-lg font-bold">Your order</h2>
          {items.map((i) => (
            <div key={i._id} className="flex justify-between gap-2 text-sm">
              <span className="line-clamp-1">{i.product.title} × {i.count}</span>
              <span className="shrink-0">{formatPrice(i.price * i.count)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(cart.data.totalCartPrice)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
