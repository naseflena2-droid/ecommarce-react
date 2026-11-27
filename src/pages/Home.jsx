import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import HeroSlider from '../components/HeroSlider';
import { ProductGrid } from '../components/ProductCard';
import Loader, { ErrorBox } from '../components/Loader';
import { brandsApi, categoriesApi, productsApi } from '../api/services';

const features = [
  { icon: 'fa-truck-fast', title: 'Free Shipping', text: 'On orders over EGP 500' },
  { icon: 'fa-rotate-left', title: 'Easy Returns', text: '14 days return policy' },
  { icon: 'fa-shield-halved', title: 'Secure Payment', text: 'Cash or online' },
  { icon: 'fa-headset', title: '24/7 Support', text: 'We are always here' },
];

function SectionHeader({ title, to }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{title}</h2>
      {to && (
        <Link to={to} className="text-sm font-semibold text-brand-600 hover:underline">
          View all →
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.list,
  });

  const brands = useQuery({
    queryKey: ['brands', 'home'],
    queryFn: () => brandsApi.list({ limit: 12 }),
  });

  const products = useQuery({
    queryKey: ['products', 'home'],
    queryFn: () => productsApi.list({ limit: 12, sort: '-ratingsAverage' }),
  });

  const categoriesList = categories.data?.data?.data || [];
  const brandsList = brands.data?.data?.data || [];
  const productsList = products.data?.data?.data || [];

  return (
    <div className="container-x space-y-12">
      <HeroSlider />

      <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="flex items-center gap-3 rounded-lg border bg-white p-4">
            <i className={`fa-solid ${f.icon} text-2xl text-brand-600`} />
            <div>
              <p className="text-sm font-semibold">{f.title}</p>
              <p className="text-xs text-gray-500">{f.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section>
        <SectionHeader title="Shop by category" to="/categories" />

        {categories.isLoading ? (
          <Loader className="py-10" />
        ) : categories.isError ? (
          <ErrorBox onRetry={categories.refetch} />
        ) : (
          <div className="flex snap-x gap-4 overflow-x-auto pb-3">
            {categoriesList.map((c) => (
              <Link
                key={c._id}
                to={`/categories/${c._id}`}
                className="w-40 shrink-0 snap-start overflow-hidden rounded-lg border bg-white text-center transition hover:shadow-md"
              >
                <img src={c.image} alt={c.name} className="h-36 w-full object-cover" loading="lazy" />
                <p className="p-2 text-sm font-semibold">{c.name}</p>
              </Link>
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionHeader title="Top rated products" to="/products" />

        {products.isLoading ? (
          <Loader className="py-10" />
        ) : products.isError ? (
          <ErrorBox onRetry={products.refetch} />
        ) : (
          <ProductGrid products={productsList} />
        )}
      </section>

      <section>
        <SectionHeader title="Popular brands" to="/brands" />

        {brands.isLoading ? (
          <Loader className="py-10" />
        ) : brands.isError ? (
          <ErrorBox onRetry={brands.refetch} />
        ) : (
          <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
            {brandsList.map((b) => (
              <Link
                key={b._id}
                to={`/brands/${b._id}`}
                className="flex items-center justify-center rounded-lg border bg-white p-3 transition hover:shadow-md"
              >
                <img src={b.image} alt={b.name} className="h-16 object-contain" loading="lazy" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}