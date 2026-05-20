import { useMemo, useState } from 'react';
import { useFetch } from '../../hooks/useFetch';
import { getAllProducts } from '../../api/products';
import { ProductCard } from '../../components/ProductCard';
import { useSeo } from '../../hooks/useSeo';
import { useDebounce } from '../../hooks/useDebounce';
import { Input } from '../../components/ui/Input';

export default function ShopPage() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 300);
  const productsState = useFetch(getAllProducts, []);

  const filteredProducts = useMemo(() => {
    return productsState.data?.filter((product) => {
      const text = `${product.name ?? ''} ${product.description ?? ''} ${product.tags?.join(' ') ?? ''}`.toLowerCase();
      return text.includes(debouncedQuery.toLowerCase());
    }) ?? [];
  }, [productsState.data, debouncedQuery]);

  useSeo({
    title: 'Shop | Printing3D Studio',
    description: 'Browse our complete 3D printing product catalog with filters for premium materials and parts.',
    url: window.location.href,
  });

  return (
    <div className="page-content">
      <section className="section">
        <div className="section-header">
          <span className="eyebrow">Shop</span>
          <h1>Browse the full collection</h1>
        </div>
        <div className="search-panel">
          <Input
            label="Search products"
            placeholder="Search by name, material, or category"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>

        {productsState.loading ? (
          <p>Loading products…</p>
        ) : productsState.error ? (
          <p className="status-error">{productsState.error}</p>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state-card">
            <p className="eyebrow">No results</p>
            <h2>Search didn’t return any products</h2>
            <p>Update your query or check back later for more premium items.</p>
          </div>
        ) : (
          <div className="grid-columns">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
