import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { categoriesApi, productsApi } from '../api/services';
import { ProductGrid } from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';

export default function CategoryDetails() {
  const { id } = useParams();
  const [page, setPage] = useState(1);

  const category = useQuery({
    queryKey: ['category', id],
    queryFn: () => categoriesApi.details(id),
  });

  const subs = useQuery({
    queryKey: ['subcategories', id],
    queryFn: () => categoriesApi.subcategories(id),
  });

  const products = useQuery({
    queryKey: ['products', 'category', id, page],
    queryFn: () => productsApi.list({ 'category[in]': id, page, limit: 12 }),
    placeholderData: keepPreviousData,
  });

  const c = category.data?.data?.data;
  const subsList = subs.data?.data?.data || [];
  const productsList = products.data?.data?.data || [];
  const metadata = products.data?.data?.metadata;

  if (category.isLoading) return <Loader />;
  if (category.isError) return <ErrorBox onRetry={category.refetch} />;

  return (
    <div className="container-x">
      <Link
        to="/categories"
        className="mb-4 inline-block text-sm text-brand-600"
      >
        ← All categories
      </Link>

      <div className="mb-6 flex items-center gap-5 rounded-lg border bg-white p-5">
        <img
          src={c?.image}
          alt={c?.name}
          className="h-24 w-24 rounded object-cover"
        />

        <h1 className="text-2xl font-bold">{c?.name}</h1>
      </div>

      {subsList.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 text-lg font-semibold">Subcategories</h2>

          <div className="flex flex-wrap gap-2">
            {subsList.map((s) => (
              <span
                key={s._id}
                className="rounded-full border bg-white px-4 py-1.5 text-sm text-gray-700"
              >
                {s.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {products.isLoading ? (
        <Loader />
      ) : products.isError ? (
        <ErrorBox onRetry={products.refetch} />
      ) : productsList.length ? (
        <>
          <ProductGrid products={productsList} />

          {metadata && (
            <Pagination
              currentPage={metadata.currentPage}
              numberOfPages={metadata.numberOfPages}
              onChange={setPage}
            />
          )}
        </>
      ) : (
        <EmptyState title="No products in this category yet" />
      )}
    </div>
  );
}