import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { brandsApi, productsApi } from '../api/services';
import { ProductGrid } from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';

export default function BrandDetails() {
  const { id } = useParams();
  const [page, setPage] = useState(1);

  const brand = useQuery({
    queryKey: ['brand', id],
    queryFn: () => brandsApi.details(id),
  });

  const products = useQuery({
    queryKey: ['products', 'brand', id, page],
    queryFn: () => productsApi.list({ brand: id, page, limit: 12 }),
    placeholderData: keepPreviousData,
  });

  const b = brand.data?.data?.data;
  const productsList = products.data?.data?.data || [];
  const metadata = products.data?.data?.metadata;

  if (brand.isLoading) return <Loader />;
  if (brand.isError) return <ErrorBox onRetry={brand.refetch} />;

  return (
    <div className="container-x">
      <Link
        to="/brands"
        className="mb-4 inline-block text-sm text-brand-600"
      >
        ← All brands
      </Link>

      <div className="mb-8 flex items-center gap-5 rounded-lg border bg-white p-5">
        <img
          src={b?.image}
          alt={b?.name}
          className="h-24 w-24 object-contain"
        />

        <div>
          <h1 className="text-2xl font-bold">{b?.name}</h1>
          <p className="text-sm text-gray-500">
            {productsList.length} products on this page
          </p>
        </div>
      </div>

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
        <EmptyState title="No products for this brand yet" />
      )}
    </div>
  );
}