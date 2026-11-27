import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { brandsApi } from '../api/services';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';

export default function Brands() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['brands', 'all'],
    queryFn: () => brandsApi.list({ limit: 100 }),
  });

  const brandsList = data?.data?.data || [];

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;
  if (!brandsList.length) return <EmptyState title="No brands found" />;

  return (
    <div className="container-x">
      <h1 className="mb-6 text-center text-3xl font-bold text-brand-600">
        All Brands
      </h1>

      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {brandsList.map((b) => (
          <Link
            key={b._id}
            to={`/brands/${b._id}`}
            className="overflow-hidden rounded-lg border bg-white text-center transition hover:border-brand-600 hover:shadow-lg"
          >
            <img
              src={b.image}
              alt={b.name}
              loading="lazy"
              className="h-32 w-full object-contain p-3"
            />

            <p className="border-t p-3 font-semibold">{b.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}