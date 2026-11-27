import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { categoriesApi } from '../api/services';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';

export default function Categories() {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.list,
  });

  const categoriesList = data?.data?.data || [];

  if (isLoading) return <Loader />;
  if (isError) return <ErrorBox onRetry={refetch} />;
  if (!categoriesList.length) return <EmptyState title="No categories found" />;

  return (
    <div className="container-x">
      <h1 className="mb-6 text-center text-3xl font-bold text-brand-600">
        All Categories
      </h1>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categoriesList.map((c) => (
          <Link
            key={c._id}
            to={`/categories/${c._id}`}
            className="overflow-hidden rounded-lg border bg-white transition hover:border-brand-600 hover:shadow-lg"
          >
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="h-64 w-full object-cover"
            />

            <p className="p-4 text-center text-lg font-semibold text-brand-600">
              {c.name}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}