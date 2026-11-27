import { useState } from 'react';
import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { brandsApi, categoriesApi, productsApi } from '../api/services';
import { ProductGrid } from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Loader, { EmptyState, ErrorBox } from '../components/Loader';

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'price', label: 'Price: low to high' },
  { value: '-price', label: 'Price: high to low' },
  { value: '-ratingsAverage', label: 'Top rated' },
  { value: '-sold', label: 'Best selling' },
];

export default function Products() {
  const [params, setParams] = useSearchParams();

  const page = Number(params.get('page') || 1);
  const keyword = params.get('keyword') || '';
  const category = params.get('category') || '';
  const brand = params.get('brand') || '';
  const sort = params.get('sort') || '';

  const [search, setSearch] = useState(keyword);

  const update = (patch) => {
    const next = new URLSearchParams(params);

    Object.entries(patch).forEach(([k, v]) => {
      v ? next.set(k, v) : next.delete(k);
    });

    if (!('page' in patch)) next.delete('page');

    setParams(next);
  };

  const categories = useQuery({
    queryKey: ['categories'],
    queryFn: categoriesApi.list,
  });

  const brands = useQuery({
    queryKey: ['brands', 'all'],
    queryFn: () => brandsApi.list({ limit: 100 }),
  });

  const queryParams = {
    page,
    limit: 12,
    ...(keyword && { keyword }),
    ...(category && { 'category[in]': category }),
    ...(brand && { brand }),
    ...(sort && { sort }),
  };

  const {
    data,
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ['products', queryParams],
    queryFn: () => productsApi.list(queryParams),
    placeholderData: keepPreviousData,
  });

  const categoriesList = categories.data?.data?.data || [];
  const brandsList = brands.data?.data?.data || [];
  const productsList = data?.data?.data || [];
  const metadata = data?.data?.metadata;

  const hasFilters = keyword || category || brand || sort;

  return (
    <div className="container-x">
      <h1 className="mb-6 text-2xl font-bold">All Products</h1>

      <div className="mb-6 grid gap-3 rounded-lg border bg-white p-4 md:grid-cols-5">
        <form
          className="md:col-span-2"
          onSubmit={(e) => {
            e.preventDefault();
            update({ keyword: search.trim() });
          }}
        >
          <div className="flex gap-2">
            <input
              className="input"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <button className="btn-primary" type="submit">
              <i className="fa-solid fa-magnifying-glass" />
            </button>
          </div>
        </form>

        <select
          className="input"
          value={category}
          onChange={(e) => update({ category: e.target.value })}
        >
          <option value="">All categories</option>
          {categoriesList.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={brand}
          onChange={(e) => update({ brand: e.target.value })}
        >
          <option value="">All brands</option>
          {brandsList.map((b) => (
            <option key={b._id} value={b._id}>
              {b.name}
            </option>
          ))}
        </select>

        <select
          className="input"
          value={sort}
          onChange={(e) => update({ sort: e.target.value })}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <button
          className="btn-outline mb-4"
          onClick={() => {
            setSearch('');
            setParams({});
          }}
        >
          <i className="fa-solid fa-xmark" /> Clear filters
        </button>
      )}

      {isLoading ? (
        <Loader />
      ) : isError ? (
        <ErrorBox onRetry={refetch} />
      ) : productsList.length ? (
        <div className={isFetching ? 'opacity-60 transition' : 'transition'}>
          <ProductGrid products={productsList} />

          <Pagination
            currentPage={metadata?.currentPage}
            numberOfPages={metadata?.numberOfPages}
            onChange={(p) => update({ page: String(p) })}
          />
        </div>
      ) : (
        <EmptyState title="No products found">
          Try changing your search or filters.
        </EmptyState>
      )}
    </div>
  );
}